/* ==========================================================================
   GRANDSTREAM × WASABI — UI 스크립트
   · 카테고리 탭 / 서브칩 / 조달청 등록 토글 / 실시간 검색
   · 제품 카드 3D 틸트 & 글로우
   · 상세 스펙 모달 + 조달청 물품식별번호 복사
   · 비교표 렌더링
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.GS_DATA;
  if (!DATA) return;

  const PRODUCTS = DATA.products;
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

  const CONTACT_EMAIL = 'bw.lee@wasabiot.com';
  const CAT_LABEL = { ap: 'Wi-Fi AP', sw: '스위치', voice: '음성 장비', ctrl: '통합 컨트롤러' };
  const CAT_CLASS = { ap: 'cat-ap', sw: 'cat-sw', voice: 'cat-voice', ctrl: 'cat-ctrl' };

  const state = { cat: 'all', sub: 'all', procOnly: false, q: '' };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ------------------------------ 필터 로직 ------------------------------ */
  function matchesQuery(p, q) {
    if (!q) return true;
    const hay = [p.model, p.name, p.tag, p.desc, p.procurement || '', (p.kws || []).join(' '), (p.chips || []).join(' ')]
      .join(' ')
      .toLowerCase();
    // 공백으로 구분한 모든 토큰이 포함되어야 함
    return q
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .every((tok) => hay.includes(tok));
  }

  function filtered() {
    return PRODUCTS.filter((p) => {
      if (state.cat !== 'all' && p.cat !== state.cat) return false;
      if (state.cat !== 'all' && state.sub !== 'all' && p.sub !== state.sub) return false;
      if (state.procOnly && !p.procurement) return false;
      return matchesQuery(p, state.q);
    });
  }

  /* ------------------------------ 탭 / 서브칩 ------------------------------ */
  function buildTabs() {
    const wrap = $('#catTabs');
    if (!wrap) return;
    wrap.innerHTML = DATA.cats
      .map((c) => {
        const n = c.key === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c.key).length;
        return `<button type="button" class="tab${c.key === state.cat ? ' is-active' : ''}" role="tab" aria-selected="${c.key === state.cat}" data-cat="${c.key}">${esc(c.label)}<span class="cnt">${n}</span></button>`;
      })
      .join('');
  }

  function buildSubchips() {
    const wrap = $('#subchips');
    if (!wrap) return;
    const list = DATA.subcats[state.cat];
    if (!list) {
      wrap.hidden = true;
      wrap.innerHTML = '';
      return;
    }
    wrap.hidden = false;
    wrap.innerHTML = list
      .map(
        (s) =>
          `<button type="button" class="subchip${state.sub === s.key ? ' is-active' : ''}" data-sub="${s.key}" aria-pressed="${state.sub === s.key}">${esc(s.label)}</button>`
      )
      .join('');
  }

  /* ------------------------------ 카드 렌더 ------------------------------ */
  function pageLabel(p) {
    return p.source === 'official' ? '공식 사이트' : `카탈로그 p.${p.page}`;
  }

  function cardHTML(p, idx) {
    const proc = p.procurement
      ? `<span class="p-proc" title="조달청 물품식별번호 ${esc(p.procurement)}">조달 ${esc(p.procurement)}</span>`
      : '';
    const chips = (p.chips || []).slice(0, 4).map((c) => `<span class="p-chip">${esc(c)}</span>`).join('');
    return `
      <article class="p-card" tabindex="0" role="button" aria-label="${esc(p.model)} 상세 스펙 보기" data-id="${p.id}" style="animation-delay:${Math.min(idx * 28, 260)}ms">
        <div class="p-media">
          <div class="p-badges">
            <span class="p-badge ${CAT_CLASS[p.cat]}">${esc(p.tag)}</span>
            ${proc}
          </div>
          <img src="${esc(p.img)}" alt="${esc(p.model)} ${esc(p.name)}" decoding="async" draggable="false" />
          <span class="p-page${p.source === 'official' ? ' is-official' : ''}">${esc(pageLabel(p))}</span>
        </div>
        <div class="p-body">
          <h3 class="p-model">${esc(p.model)}</h3>
          <p class="p-name">${esc(p.name)}</p>
          <div class="p-chips">${chips}</div>
          <div class="p-foot">
            <span class="p-more">상세 스펙 <span aria-hidden="true">→</span></span>
          </div>
        </div>
      </article>`;
  }

  function renderGrid() {
    const grid = $('#productGrid');
    const empty = $('#emptyState');
    const count = $('#resultCount');
    if (!grid) return;

    const list = filtered();
    grid.innerHTML = list.map(cardHTML).join('');
    empty.hidden = list.length !== 0;
    grid.hidden = list.length === 0;

    if (count) {
      const scopeLabel =
        state.cat === 'all' ? '전체' : (DATA.cats.find((c) => c.key === state.cat) || {}).label || '';
      const extra = [];
      if (state.sub !== 'all' && DATA.subcats[state.cat]) {
        const s = DATA.subcats[state.cat].find((x) => x.key === state.sub);
        if (s) extra.push(s.label);
      }
      if (state.procOnly) extra.push('조달청 등록만');
      if (state.q) extra.push(`“${state.q}” 검색`);
      count.innerHTML = `${esc(scopeLabel)}${extra.length ? ' · ' + esc(extra.join(' · ')) : ''} — 전체 <b>${PRODUCTS.length}</b>개 모델 중 <b>${list.length}</b>개 표시`;
    }
  }

  function applyAndRender() {
    buildTabs();
    buildSubchips();
    renderGrid();
  }

  /* ------------------------------ 비교표 ------------------------------ */
  function renderCompare() {
    const apT = $('#apTable tbody');
    if (apT) {
      apT.innerHTML = DATA.apCompare
        .map(
          (r) => `<tr>
            <td><button type="button" class="cmp-model-btn" data-open-model="${r.id}">${esc(r.model)} <span aria-hidden="true">↗</span></button></td>
            <td>${esc(r.type)}</td>
            <td>${esc(r.std)}</td>
            <td>${esc(r.speed)}</td>
            <td>${esc(r.clients)}</td>
            <td>${esc(r.iface)}</td>
            <td>${esc(r.power)}</td>
            <td><span class="cmp-proc${r.proc === '—' ? ' none' : ''}">${esc(r.proc)}</span></td>
          </tr>`
        )
        .join('');
    }
    const swT = $('#swTable tbody');
    if (swT) {
      swT.innerHTML = DATA.swCompare
        .map(
          (r) => `<tr>
            <td><button type="button" class="cmp-model-btn" data-open-model="${r.id}">${esc(r.model)} <span aria-hidden="true">↗</span></button></td>
            <td>${esc(r.type)}</td>
            <td>${esc(r.ports)}</td>
            <td>${esc(r.poe)}</td>
            <td>${esc(r.poeout)}</td>
            <td>${esc(r.cap)}</td>
            <td>${esc(r.pps)}</td>
            <td><span class="cmp-proc${r.proc === '—' ? ' none' : ''}">${esc(r.proc)}</span></td>
          </tr>`
        )
        .join('');
    }
  }

  /* ------------------------------ 모달 ------------------------------ */
  let lastFocused = null;

  function specRows(specs) {
    // 연속된 같은 그룹을 rowspan 으로 묶음
    const groups = [];
    specs.forEach((s) => {
      const g = s[0];
      const last = groups[groups.length - 1];
      if (last && last.g === g) last.rows.push(s);
      else groups.push({ g, rows: [s] });
    });
    let html = '';
    groups.forEach((grp) => {
      grp.rows.forEach((r, i) => {
        html += '<tr>';
        if (i === 0) html += `<td class="grp" rowspan="${grp.rows.length}">${esc(grp.g)}</td>`;
        html += `<th scope="row">${esc(r[1])}</th><td>${esc(r[2])}</td></tr>`;
      });
    });
    return html;
  }

  function mailtoFor(p) {
    const subject = `[견적 문의] Grandstream ${p.model}${p.procurement ? ' (조달 ' + p.procurement + ')' : ''}`;
    const body = [
      '안녕하세요. 주식회사 와사비 Grandstream 담당자님,',
      '',
      `아래 모델의 도입 견적을 문의드립니다.`,
      '',
      `- 모델: ${p.model} (${p.name})`,
      p.procurement ? `- 조달청 물품식별번호: ${p.procurement}` : null,
      '- 수량: ',
      '- 설치 현장/환경: ',
      '- 희망 납기: ',
      '',
      '감사합니다.'
    ]
      .filter((x) => x !== null)
      .join('\n');
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function openModal(id) {
    const p = byId[id];
    if (!p) return;
    const body = $('#modalBody');
    const backdrop = $('#modalBackdrop');
    if (!body || !backdrop) return;

    const procRow = p.procurement
      ? `<div class="m-proc-row">
           <span class="lbl">조달청 물품식별번호</span>
           <span class="m-proc-num" id="modalProc">${esc(p.procurement)}</span>
           <button type="button" class="copy-btn" data-copy-proc="${esc(p.procurement)}">복사</button>
           ${p.procurementNote ? `<span class="m-proc-note">${esc(p.procurementNote)}</span>` : ''}
         </div>`
      : '';

    const gallery = p.img2
      ? `<div class="m-gallery">
           <figure><img src="${esc(p.img)}" alt="${esc(p.model)} 전면" /><figcaption>전면</figcaption></figure>
           <figure><img src="${esc(p.img2)}" alt="${esc(p.model)} 후면 포트부" /><figcaption>후면 · 포트부</figcaption></figure>
         </div>`
      : '';

    body.innerHTML = `
      <div class="m-head">
        <div class="m-media"><img src="${esc(p.img)}" alt="${esc(p.model)}" /></div>
        <div class="m-headtext">
          <div class="m-tags">
            <span class="m-tag">${esc(p.tag)}</span>
            ${p.procurement ? '<span class="m-tag proc">✓ 조달청 물품식별번호 보유</span>' : ''}
            <span class="m-tag${p.source === 'official' ? ' official' : ''}">${esc(pageLabel(p))}</span>
          </div>
          <h2 class="m-title" id="modalTitle">${esc(p.model)}</h2>
          <p class="m-name">${esc(p.name)}</p>
        </div>
      </div>
      <div class="m-body">
        ${procRow}
        <p class="m-desc">${esc(p.desc)}</p>
        ${gallery}
        <div class="spec-wrap"><table class="spec-table"><tbody>${specRows(p.specs)}</tbody></table></div>
        ${p.note ? `<p class="m-note">※ ${p.source === 'official' ? '' : '카탈로그 원문 확인 참고: '}${esc(p.note)}</p>` : ''}
        <div class="m-foot">
          <span class="src">${p.source === 'official' ? '출처: grandstream.co.kr 공식 제품 라인업(2026-12-23 확인) · 이미지: 공식 사이트 제품 이미지' : `출처: 2026 그랜드스트림 제품 최신 카탈로그 p.${p.page} · 이미지: 카탈로그 원문`}</span>
          <div class="m-foot-btns">
            <a class="btn btn-primary" href="${mailtoFor(p)}">이 모델 견적 문의</a>
            <button type="button" class="btn btn-ghost" data-close-modal>닫기</button>
          </div>
        </div>
      </div>`;

    lastFocused = document.activeElement;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = $('#modalClose');
    if (closeBtn) closeBtn.focus();
    const modal = $('#modal');
    if (modal) modal.scrollTop = 0;
  }

  function closeModal() {
    const backdrop = $('#modalBackdrop');
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  /* ------------------------------ 복사 / 토스트 ------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  /* ------------------------------ 이벤트 바인딩 ------------------------------ */
  function bind() {
    // 카테고리 탭
    const tabs = $('#catTabs');
    if (tabs) {
      tabs.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        state.cat = btn.dataset.cat;
        state.sub = 'all';
        applyAndRender();
      });
    }
    // 서브칩
    const sub = $('#subchips');
    if (sub) {
      sub.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-sub]');
        if (!btn) return;
        state.sub = btn.dataset.sub;
        applyAndRender();
      });
    }
    // 조달청 등록 토글
    const procOnly = $('#procOnly');
    if (procOnly) {
      procOnly.addEventListener('change', () => {
        state.procOnly = procOnly.checked;
        renderGrid();
      });
    }
    // 검색
    const search = $('#search');
    if (search) {
      search.addEventListener('input', () => {
        state.q = search.value.trim();
        renderGrid();
      });
    }
    // 필터 초기화
    const reset = $('#resetFilters');
    if (reset) {
      reset.addEventListener('click', () => {
        state.cat = 'all';
        state.sub = 'all';
        state.procOnly = false;
        state.q = '';
        if (procOnly) procOnly.checked = false;
        if (search) search.value = '';
        applyAndRender();
      });
    }
    // 히어로 CTA: 조달청 등록 제품
    const ctaProc = $('#ctaProcurement');
    if (ctaProc) {
      ctaProc.addEventListener('click', () => {
        state.cat = 'all';
        state.sub = 'all';
        state.procOnly = true;
        state.q = '';
        if (procOnly) procOnly.checked = true;
        if (search) search.value = '';
        applyAndRender();
        const lineup = $('#lineup');
        if (lineup) lineup.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const procCount = PRODUCTS.filter((p) => p.procurement).length;
        showToast(`조달청 물품식별번호가 등록된 ${procCount}개 모델만 표시합니다`);
      });
    }

    // 제품 카드 클릭 / 키보드
    const grid = $('#productGrid');
    if (grid) {
      grid.addEventListener('click', (e) => {
        const card = e.target.closest('.p-card');
        if (card) openModal(card.dataset.id);
      });
      grid.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const card = e.target.closest('.p-card');
        if (!card) return;
        e.preventDefault();
        openModal(card.dataset.id);
      });

      // 3D 틸트 + 글로우 (마우스 환경에서만)
      const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (finePointer && !reduced) {
        let rafId = 0;
        let lastEvt = null;
        const applyTilt = () => {
          rafId = 0;
          if (!lastEvt) return;
          const card = lastEvt.target.closest ? lastEvt.target.closest('.p-card') : null;
          if (!card) return;
          const r = card.getBoundingClientRect();
          const px = Math.min(Math.max((lastEvt.clientX - r.left) / r.width, 0), 1);
          const py = Math.min(Math.max((lastEvt.clientY - r.top) / r.height, 0), 1);
          card.style.setProperty('--ry', ((px - 0.5) * 11).toFixed(2) + 'deg');
          card.style.setProperty('--rx', ((0.5 - py) * 9).toFixed(2) + 'deg');
          card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
          card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        };
        grid.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          lastEvt = e;
          if (!rafId) rafId = requestAnimationFrame(applyTilt);
        });
        grid.addEventListener('pointerout', (e) => {
          const card = e.target.closest ? e.target.closest('.p-card') : null;
          if (!card) return;
          if (e.relatedTarget && card.contains(e.relatedTarget)) return;
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
          card.style.setProperty('--mx', '50%');
          card.style.setProperty('--my', '0%');
        });
      }
    }

    // 비교표 · 플랫폼 카드의 [data-open-model] / 카테고리 타일 [data-gocat]
    document.addEventListener('click', (e) => {
      const goCat = e.target.closest('[data-gocat]');
      if (goCat) {
        state.cat = goCat.dataset.gocat;
        state.sub = goCat.dataset.gosub || 'all';
        state.procOnly = false;
        state.q = '';
        if (procOnly) procOnly.checked = false;
        if (search) search.value = '';
        applyAndRender();
        const lineup = $('#lineup');
        if (lineup) lineup.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      const btn = e.target.closest('[data-open-model]');
      if (btn) {
        openModal(btn.dataset.openModel);
        return;
      }
      const copyProc = e.target.closest('[data-copy-proc]');
      if (copyProc) {
        const num = copyProc.dataset.copyProc;
        Promise.resolve(copyText(num)).then(() => {
          copyProc.classList.add('copied');
          copyProc.textContent = '복사됨 ✓';
          showToast(`조달청 물품식별번호 ${num} 을(를) 복사했습니다`);
          setTimeout(() => {
            copyProc.classList.remove('copied');
            copyProc.textContent = '복사';
          }, 1800);
        });
        return;
      }
      const copyAny = e.target.closest('[data-copy]');
      if (copyAny) {
        const val = copyAny.dataset.copy;
        Promise.resolve(copyText(val)).then(() => showToast(`${val} 을(를) 복사했습니다`));
        return;
      }
      if (e.target.closest('[data-close-modal]')) closeModal();
    });

    // 이메일 복사 버튼 (문의 섹션)
    const copyEmailBtn = $('#copyEmailBtn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        Promise.resolve(copyText(CONTACT_EMAIL)).then(() => showToast(`이메일 주소(${CONTACT_EMAIL})를 복사했습니다`));
      });
    }

    // 모달 닫기
    const backdrop = $('#modalBackdrop');
    const closeBtn = $('#modalClose');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) {
      backdrop.addEventListener('mousedown', (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // 헤더 스크롤 상태
    const header = $('.site-header');
    const onScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function init() {
    buildTabs();
    buildSubchips();
    renderGrid();
    renderCompare();
    bind();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // 외부(3D 씬 등)에서 사용
  window.GS = {
    openModel: openModal,
    closeModal,
    showCategory(cat, sub) {
      state.cat = cat || 'all';
      state.sub = sub || 'all';
      applyAndRender();
    }
  };
})();
