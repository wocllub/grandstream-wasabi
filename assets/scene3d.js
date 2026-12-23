/* ==========================================================================
   GRANDSTREAM × WASABI — Three.js 3D 히어로 네트워크 토폴로지 (r128)
   · GWN.Cloud / GWN Manager (컨트롤러) ↔ L3/L2 스위치 랙 ↔ Wi-Fi 7/6 AP(전파 링)
     ↔ IP 전화기 · FXS 게이트웨이 , 광·PoE 라인을 따라 흐르는 데이터 패킷 입자
   · OrbitControls: 드래그 회전 · 휠/핀치 확대/축소
   · 장치/라벨 클릭 → window.GS.openModel(모델) 상세 모달 / 카테고리 이동
   · 프리셋 버튼으로 카메라 시점 부드럽게 이동 (전체 / AP / 스위치 / 음성 / 컨트롤러)
   · WebGL 미지원·Three.js 로드 실패 시 → CSS 폴백(body.no-webgl)
   ========================================================================== */
(function () {
  'use strict';

  var heroEl = document.getElementById('hero3d');
  var canvas = document.getElementById('scene3d');
  if (!heroEl || !canvas) return;

  var prefersReduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ------------------------------ 유틸 ------------------------------ */
  function hasWebGL() {
    try {
      var c = document.createElement('canvas');
      return !!(
        window.WebGLRenderingContext &&
        (c.getContext('webgl') || c.getContext('experimental-webgl'))
      );
    } catch (e) {
      return false;
    }
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('script load failed: ' + src)); };
      document.head.appendChild(s);
    });
  }

  function loadAt(fn) {
    return new Promise(function (resolve) {
      if (typeof window.requestAnimationFrame === 'function') {
        // next frame
        var done = false;
        var run = function () { if (!done) { done = true; fn(); resolve(); } };
        window.requestAnimationFrame(run);
        setTimeout(run, 80);
      } else {
        setTimeout(function () { fn(); resolve(); }, 16);
      }
    });
  }

  function fail(reason) {
    document.body.classList.add('no-webgl');
    var hint = document.getElementById('hudHint');
    if (hint) hint.textContent = '이 환경에서는 3D 그래픽을 표시할 수 없어 2D 대체 뷰로 보여 드립니다 — 제품 라인업에서 모델별 스펙을 확인하세요.';
    var autoBtn = document.getElementById('autoRotateBtn');
    if (autoBtn) autoBtn.style.display = 'none';
    Array.prototype.forEach.call(document.querySelectorAll('#presetBar [data-preset]'), function (b) {
      b.addEventListener('click', function () {
        var lineup = document.getElementById('lineup');
        if (lineup) lineup.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    if (window.console && console.warn && reason) console.warn('[GS3D] fallback:', reason && reason.message ? reason.message : reason);
  }

  /* ------------------------------ 라이브러리 로드 ------------------------------ */
  function ensureLibs() {
    var p = Promise.resolve();
    if (!window.THREE) {
      p = p
        .then(function () { return loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'); })
        .catch(function () { return loadScript('assets/vendor/three.min.js'); })
        .catch(function () { return loadScript('assets/vendor/three.min.js'); });
    }
    return p
      .then(function () {
        if (!window.THREE) throw new Error('THREE unavailable');
        if (!window.THREE.OrbitControls) {
          return loadScript('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js').catch(function () {
            return loadScript('assets/vendor/OrbitControls.js');
          });
        }
      })
      .then(function () { return !!(window.THREE && window.THREE.OrbitControls); });
  }

  /* ------------------------------ 부트 ------------------------------ */
  function boot() {
    if (!hasWebGL()) { fail('no webgl'); return; }
    ensureLibs()
      .then(function (ok) {
        if (!ok || !window.THREE || !window.THREE.OrbitControls) { fail('libs'); return; }
        try {
          init3D();
        } catch (e) {
          fail(e);
        }
      })
      .catch(function (e) { fail(e); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* ==========================================================================
     씬 구성
     ========================================================================== */
  function init3D() {
    var THREE = window.THREE;
    var PI = Math.PI;

    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);

    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a1b38, 0.0125);

    // WebGL 컨텍스트 손실/복구 대응: 복구 시 캔버스 텍스처(라벨·패널)를 다시 업로드
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); }, false);
    canvas.addEventListener('webglcontextrestored', function () {
      scene.traverse(function (o) {
        var mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
        mats.forEach(function (m) {
          ['map', 'alphaMap', 'emissiveMap'].forEach(function (k) { if (m[k]) m[k].needsUpdate = true; });
          m.needsUpdate = true;
        });
      });
    }, false);

    var camera = new THREE.PerspectiveCamera(40, 1, 0.1, 220);

    var controls = new THREE.OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.rotateSpeed = 0.8;
    controls.zoomSpeed = 0.9;
    controls.minDistance = 5.5;
    controls.maxDistance = 36;
    controls.minPolarAngle = 0.18;
    controls.maxPolarAngle = 1.5;
    controls.autoRotateSpeed = 0.55;

    /* ------------------------------ 라이트 ------------------------------ */
    scene.add(new THREE.HemisphereLight(0x8fd3ff, 0x061125, 0.62));
    var d1 = new THREE.DirectionalLight(0xcfe8ff, 1.25);
    d1.position.set(7, 14, 9);
    scene.add(d1);
    var d2 = new THREE.DirectionalLight(0x1e90ff, 0.75);
    d2.position.set(-9, 6, -7);
    scene.add(d2);
    var p1 = new THREE.PointLight(0x38bdf8, 1.1, 26);
    p1.position.set(0, 4.6, 1);
    scene.add(p1);
    var p2 = new THREE.PointLight(0x22d3ee, 0.9, 24);
    p2.position.set(0, 7.2, -0.8);
    scene.add(p2);

    /* ------------------------------ 텍스처 헬퍼 ------------------------------ */
    function canvasTexture(w, h, draw) {
      var c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      var ctx = c.getContext('2d');
      draw(ctx, w, h);
      var tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4);
      return tex;
    }

    var dotTex = canvasTexture(64, 64, function (ctx, w, h) {
      var g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.3, 'rgba(190,235,255,0.95)');
      g.addColorStop(0.65, 'rgba(56,189,248,0.35)');
      g.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    var haloTex = canvasTexture(256, 256, function (ctx, w, h) {
      var g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(56,189,248,0.55)');
      g.addColorStop(0.45, 'rgba(30,110,190,0.22)');
      g.addColorStop(1, 'rgba(10,27,56,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    /* ------------------------------ 라벨 스프라이트 ------------------------------ */
    function makeLabel(text, opts) {
      opts = opts || {};
      var fontSize = 46;
      var padX = 34;
      var measureCanvas = document.createElement('canvas');
      var mctx = measureCanvas.getContext('2d');
      var font = '700 ' + fontSize + 'px "Pretendard Variable", Pretendard, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif';
      mctx.font = font;
      var tw = Math.ceil(mctx.measureText(text).width);
      var cw = Math.max(120, tw + padX * 2);
      var ch = 108;
      var tex = canvasTexture(cw, ch, function (ctx, w, h) {
        var r = 30;
        ctx.beginPath();
        ctx.moveTo(r + 6, 6);
        ctx.arcTo(w - 6, 6, w - 6, h - 6, r);
        ctx.arcTo(w - 6, h - 6, 6, h - 6, r);
        ctx.arcTo(6, h - 6, 6, 6, r);
        ctx.arcTo(6, 6, w - 6, 6, r);
        ctx.closePath();
        ctx.fillStyle = opts.bg || 'rgba(6,17,37,0.82)';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = opts.border || 'rgba(125,211,252,0.6)';
        ctx.stroke();
        ctx.font = font;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = opts.color || '#dff3ff';
        ctx.fillText(text, w / 2, h / 2 + 3);
      });
      var mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false });
      var sp = new THREE.Sprite(mat);
      var hWorld = opts.size || 0.56;
      sp.scale.set((cw / ch) * hWorld, hWorld, 1);
      sp.renderOrder = 20;
      sp.raycast = function () {}; // 라벨은 클릭 대상에서 제외(장치 클릭만)
      return sp;
    }

    /* ------------------------------ 스위치 전면 텍스처 ------------------------------ */
    function switchFaceTex(model, accent, poe) {
      return canvasTexture(1024, 176, function (ctx, w, h) {
        var g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#33445c');
        g.addColorStop(0.22, '#18222f');
        g.addColorStop(1, '#0a1019');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#a8bfd8';
        ctx.font = '800 24px Arial, sans-serif';
        ctx.fillText('GRANDSTREAM', 20, h * 0.4);
        ctx.fillStyle = accent;
        ctx.font = '700 19px Arial, sans-serif';
        ctx.fillText(model, 20, h * 0.72);

        var areaX = 300;
        var areaW = w - areaX - 128;
        var n = poe ? poe : 24;
        var cols = Math.min(n, 24);
        var rows = Math.ceil(n / cols);
        var gap = 6;
        var cellW = (areaW - gap * cols) / cols;
        var portW = cellW * 0.8;
        var rowH = (h - 30) / rows;
        var portH = rowH * 0.62;
        for (var r = 0; r < rows; r++) {
          for (var c = 0; c < cols; c++) {
            var x = areaX + c * (cellW + gap);
            var y = 15 + r * rowH;
            ctx.fillStyle = '#04080f';
            ctx.fillRect(x, y, portW, portH);
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#3b567a';
            ctx.strokeRect(x + 1, y + 1, portW - 2, portH - 2);
            ctx.fillStyle = poe ? (c < 8 ? '#f7c948' : '#4ade80') : '#7dd3fc';
            ctx.fillRect(x + portW * 0.34, y + portH * 0.26, portW * 0.32, portH * 0.48);
          }
        }
        // SFP+ 업링크
        var sfpX = w - 118;
        for (var i = 0; i < 4; i++) {
          var yy = 18 + i * 35;
          ctx.fillStyle = '#04080f';
          ctx.fillRect(sfpX, yy, 94, 26);
          ctx.strokeStyle = '#4b6488';
          ctx.strokeRect(sfpX + 1, yy + 1, 92, 24);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(sfpX + 8, yy + 10, 78, 6);
        }
        // 상태 LED
        for (var k = 0; k < 5; k++) {
          ctx.beginPath();
          ctx.arc(w - 14, 24 + k * 18, 4, 0, PI * 2);
          ctx.fillStyle = k === 0 ? '#34d399' : k === 1 ? '#38bdf8' : k === 2 ? '#22d3ee' : '#f59e0b';
          ctx.fill();
        }
      });
    }

    /* ------------------------------ AP (원판형) ------------------------------ */
    function makeAPDisc(radius) {
      var grp = new THREE.Group();
      var bodyMat = new THREE.MeshStandardMaterial({ color: 0xf3f7fc, metalness: 0.18, roughness: 0.34 });
      var body = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.94, 0.15, 56), bodyMat);
      grp.add(body);

      var rim = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 0.985, 0.028, 12, 72),
        new THREE.MeshStandardMaterial({ color: 0xb9c7d8, metalness: 0.7, roughness: 0.3 })
      );
      rim.rotation.x = PI / 2;
      rim.position.y = 0.075;
      grp.add(rim);

      var groove = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 0.56, 0.016, 8, 56),
        new THREE.MeshStandardMaterial({ color: 0xaebdd0, metalness: 0.65, roughness: 0.35 })
      );
      groove.rotation.x = PI / 2;
      groove.position.y = 0.078;
      grp.add(groove);

      var innerDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.5, radius * 0.5, 0.03, 48),
        new THREE.MeshStandardMaterial({ color: 0xe8eef6, metalness: 0.1, roughness: 0.45 })
      );
      innerDisc.position.y = 0.085;
      grp.add(innerDisc);

      var led = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, toneMapped: false })
      );
      led.position.set(0, 0.1, radius * 0.36);
      grp.add(led);

      var halo = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.16, 0.02, 8, 72),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
      );
      halo.rotation.x = PI / 2;
      grp.add(halo);

      // 바닥면 글로우
      var under = new THREE.Mesh(
        new THREE.CircleGeometry(radius * 0.86, 48),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })
      );
      under.rotation.x = PI / 2;
      under.position.y = -0.09;
      grp.add(under);

      return grp;
    }

    /* ------------------------------ AP (박스형: 실외/벽부) ------------------------------ */
    function apPanelTex(model, ledColor) {
      return canvasTexture(512, 760, function (ctx, w, h) {
        var g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#fbfdff');
        g.addColorStop(0.55, '#eff4fa');
        g.addColorStop(1, '#dfe8f2');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        // 중앙 LED 링
        ctx.beginPath();
        ctx.arc(w / 2, h * 0.42, 44, 0, PI * 2);
        ctx.fillStyle = 'rgba(56,189,248,0.14)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w / 2, h * 0.42, 30, 0, PI * 2);
        ctx.strokeStyle = ledColor;
        ctx.lineWidth = 8;
        ctx.stroke();

        // 모델명
        ctx.fillStyle = '#8a99ab';
        ctx.font = '700 30px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(model, w / 2, 70);

        // 하단 브랜드
        ctx.fillStyle = '#94a3b3';
        ctx.font = '800 34px Arial, sans-serif';
        ctx.fillText('GRANDSTREAM', w / 2, h - 70);
      });
    }

    function makeAPBox(w, h, d, model, ledColor) {
      var grp = new THREE.Group();
      var mat = new THREE.MeshStandardMaterial({ color: 0xf1f5fa, metalness: 0.15, roughness: 0.38 });
      var body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      grp.add(body);

      var face = new THREE.Mesh(
        new THREE.PlaneGeometry(w * 0.96, h * 0.96),
        new THREE.MeshBasicMaterial({ map: apPanelTex(model, ledColor), toneMapped: false })
      );
      face.position.z = d / 2 + 0.008;
      grp.add(face);

      var edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)),
        new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28 })
      );
      grp.add(edges);

      // 상단 방수 후드(실외 느낌) — 얇은 캡
      var cap = new THREE.Mesh(new THREE.BoxGeometry(w * 1.04, 0.06, d * 1.08), new THREE.MeshStandardMaterial({ color: 0xcfdae6, metalness: 0.2, roughness: 0.4 }));
      cap.position.y = h / 2 + 0.02;
      grp.add(cap);

      return grp;
    }

    /* ------------------------------ IP 전화기 (유선) ------------------------------ */
    function deskPhoneScreenTex() {
      return canvasTexture(360, 160, function (ctx, w, h) {
        var g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#1d4ed8');
        g.addColorStop(1, '#0ea5e9');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#e0f2fe';
        ctx.font = '700 30px Arial, sans-serif';
        ctx.fillText('GRP2604P', 18, 44);
        ctx.font = '600 22px Arial, sans-serif';
        ctx.fillStyle = '#bae6fd';
        ctx.fillText('10:24 AM', 18, 86);
        ctx.fillText('Line 1  ·  Line 2', 18, 122);
        ctx.fillStyle = '#7dd3fc';
        ctx.fillRect(18, 136, 90, 6);
      });
    }

    function keypadTex(cols, rows) {
      return canvasTexture(320, 300, function (ctx, w, h) {
        ctx.fillStyle = '#1c2633';
        ctx.fillRect(0, 0, w, h);
        var cw = w / cols;
        var chh = h / rows;
        for (var r = 0; r < rows; r++) {
          for (var c = 0; c < cols; c++) {
            var x = c * cw + 8;
            var y = r * chh + 8;
            ctx.fillStyle = '#3a4657';
            roundRect(ctx, x, y, cw - 16, chh - 16, 8);
            ctx.fill();
            ctx.fillStyle = '#cbd5e1';
            ctx.font = '700 20px Arial, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(r * cols + c + 1), x + (cw - 16) / 2, y + (chh - 16) / 2 + 1);
          }
        }
      });
    }

    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function makeDeskPhone() {
      var grp = new THREE.Group();
      var dark = new THREE.MeshStandardMaterial({ color: 0x28323f, metalness: 0.35, roughness: 0.5 });
      var darker = new THREE.MeshStandardMaterial({ color: 0x1b232e, metalness: 0.3, roughness: 0.55 });

      var base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.17, 0.92), dark);
      base.position.y = 0.085;
      grp.add(base);

      // 키패드
      var keypad = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.46), new THREE.MeshBasicMaterial({ map: keypadTex(4, 4), toneMapped: false }));
      keypad.rotation.x = -PI / 2;
      keypad.position.set(0.26, 0.176, 0.14);
      grp.add(keypad);

      // 화면 패널
      var screenBack = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.42, 0.07), darker);
      screenBack.position.set(0.22, 0.36, -0.24);
      screenBack.rotation.x = -0.52;
      grp.add(screenBack);
      var screen = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.3), new THREE.MeshBasicMaterial({ map: deskPhoneScreenTex(), toneMapped: false }));
      screen.position.set(0.22, 0.36 + 0.075, -0.24 + 0.115);
      screen.rotation.x = -0.52;
      grp.add(screen);

      // 송수화기
      var handset = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.15, 0.86), darker);
      handset.position.set(-0.58, 0.25, 0.0);
      grp.add(handset);
      var handsetTop = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.5), dark);
      handsetTop.position.set(-0.58, 0.34, 0.0);
      grp.add(handsetTop);
      var cradle = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.86), dark);
      cradle.position.set(-0.58, 0.18, 0.0);
      grp.add(cradle);

      var led = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), new THREE.MeshBasicMaterial({ color: 0x38bdf8, toneMapped: false }));
      led.position.set(0.2, 0.55, -0.2);
      grp.add(led);

      return grp;
    }

    /* ------------------------------ IP 전화기 (무선) ------------------------------ */
    function makeWirelessPhone() {
      var grp = new THREE.Group();
      var body = new THREE.MeshStandardMaterial({ color: 0x33445c, metalness: 0.4, roughness: 0.5 });
      var darker = new THREE.MeshStandardMaterial({ color: 0x1f2c3d, metalness: 0.35, roughness: 0.55 });

      var cradle = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 0.1, 28), darker);
      cradle.position.y = 0.05;
      grp.add(cradle);

      var phone = new THREE.Group();
      var bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.92, 0.12), body);
      phone.add(bodyMesh);
      var screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.27, 0.3),
        new THREE.MeshBasicMaterial({ map: deskPhoneScreenTex(), toneMapped: false })
      );
      screen.position.set(0, 0.2, 0.062);
      phone.add(screen);
      var keypad = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.38), new THREE.MeshBasicMaterial({ map: keypadTex(3, 4), toneMapped: false }));
      keypad.position.set(0, -0.23, 0.062);
      phone.add(keypad);
      var antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 10), darker);
      antenna.position.set(0.13, 0.52, 0);
      phone.add(antenna);

      phone.position.y = 0.56;
      phone.rotation.x = -0.1;
      phone.rotation.y = 0.18;
      grp.add(phone);
      return grp;
    }

    /* ------------------------------ FXS 게이트웨이 ------------------------------ */
    function fxsFaceTex(model, ports) {
      return canvasTexture(640, 220, function (ctx, w, h) {
        var g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#2b3a50');
        g.addColorStop(0.3, '#18222f');
        g.addColorStop(1, '#0b111a');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        // LAN 포트 2
        for (var i = 0; i < 2; i++) {
          ctx.fillStyle = '#1d4ed8';
          ctx.fillRect(60 + i * 92, 84, 72, 62);
          ctx.strokeStyle = '#60a5fa';
          ctx.lineWidth = 3;
          ctx.strokeRect(62 + i * 92, 86, 68, 58);
        }
        // FXS 포트
        for (var j = 0; j < ports; j++) {
          ctx.fillStyle = '#16a34a';
          ctx.fillRect(268 + j * 44, 84, 34, 62);
          ctx.strokeStyle = '#86efac';
          ctx.lineWidth = 2;
          ctx.strokeRect(270 + j * 44, 86, 30, 58);
        }
        // LED
        for (var k = 0; k < 5; k++) {
          ctx.beginPath();
          ctx.arc(40 + k * 18, 52, 5, 0, PI * 2);
          ctx.fillStyle = k === 0 ? '#34d399' : '#38bdf8';
          ctx.fill();
        }
        ctx.fillStyle = '#8fa3bb';
        ctx.font = '700 24px Arial, sans-serif';
        ctx.fillText('GRANDSTREAM  ' + model, 220, 44);
      });
    }

    function makeFXS() {
      var grp = new THREE.Group();
      var body = new THREE.MeshStandardMaterial({ color: 0x1d2735, metalness: 0.5, roughness: 0.45 });
      var box = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.3, 0.86), body);
      box.position.y = 0.15;
      grp.add(box);
      var top = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.04, 0.76), new THREE.MeshStandardMaterial({ color: 0x263244, metalness: 0.4, roughness: 0.5 }));
      top.position.y = 0.32;
      grp.add(top);
      var face = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 0.27), new THREE.MeshBasicMaterial({ map: fxsFaceTex('HT818 v2', 8), toneMapped: false }));
      face.position.set(0, 0.155, 0.436);
      grp.add(face);
      var edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.12, 0.3, 0.86)), new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.25 }));
      edges.position.y = 0.15;
      grp.add(edges);
      return grp;
    }

    /* ------------------------------ 클라우드 (GWN.Cloud) ------------------------------ */
    function makeCloud() {
      var grp = new THREE.Group();
      var mat = new THREE.MeshStandardMaterial({
        color: 0xe6f4ff, emissive: 0x2ea8e6, emissiveIntensity: 0.42, roughness: 0.28, metalness: 0.15, transparent: true, opacity: 0.96
      });
      var blobs = [
        [-0.82, -0.02, 0, 0.5],
        [-0.3, 0.24, 0.05, 0.62],
        [0.36, 0.16, 0, 0.56],
        [0.86, -0.04, 0, 0.42],
        [0.02, -0.06, 0.28, 0.5]
      ];
      blobs.forEach(function (b) {
        var s = new THREE.Mesh(new THREE.SphereGeometry(b[3], 28, 22), mat);
        s.position.set(b[0], b[1], b[2]);
        grp.add(s);
      });
      // 둘러싸는 궤도 링
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.62, 0.022, 10, 80),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
      );
      ring.rotation.x = PI / 2 + 0.32;
      grp.add(ring);
      var ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(1.3, 0.016, 8, 72),
        new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
      );
      ring2.rotation.x = PI / 2 - 0.4;
      ring2.rotation.z = 0.5;
      grp.add(ring2);
      grp.userData.spinRing = ring;
      return grp;
    }

    /* ------------------------------ 매니저 서버 (GWN Manager) ------------------------------ */
    function serverFaceTex() {
      return canvasTexture(256, 256, function (ctx, w, h) {
        var g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#1c3152');
        g.addColorStop(1, '#0b1729');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(125,211,252,0.35)';
        ctx.lineWidth = 3;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#7dd3fc';
        ctx.font = '800 26px Arial, sans-serif';
        ctx.fillText('GWN', 24, 58);
        ctx.font = '700 18px Arial, sans-serif';
        ctx.fillStyle = '#bae6fd';
        ctx.fillText('Manager', 24, 84);
        for (var r = 0; r < 5; r++) {
          for (var c = 0; c < 6; c++) {
            ctx.beginPath();
            ctx.arc(40 + c * 34, 130 + r * 20, 4.2, 0, PI * 2);
            ctx.fillStyle = (r + c) % 3 === 0 ? '#34d399' : '#38bdf8';
            ctx.fill();
          }
        }
      });
    }

    function makeServer() {
      var grp = new THREE.Group();
      var body = new THREE.MeshStandardMaterial({ color: 0x16294a, metalness: 0.6, roughness: 0.4 });
      var tower = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.0, 0.62), body);
      tower.position.y = 0.56;
      grp.add(tower);
      var face = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.9), new THREE.MeshBasicMaterial({ map: serverFaceTex(), toneMapped: false }));
      face.position.set(0, 0.56, 0.315);
      grp.add(face);
      var base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.62, 0.08, 28),
        new THREE.MeshStandardMaterial({ color: 0x1e3e6e, metalness: 0.5, roughness: 0.4 })
      );
      base.position.y = 0.04;
      grp.add(base);
      var edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.62, 1.0, 0.62)), new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.4 }));
      edges.position.y = 0.56;
      grp.add(edges);
      return grp;
    }

    /* ------------------------------ 스위치 박스 ------------------------------ */
    function makeSwitchBox(w, h, d, model, accent, poe) {
      var grp = new THREE.Group();
      var bodyMat = new THREE.MeshStandardMaterial({ color: 0x1a2331, metalness: 0.8, roughness: 0.38 });
      var body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bodyMat);
      grp.add(body);
      var face = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.985, h * 0.88), new THREE.MeshBasicMaterial({ map: switchFaceTex(model, accent, poe), toneMapped: false }));
      face.position.z = d / 2 + 0.004;
      grp.add(face);
      var top = new THREE.Mesh(new THREE.BoxGeometry(w * 0.99, 0.02, d * 0.96), new THREE.MeshStandardMaterial({ color: 0x2c3a4e, metalness: 0.85, roughness: 0.32 }));
      top.position.y = h / 2 + 0.005;
      grp.add(top);
      var edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.32 }));
      grp.add(edges);
      return grp;
    }

    /* ==========================================================================
       씬 배치
       ========================================================================== */
    var interactives = []; // 클릭 가능한 최상위 그룹 (raycast 후 userData 확인)

    function registerDevice(group, model, kind) {
      group.userData.model = model;
      group.userData.kind = kind || 'device';
      group.userData.baseScale = group.scale.x;
      interactives.push(group);
      scene.add(group);
      return group;
    }

    // ---- 바닥 / 플랫폼 (가장자리로 갈수록 투명해지는 원형 그라디언트) ----
    var floorTex = canvasTexture(512, 512, function (ctx, w, h) {
      var g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(34,96,172,0.95)');
      g.addColorStop(0.3, 'rgba(22,66,124,0.8)');
      g.addColorStop(0.62, 'rgba(12,34,68,0.42)');
      g.addColorStop(1, 'rgba(10,27,56,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    var floor = new THREE.Mesh(
      new THREE.CircleGeometry(15, 72),
      new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false })
    );
    floor.rotation.x = -PI / 2;
    floor.position.y = -0.02;
    floor.renderOrder = -1;
    floor.raycast = function () {};
    scene.add(floor);

    var grid = new THREE.GridHelper(28, 28, 0x2c5e9c, 0x15335c);
    grid.position.y = 0.0;
    grid.material.transparent = true;
    grid.material.opacity = 0.22;
    grid.material.depthWrite = false;
    grid.raycast = function () {};
    scene.add(grid);

    function addFloorRing(radius, color, opacity) {
      var r = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.024, 8, 96),
        new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
      );
      r.rotation.x = PI / 2;
      r.position.y = 0.02;
      r.raycast = function () {};
      scene.add(r);
    }
    addFloorRing(7.4, 0x38bdf8, 0.55);
    addFloorRing(4.6, 0x38bdf8, 0.28);
    addFloorRing(10.2, 0x1e5fa0, 0.35);

    // ---- 스위치 랙 (중앙) ----
    var rackBase = new THREE.Mesh(
      new THREE.CylinderGeometry(2.75, 2.95, 0.18, 56),
      new THREE.MeshStandardMaterial({ color: 0x102a52, metalness: 0.65, roughness: 0.42 })
    );
    rackBase.position.y = 0.09;
    rackBase.raycast = function () {};
    scene.add(rackBase);

    var rackGlow = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.03, 8, 80),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
    );
    rackGlow.rotation.x = PI / 2;
    rackGlow.position.y = 0.2;
    rackGlow.raycast = function () {};
    scene.add(rackGlow);

    var sw1 = makeSwitchBox(4.3, 0.3, 2.2, 'GWN7832', '#7dd3fc', 0);
    sw1.position.set(0, 0.33, 0);
    registerDevice(sw1, 'gwn7832');

    var sw2 = makeSwitchBox(3.9, 0.32, 2.0, 'GWN7816P', '#f7c948', 48);
    sw2.position.set(0, 0.69, 0);
    registerDevice(sw2, 'gwn7816p');

    var sw3 = makeSwitchBox(3.4, 0.3, 1.8, 'GWN7803PH Pro', '#4ade80', 24);
    sw3.position.set(0, 1.05, 0);
    registerDevice(sw3, 'gwn7803ph-pro');

    // ---- 컨트롤러 (상단) ----
    var cloud = makeCloud();
    cloud.position.set(0, 6.25, -0.9);
    cloud.scale.setScalar(1.22);
    registerDevice(cloud, 'gwn-cloud', 'cloud');

    var cloudHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTex, color: 0x38bdf8, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
    );
    cloudHalo.scale.set(7.4, 7.4, 1);
    cloudHalo.position.set(0, 6.25, -1.15);
    cloudHalo.raycast = function () {};
    scene.add(cloudHalo);

    var server = makeServer();
    server.position.set(-3.5, 5.05, -1.5);
    server.scale.setScalar(1.1);
    registerDevice(server, 'gwn-manager', 'server');

    var serverHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTex, color: 0x38bdf8, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
    );
    serverHalo.scale.set(4, 4, 1);
    serverHalo.position.set(-3.5, 5.6, -1.6);
    serverHalo.raycast = function () {};
    scene.add(serverHalo);

    // ---- AP 4종 ----
    var ap1 = makeAPDisc(1.0);
    ap1.position.set(-4.6, 3.2, -0.6);
    ap1.rotation.z = 0.07;
    registerDevice(ap1, 'gwn7674');

    var ap2 = makeAPDisc(0.92);
    ap2.position.set(-2.5, 4.1, 3.0);
    ap2.rotation.z = -0.06;
    registerDevice(ap2, 'gwn7665');

    var ap3 = makeAPBox(1.05, 1.45, 0.36, 'GWN7664ELR', '#38bdf8');
    ap3.position.set(4.2, 3.1, -0.7);
    ap3.rotation.y = -0.4;
    registerDevice(ap3, 'gwn7664elr');

    var ap4 = makeAPBox(0.82, 1.26, 0.18, 'GWN7661E', '#22d3ee');
    ap4.position.set(2.5, 3.7, 3.1);
    ap4.rotation.y = -0.42;
    registerDevice(ap4, 'gwn7661e');

    // ---- 음성 장비 (전면) ----
    function addPodium(x, z, r) {
      var pod = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r + 0.08, 0.1, 36),
        new THREE.MeshStandardMaterial({ color: 0x112a52, metalness: 0.6, roughness: 0.45 })
      );
      pod.position.set(x, 0.05, z);
      pod.raycast = function () {};
      scene.add(pod);
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(r + 0.02, 0.02, 8, 48),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
      );
      ring.rotation.x = PI / 2;
      ring.position.set(x, 0.11, z);
      ring.raycast = function () {};
      scene.add(ring);
    }
    addPodium(-2.8, 3.8, 1.05);
    addPodium(0.1, 4.5, 0.72);
    addPodium(2.9, 3.8, 1.0);

    var deskPhone = makeDeskPhone();
    deskPhone.position.set(-2.8, 0.1, 3.8);
    deskPhone.rotation.y = 0.28;
    deskPhone.scale.setScalar(1.02);
    registerDevice(deskPhone, 'grp2604p');

    var wirelessPhone = makeWirelessPhone();
    wirelessPhone.position.set(0.1, 0.1, 4.5);
    wirelessPhone.rotation.y = -0.15;
    wirelessPhone.scale.setScalar(1.08);
    registerDevice(wirelessPhone, 'wp826');

    var fxs = makeFXS();
    fxs.position.set(2.9, 0.1, 3.8);
    fxs.rotation.y = -0.28;
    fxs.scale.setScalar(1.02);
    registerDevice(fxs, 'ht818v2');

    // ---- 라벨 ----
    var labels = [
      [cloud, 'GWN.Cloud', 0, 1.74, 0],
      [server, 'GWN Manager', -0.1, 1.12, 0],
      [ap1, 'Wi-Fi 7 · GWN7674', -0.35, 1.08, 0],
      [ap2, 'Wi-Fi 6E · GWN7665', 0.45, 1.52, 0],
      [ap3, '실외 AP · GWN7664ELR', -0.9, 0.98, 0],
      [ap4, '벽부 AP · GWN7661E', -0.55, 1.95, 0],
      [deskPhone, 'GRP2604P', 0, 1.12, 0],
      [wirelessPhone, 'WP826', 0, 1.3, 0],
      [fxs, 'HT818 v2', 0, 0.86, 0]
    ];
    labels.forEach(function (l) {
      var host = l[0];
      var sp = makeLabel(l[1], { size: l[1].length > 16 ? 0.42 : 0.46 });
      sp.position.set(host.position.x + l[2], host.position.y + l[3], host.position.z + l[4]);
      scene.add(sp);
    });
    var swLabel = makeLabel('L2 · L3 스위치 랙', { size: 0.46, color: '#fde68a', border: 'rgba(253,230,138,0.55)' });
    swLabel.position.set(0, 1.9, 1.15);
    scene.add(swLabel);

    /* ------------------------------ AP 전파 링 ------------------------------ */
    var rings = [];
    function addRadioRings(x, y, z, color, maxScale, basePhase) {
      for (var i = 0; i < 3; i++) {
        var ring = new THREE.Mesh(
          new THREE.RingGeometry(0.9, 1.0, 72),
          new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.5, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
        );
        ring.rotation.x = -PI / 2;
        ring.position.set(x, y - 0.12, z);
        ring.raycast = function () {};
        scene.add(ring);
        rings.push({ mesh: ring, phase: basePhase + i / 3, max: maxScale, speed: 0.34 });
      }
    }
    addRadioRings(ap1.position.x, ap1.position.y, ap1.position.z, 0x38bdf8, 4.6, 0);
    addRadioRings(ap2.position.x, ap2.position.y, ap2.position.z, 0x22d3ee, 4.2, 0.2);
    addRadioRings(ap3.position.x, ap3.position.y, ap3.position.z, 0x38bdf8, 4.4, 0.45);
    addRadioRings(ap4.position.x, ap4.position.y, ap4.position.z, 0x22d3ee, 3.9, 0.65);

    /* ------------------------------ 연결선 + 데이터 패킷 ------------------------------ */
    var links = [
      // 컨트롤러
      { pts: [[0, 1.25, -0.2], [0, 3.4, -0.4], [0, 5.0, -0.8], [0, 5.7, -0.9]], color: 0x22d3ee, n: 6 },
      { pts: [[-0.6, 1.2, -0.3], [-1.8, 3.0, -0.7], [-3.0, 4.4, -1.2], [-3.45, 5.05, -1.5]], color: 0x22d3ee, n: 5 },
      // AP
      { pts: [[-0.9, 1.15, -0.3], [-2.3, 1.6, -0.5], [-3.9, 2.5, -0.55], [-4.5, 3.1, -0.6]], color: 0x38bdf8, n: 6 },
      { pts: [[-0.7, 1.15, 0.45], [-1.4, 2.1, 1.7], [-2.1, 3.2, 2.6], [-2.5, 4.0, 3.0]], color: 0x38bdf8, n: 6 },
      { pts: [[0.9, 1.15, -0.3], [2.2, 1.7, -0.55], [3.5, 2.5, -0.65], [4.1, 3.0, -0.7]], color: 0x38bdf8, n: 6 },
      { pts: [[0.7, 1.15, 0.45], [1.4, 2.1, 1.7], [2.1, 3.0, 2.7], [2.5, 3.6, 3.05]], color: 0x38bdf8, n: 6 },
      // 음성
      { pts: [[-0.8, 0.8, 0.55], [-1.2, 0.45, 2.0], [-2.2, 0.45, 3.2], [-2.75, 0.5, 3.75]], color: 0x34d399, n: 5 },
      { pts: [[0, 0.8, 0.65], [0.05, 0.5, 2.2], [0.1, 0.55, 3.7], [0.1, 0.62, 4.45]], color: 0x34d399, n: 5 },
      { pts: [[0.8, 0.8, 0.55], [1.2, 0.45, 2.0], [2.2, 0.4, 3.2], [2.85, 0.45, 3.75]], color: 0x34d399, n: 5 }
    ];

    var particles = [];
    links.forEach(function (lk, idx) {
      var pts = lk.pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); });
      var curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.35);
      var tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 48, 0.022, 6, false),
        new THREE.MeshBasicMaterial({ color: lk.color, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
      );
      tube.raycast = function () {};
      scene.add(tube);

      var n = lk.n;
      var pos = new Float32Array(n * 3);
      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      var mat = new THREE.PointsMaterial({
        color: lk.color === 0x34d399 ? 0x8ff0c4 : 0x9fe4ff,
        size: 0.24,
        map: dotTex,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
        toneMapped: false
      });
      var pnts = new THREE.Points(geo, mat);
      pnts.raycast = function () {};
      scene.add(pnts);
      particles.push({ curve: curve, geo: geo, n: n, offset: idx * 0.137, speed: 0.1 + (idx % 3) * 0.022, tmp: new THREE.Vector3() });
    });

    /* ------------------------------ 별 / 먼지 입자 ------------------------------ */
    (function addStars() {
      var count = 340;
      var arr = new Float32Array(count * 3);
      for (var i = 0; i < count; i++) {
        var r = 16 + Math.random() * 26;
        var a = Math.random() * PI * 2;
        var y = Math.random() * 26 - 2;
        arr[i * 3] = Math.cos(a) * r;
        arr[i * 3 + 1] = y;
        arr[i * 3 + 2] = Math.sin(a) * r - 4;
      }
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      var m = new THREE.PointsMaterial({ color: 0x9fd6ff, size: 0.2, map: dotTex, transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, toneMapped: false });
      var stars = new THREE.Points(g, m);
      stars.raycast = function () {};
      scene.add(stars);
    })();

    /* ------------------------------ 카메라 프리셋 ------------------------------ */
    // shift: 데스크톱에서 좌측 히어로 문구를 피해 씬을 오른쪽으로 옮기는 카메라 X 오프셋(월드 단위)
    var PRESETS = {
      all: { pos: [0, 8.6, 18.2], tgt: [0, 2.9, 0.5], shift: -2.2 },
      ap: { pos: [-0.6, 8.8, 14.4], tgt: [-0.6, 3.6, 1.2], shift: -1.3 },
      sw: { pos: [1.2, 3.4, 10.6], tgt: [0, 1.05, 0], shift: -1.0 },
      voice: { pos: [0.5, 3.9, 14.2], tgt: [0.2, 0.9, 3.6], shift: -1.3 },
      ctrl: { pos: [-1.0, 9.0, 11.0], tgt: [-1.2, 5.6, -1.0], shift: -1.0 }
    };

    var tween = null;

    function fitFactor() {
      var a = camera.aspect || 1;
      if (a < 1.02) return Math.min(1.55, 1.02 / a + 0.06);
      if (a < 1.22) return 1.05;
      return 1.0;
    }

    function setPreset(name, instant) {
      var pr = PRESETS[name] || PRESETS.all;
      var f = fitFactor();
      var wide = window.innerWidth > 960 && (camera.aspect || 1) > 1.05;
      var sx = wide ? pr.shift || 0 : 0;
      var toTgt = new THREE.Vector3(pr.tgt[0] + sx, pr.tgt[1], pr.tgt[2]);
      var toPos = new THREE.Vector3(pr.pos[0] + sx, pr.pos[1], pr.pos[2]).sub(toTgt).multiplyScalar(f).add(toTgt);

      Array.prototype.forEach.call(document.querySelectorAll('#presetBar [data-preset]'), function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-preset') === name);
      });

      if (instant) {
        camera.position.copy(toPos);
        controls.target.copy(toTgt);
        controls.update();
        tween = null;
        return;
      }
      tween = {
        fromPos: camera.position.clone(),
        fromTgt: controls.target.clone(),
        toPos: toPos,
        toTgt: toTgt,
        t0: performance.now(),
        dur: prefersReduced ? 1 : 1100
      };
      controls.autoRotate = false;
    }

    /* ------------------------------ 자동 회전 ------------------------------ */
    var autoRotateOn = !prefersReduced;
    var resumeTimer = null;
    var autoBtn = document.getElementById('autoRotateBtn');

    function syncAutoBtn() {
      if (!autoBtn) return;
      autoBtn.setAttribute('aria-pressed', autoRotateOn ? 'true' : 'false');
      autoBtn.innerHTML = '자동 회전 <b>' + (autoRotateOn ? 'ON' : 'OFF') + '</b>';
    }
    function setAutoRotate(on) {
      autoRotateOn = !!on;
      controls.autoRotate = autoRotateOn && !tween;
      syncAutoBtn();
    }

    controls.addEventListener('start', function () {
      controls.autoRotate = false;
      clearTimeout(resumeTimer);
    });
    controls.addEventListener('end', function () {
      clearTimeout(resumeTimer);
      if (autoRotateOn) {
        resumeTimer = setTimeout(function () {
          if (autoRotateOn && !tween) controls.autoRotate = true;
        }, 3500);
      }
    });

    if (autoBtn) {
      autoBtn.addEventListener('click', function () {
        setAutoRotate(!autoRotateOn);
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('#presetBar [data-preset]'), function (b) {
      b.addEventListener('click', function () {
        setPreset(b.getAttribute('data-preset'), false);
      });
    });
    syncAutoBtn();

    /* ------------------------------ 레이캐스트 (호버·클릭) ------------------------------ */
    var raycaster = new THREE.Raycaster();
    var ndc = new THREE.Vector2();
    var hovered = null;
    var pointerDown = null;
    var downAt = 0;

    function pick(clientX, clientY) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      var hits = raycaster.intersectObjects(interactives, true);
      if (!hits.length) return null;
      var obj = hits[0].object;
      while (obj && !obj.userData.model) obj = obj.parent;
      return obj || null;
    }

    function setHover(group) {
      if (hovered === group) return;
      if (hovered) hovered.scale.setScalar(hovered.userData.baseScale || 1);
      hovered = group;
      if (hovered) hovered.scale.setScalar((hovered.userData.baseScale || 1) * 1.045);
      canvas.classList.toggle('is-hover', !!hovered);
    }

    var hoverRaf = 0;
    var lastMove = null;
    canvas.addEventListener('pointermove', function (e) {
      if (pointerDown) return;
      lastMove = e;
      if (hoverRaf) return;
      hoverRaf = requestAnimationFrame(function () {
        hoverRaf = 0;
        if (!lastMove) return;
        setHover(pick(lastMove.clientX, lastMove.clientY));
      });
    });
    canvas.addEventListener('pointerleave', function () { setHover(null); });

    canvas.addEventListener('pointerdown', function (e) {
      pointerDown = { x: e.clientX, y: e.clientY };
      downAt = performance.now();
      canvas.classList.add('is-dragging');
      clearTimeout(resumeTimer);
    });
    function endDrag(e) {
      if (!pointerDown) return;
      var dx = Math.abs(e.clientX - pointerDown.x);
      var dy = Math.abs(e.clientY - pointerDown.y);
      var dt = performance.now() - downAt;
      pointerDown = null;
      canvas.classList.remove('is-dragging');
      if (dx < 6 && dy < 6 && dt < 600) {
        var g = pick(e.clientX, e.clientY);
        if (g && g.userData.model && window.GS && typeof window.GS.openModel === 'function') {
          window.GS.openModel(g.userData.model);
          if (window.GS3D && window.GS3D.pauseAutoRotate) window.GS3D.pauseAutoRotate();
        }
      }
    }
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', function () {
      pointerDown = null;
      canvas.classList.remove('is-dragging');
    });

    /* ------------------------------ 리사이즈 ------------------------------ */
    function resize() {
      var w = heroEl.clientWidth;
      var h = heroEl.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(resize).observe(heroEl);
    }
    window.addEventListener('resize', resize);
    resize();

    // 초기 카메라
    setPreset('all', true);
    if (autoRotateOn) controls.autoRotate = true;

    /* ------------------------------ 가시성 ------------------------------ */
    var visible = true;
    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver(
        function (entries) {
          visible = entries[0] ? entries[0].isIntersecting : true;
        },
        { rootMargin: '80px' }
      ).observe(heroEl);
    }

    /* ------------------------------ 애니메이션 루프 ------------------------------ */
    var clock = new THREE.Clock();
    var elapsed = 0;
    var openedOnce = false;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animate() {
      requestAnimationFrame(animate);
      if (!visible || document.hidden) return;

      var dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;

      // 카메라 트윈
      if (tween) {
        var k = Math.min(1, (performance.now() - tween.t0) / tween.dur);
        var e = easeInOutCubic(k);
        camera.position.lerpVectors(tween.fromPos, tween.toPos, e);
        controls.target.lerpVectors(tween.fromTgt, tween.toTgt, e);
        if (k >= 1) {
          tween = null;
          if (autoRotateOn) controls.autoRotate = true;
        }
      }

      // AP 전파 링
      for (var i = 0; i < rings.length; i++) {
        var rg = rings[i];
        var prog = (elapsed * rg.speed + rg.phase) % 1;
        var s = 0.45 + prog * rg.max;
        rg.mesh.scale.set(s, s, 1);
        rg.mesh.material.opacity = (1 - prog) * 0.55 + 0.03;
      }

      // 데이터 패킷 입자
      for (var j = 0; j < particles.length; j++) {
        var pt = particles[j];
        var arr = pt.geo.attributes.position.array;
        for (var q = 0; q < pt.n; q++) {
          var t = (elapsed * pt.speed + pt.offset + q / pt.n) % 1;
          pt.curve.getPointAt(t, pt.tmp);
          arr[q * 3] = pt.tmp.x;
          arr[q * 3 + 1] = pt.tmp.y;
          arr[q * 3 + 2] = pt.tmp.z;
        }
        pt.geo.attributes.position.needsUpdate = true;
      }

      // 클라우드 궤도 링 회전
      if (cloud.userData.spinRing) cloud.userData.spinRing.rotation.z += dt * 0.35;

      // 라벨/장치 미세 부유
      cloud.position.y = 6.25 + Math.sin(elapsed * 0.9) * 0.1;
      cloudHalo.position.y = cloud.position.y;
      server.position.y = 5.05 + Math.sin(elapsed * 0.9 + 1.4) * 0.05;

      controls.update();
      renderer.render(scene, camera);

      if (!openedOnce) {
        openedOnce = true;
        document.documentElement.setAttribute('data-gs3d', 'ready');
      }
    }
    animate();

    /* ------------------------------ 공개 API ------------------------------ */
    window.GS3D = {
      isReady: function () { return true; },
      setPreset: function (name) { setPreset(name, false); },
      setPresetInstant: function (name) { setPreset(name, true); },
      pauseAutoRotate: function () { setAutoRotate(false); },
      resumeAutoRotate: function () { setAutoRotate(true); },
      toggleAutoRotate: function () { setAutoRotate(!autoRotateOn); },
      getState: function () {
        return {
          autoRotate: autoRotateOn,
          camera: camera.position.toArray(),
          target: controls.target.toArray()
        };
      },
      // 디버그/검증용: 모델의 화면 좌표(px) — 클릭 시뮬레이션 테스트에 사용
      screenPoint: function (model) {
        var g = null;
        for (var i = 0; i < interactives.length; i++) {
          if (interactives[i].userData.model === model) { g = interactives[i]; break; }
        }
        if (!g) return null;
        var v = new THREE.Vector3();
        g.getWorldPosition(v);
        v.project(camera);
        var r = canvas.getBoundingClientRect();
        return { x: r.left + (v.x * 0.5 + 0.5) * r.width, y: r.top + (-v.y * 0.5 + 0.5) * r.height };
      }
    };
  }
})();
