/* ==========================================================================
   GRANDSTREAM 제품 데이터 v2 (2026-12-23)
   - 기준 1: 「2026 그랜드스트림 제품 최신 카탈로그」 2~15쪽 (28개 모델)
   - 기준 2: grandstream.co.kr 공식 제품 라인업 product_list.json (2026-12-23 확인, 30개 모델)
       · 신규 반영: GWN7660 (액세스 포인트, Wi-Fi 6 실내형, 조달 25102856)
                     UCM6304 (IP-PBX)  → source:'official', page 를 '공식'으로 표시
       · 공식 사이트와 분류 정렬: 액세스 포인트(실내·실외·벽부 / Wi-Fi 7·6E·6),
         네트워크 스위치(광집선 GWN7832 · L3 GWN7831 외 · L2), 보이스(IP-PBX·게이트웨이·IP전화기),
         매니저·클라우드
       · 조달청 물품식별번호 25612625 = GWN7664ELR·GWN7721 중복 → 공식 사이트에서도 동일하게 표기됨
       · 25187548 (GWN7803/7803P) → 카탈로그에만 표기, 공식 사이트에는 미표시 (카탈로그 값 유지 + note)
   - 카탈로그 인쇄상 특이사항은 각 제품 note 에 기록 (화면에도 표시)
   ========================================================================== */
window.GS_DATA = (function () {
  const AP_MGMT =
    '임베디드 컨트롤러 / 로컬 AP 최대 50대 관리 / GWN.Cloud 기반 무제한 AP 관리 / 온프레미스 소프트웨어 컨트롤러 / 최대 3,000대 AP 관리';

  const SW_L3_COMMON = [
    ['네트워크 기능', 'VLAN', '4K VLANs'],
    ['네트워크 기능', '멀티캐스트', 'IGMP Snooping (IGMPv2/v3) · MLD Snooping (MLDv1/v2) · MVR (pending)'],
    ['네트워크 기능', 'DHCP', 'DHCP server, DHCP relay, Option 82, 60, 160 and 43'],
    ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
    ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
  ];

  const SW_L2_COMMON = (acl) => [
    ['네트워크 기능', 'VLAN', '4K VLANs'],
    ['네트워크 기능', '멀티캐스트', 'IGMP Snooping / MLD Snooping / MVR (pending)'],
    ['네트워크 기능', 'QoS / ACL', acl],
    ['네트워크 기능', 'DHCP', 'DHCP server, DHCP relay, Option 82, 60, 160 and 43'],
    ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
    ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
  ];

  const QOS_L2_STD =
    'Port priority / Priority mapping / Queue scheduling (SP, WRR, WFQ, SP-WRR, SP-WFQ) / Traffic shaping / Rate limit';
  const QOS_VOICE_PENDING =
    'Auto detection and prioritization of voice/video/RTP/SIP/other latency-sensitive packets (pending) / Port priority / Priority mapping / Queue scheduling (SP, WRR, WFQ, SP-WRR, SP-WFQ) / Traffic shaping / Rate limit / 1.5K ACL for Ethernet, IPv4 and IPv6';
  const QOS_PRO =
    'Port priority / Priority mapping (802.1p, DSCP, IP precedence) / Queue scheduling (SP, WRR, WFQ, SP-WRR, SP-WFQ) / Traffic shaping / Rate limit / ';

  const products = [
    /* ------------------------------ Wi-Fi 7 AP ------------------------------ */
    {
      id: 'gwn7674', model: 'GWN7674', cat: 'ap', sub: 'wifi7', tag: 'Wi-Fi 7 AP', page: 4,
      name: '실내용 Tri-Band Wi-Fi 7 4×4 엑세스포인트',
      img: 'assets/gwn7674.webp',
      desc:
        'GWN7674는 최대 21Gbps(BE21000)의 무선 속도를 지원하는 강력한 엔터프라이즈급 Wi-Fi 7 엑세스포인트로, 중견 기업 및 대규모 엔터프라이즈 환경의 중·고밀도 사용자 환경에 최적화된 무선 네트워크 성능을 제공합니다.',
      chips: ['최대 21Gbps (BE21000)', '동시 768 클라이언트', '4×4:4 Tri-Band MU-MIMO', '10G PoE + 2.5G PoE'],
      kws: ['wifi7', 'wi-fi 7', 'be21000', '21gbps', '768', '4x4', '10g', 'poe', '실내', '천장', 'ap', '엑세스포인트'],
      specs: [
        ['무선', 'Wi-Fi 표준', 'IEEE 802.11a/b/g/n/ac/ax/be'],
        ['무선', '채널 대역폭', '2.4G: 20 / 40MHz · 5G: 20 / 40 / 80 / 160 / 240MHz · 6G: 20 / 40 / 80 / 160 / 320MHz'],
        ['무선', 'MU-MIMO', '2.4GHz 2×2:2 · 5GHz 4×4:4 · 6GHz 4×4:4, MU-MIMO'],
        ['무선', '무선 처리량', '11529 Mbps (6GHz) · 8647 Mbps (5GHz) · 688 Mbps (2.4GHz)'],
        ['무선', 'SSID', '48 SSIDs total, 16 per radio (2.4GHz & 5GHz & 6GHz)'],
        ['무선', '동시 클라이언트', '768'],
        ['무선', '블루투스(BLE)', 'BLE 5.3 지원'],
        ['하드웨어', '네트워크 인터페이스', '1× 10G Ethernet RJ45 port (PoE input) · 1× 2.5G Ethernet RJ45 port (PoE input)'],
        ['하드웨어', '네트워크 관리', AP_MGMT],
        ['전원', '전원 타입', 'PoE Input 802.3bt'],
        ['전원', '최대 소비전력', '36W']
      ]
    },
    {
      id: 'gwn7672', model: 'GWN7672', cat: 'ap', sub: 'wifi7', tag: 'Wi-Fi 7 AP', page: 4,
      procurement: '26166228',
      name: '실내용 Tri-Band Wi-Fi 7 2×2 엑세스포인트',
      img: 'assets/gwn7672.webp',
      desc:
        'GWN7672는 2×2:2 MIMO 기반의 Wi-Fi 7 트라이밴드 엑세스포인트로, 최대 11Gbps(BE11000)의 무선 속도를 제공하며 중·고밀도 사용자 환경에서도 안정적인 무선 네트워크 성능을 제공합니다. 기업, 캠퍼스, 호텔, 상업시설 등 다양한 비즈니스 환경에서 고성능 무선 연결과 높은 확장성을 지원합니다.',
      chips: ['최대 11Gbps (BE11000)', '동시 384 클라이언트', '2×2:2 Tri-Band MU-MIMO', '2×5G RJ45 · PoE+'],
      kws: ['wifi7', 'wi-fi 7', 'be11000', '11gbps', '384', '2x2', '5g', 'poe', '실내', '천장', 'ap', '엑세스포인트'],
      note:
        '카탈로그 4쪽의 채널 대역폭 행에 MU-MIMO 값이 중복 기재되어 있어, 2쪽 라인업 표의 대역폭(2.4G 20/40MHz · 5G 20~240MHz · 6G 20~320MHz)을 기준으로 정리했습니다.',
      specs: [
        ['무선', 'Wi-Fi 표준', 'IEEE 802.11 a/b/g/n/ac/ax/be'],
        ['무선', '채널 대역폭', '2.4G: 20 / 40MHz · 5G: 20 / 40 / 80 / 160 / 240MHz · 6G: 20 / 40 / 80 / 160 / 320MHz'],
        ['무선', 'MU-MIMO', '2×2:2 2.4GHz · 2×2:2 5GHz · 2×2:2 6GHz, MU-MIMO'],
        ['무선', '무선 처리량', '5765 Mbps (6GHz) · 4320 Mbps (5GHz) · 688 Mbps (2.4GHz)'],
        ['무선', 'SSID', '48 SSIDs total, 16 per radio (2.4GHz, 5GHz, and 6GHz)'],
        ['무선', '동시 클라이언트', '384'],
        ['무선', '블루투스(BLE)', 'BLE 5.3 지원'],
        ['하드웨어', '네트워크 인터페이스', '2× 5G Ethernet RJ45 ports'],
        ['하드웨어', '네트워크 관리', AP_MGMT],
        ['전원', '전원 타입', 'PoE+ 802.3at'],
        ['전원', '최대 소비전력', '25W']
      ]
    },

    /* --------------------------- Wi-Fi 6(E) 실내/벽부 --------------------------- */
    {
      id: 'gwn7665', model: 'GWN7665', cat: 'ap', sub: 'wifi6e', tag: 'Wi-Fi 6E AP', page: 5,
      procurement: '25612626',
      name: '실내용 Wi-Fi 6E 2×2 엑세스포인트',
      img: 'assets/gwn7665.webp',
      desc:
        'GWN7665는 Wi-Fi 6E 기술을 기반으로 설계된 엔터프라이즈급 무선 엑세스포인트로, 중·고밀도 사용자 환경에서도 안정적이고 고속의 무선 네트워크 성능을 제공합니다. 기업, 캠퍼스, 호텔, 상업시설 등 다양한 비즈니스 환경에서 효율적인 무선 네트워크 구축을 지원합니다.',
      chips: ['최대 5.4Gbps (Wi-Fi 6E)', '동시 384 클라이언트', '2×2:2 Tri-Band MU-MIMO', '2.5G RJ45 + 1G RJ45'],
      kws: ['wifi6e', 'wi-fi 6e', '6ghz', '5.4gbps', '384', '2x2', 'ble 5.2', '2.5g', '실내', 'ap', '엑세스포인트'],
      specs: [
        ['무선', 'Wi-Fi 표준', 'IEEE 802.11 a/b/g/n/ac/ax'],
        ['무선', '채널 대역폭', '2.4G: 20 / 40MHz · 5G: 20 / 40 / 80 / 160MHz · 6G: 20 / 40 / 80 / 160MHz'],
        ['무선', 'MU-MIMO', '2×2:2 2.4GHz · 2×2:2 5GHz · 2×2:2 6GHz, MU-MIMO'],
        ['무선', '무선 처리량', '2403 Mbps (6GHz) · 2403 Mbps (5GHz) · 573.5 Mbps (2.4GHz)'],
        ['무선', 'SSID', '48 SSIDs total, 16 per radio (2.4GHz & 5GHz & 6GHz)'],
        ['무선', '동시 클라이언트', '384'],
        ['무선', '블루투스(BLE)', 'BLE 5.2 지원'],
        ['하드웨어', '네트워크 인터페이스', '1× autosensing 10/100/1000 Base-T Ethernet port · 1× autosensing 10/100/2500 Base-T Ethernet port'],
        ['하드웨어', '네트워크 관리', AP_MGMT],
        ['전원', '전원 타입', 'PoE 802.3at'],
        ['전원', '최대 소비전력', '22.55W']
      ]
    },
    {
      id: 'gwn7664e', model: 'GWN7664E', cat: 'ap', sub: 'wifi6-in', tag: 'Wi-Fi 6 AP', page: 5,
      procurement: '25612624',
      name: '실내용 Wi-Fi 6 4×4 엑세스포인트',
      img: 'assets/gwn7664e.webp',
      desc:
        'GWN7664E는 AX6000 성능을 지원하는 Wi-Fi 6 기반의 엔터프라이즈급 엑세스포인트로, 중대형 기업 환경과 다층 건물, 주거 및 상업 시설 등 다양한 환경에서 안정적이고 고성능의 무선 네트워크를 제공합니다. 높은 사용자 수를 안정적으로 지원하도록 설계되어 효율적인 비즈니스 무선 인프라 구축에 적합합니다.',
      chips: ['최대 6Gbps (AX6000)', '동시 512 클라이언트', '4×4:4 듀얼밴드 MU-MIMO', '2×2.5G 포트'],
      kws: ['wifi6', 'wi-fi 6', 'ax6000', '6gbps', '512', '4x4', '2.5g', '실내', 'ap', '엑세스포인트'],
      specs: [
        ['무선', 'Wi-Fi 표준', 'IEEE 802.11 a/b/g/n/ac/ax'],
        ['무선', '채널 대역폭', '2.4G: 20 / 40MHz · 5G: 20 / 40 / 80 / 160MHz'],
        ['무선', 'MU-MIMO', '4×4:4 2.4GHz · 4×4:4 5GHz, MU-MIMO'],
        ['무선', '무선 처리량', '4804 Mbps (5GHz) · 1147 Mbps (2.4GHz)'],
        ['무선', 'SSID', '32 SSIDs total, 16 per radio (2.4GHz & 5GHz)'],
        ['무선', '동시 클라이언트', '512'],
        ['무선', '블루투스(BLE)', '—'],
        ['하드웨어', '네트워크 인터페이스', '2× 2.5G Ports'],
        ['하드웨어', '네트워크 관리', AP_MGMT],
        ['전원', '전원 타입', 'PoE 802.3at'],
        ['전원', '최대 소비전력', '21W']
      ]
    },
    {
      id: 'gwn7660e', model: 'GWN7660E', cat: 'ap', sub: 'wifi6-in', tag: 'Wi-Fi 6 AP', page: 6,
      procurement: '25846423',
      name: '실내용 Wi-Fi 6 3×3 액세스포인트',
      img: 'assets/gwn7660e.webp',
      desc:
        'GWN7660E는 중·고밀도 환경을 위한 기업용 Wi-Fi 6 엑세스포인트로, MU-MIMO와 빔포밍 기술을 통해 향상된 무선 성능과 넓은 Wi-Fi 커버리지를 제공합니다. 최대 256명의 클라이언트를 지원하며, GWN.Cloud와 GWN Manager를 통한 클라우드 및 온프레미스 네트워크 관리가 가능합니다.',
      chips: ['최대 3Gbps (AX3000)', '동시 256 클라이언트', '2×2:2 + 3×3:2 MU-MIMO', '1G RJ45 · PoE 802.3af/at'],
      kws: ['wifi6', 'wi-fi 6', 'ax3000', '3gbps', '256', '3x3', '빔포밍', '1g', '실내', 'ap', '엑세스포인트'],
      specs: [
        ['무선', 'Wi-Fi 표준', 'IEEE 802.11 a/b/g/n/ac/ax'],
        ['무선', '채널 대역폭', '2.4G: 20 / 40MHz · 5G: 20 / 40 / 80 / 160MHz'],
        ['무선', 'MU-MIMO', '2×2:2 2.4GHz · 3×3:2 5GHz, MU-MIMO'],
        ['무선', '무선 처리량', '2402 Mbps (5GHz) · 573.5 Mbps (2.4GHz)'],
        ['무선', 'SSID', '32 SSIDs total, 16 per radio (2.4GHz & 5GHz)'],
        ['무선', '동시 클라이언트', '256'],
        ['무선', '블루투스(BLE)', '—'],
        ['하드웨어', '네트워크 인터페이스', '1× autosensing 10/100/1000 Base-T Ethernet port'],
        ['하드웨어', '네트워크 관리', AP_MGMT],
        ['전원', '전원 타입', 'PoE 802.3af / 802.3at'],
        ['전원', '최대 소비전력', '12.95W']
      ]
    },
    {
      id: 'gwn7660', model: 'GWN7660', cat: 'ap', sub: 'wifi6-in', tag: 'Wi-Fi 6 AP', page: '공식', source: 'official',
      procurement: '25102856',
      name: '실내용 Wi-Fi 6 2×2 액세스포인트',
      img: 'assets/gwn7660.webp',
      desc:
        'GWN7660은 총 1.77Gbps 무선 처리량과 듀얼밴드 2×2:2 MU-MIMO·DL/UL OFDMA를 지원하는 실내형 Wi-Fi 6 액세스포인트입니다. 최대 175m 커버리지와 500대 이상의 동시 클라이언트, 2개의 기가비트 이더넷 포트를 제공하며, PoE 자동 감지 전력 적응과 보안 부팅·장치별 고유 인증서를 갖췄습니다.',
      chips: ['총 1.77Gbps · 175m 커버리지', '동시 500+ 클라이언트', '듀얼밴드 2×2:2 MU-MIMO · OFDMA', '2× 1G 이더넷 · PoE'],
      kws: ['wifi6', 'wi-fi 6', '7660', '1.77gbps', '500', '2x2', 'ofdma', 'mu-mimo', '175m', '실내', 'poe', 'ap', '엑세스포인트'],
      note:
        '2026 그랜드스트림 카탈로그(2~15쪽)에는 수록되지 않은 모델로, grandstream.co.kr 공식 제품 라인업에서 확인했습니다(2026-12-23). 스펙은 공식 사이트에 표기된 항목만 정리했습니다.',
      specs: [
        ['무선', '무선 처리량 · 유선 포트', '총 1.77Gbps 무선 처리량 · 2× 기가비트 이더넷 포트'],
        ['무선', 'MU-MIMO · OFDMA', '듀얼밴드 2×2:2 MU-MIMO · DL/UL OFDMA'],
        ['무선', '커버리지', '최대 175m'],
        ['무선', '동시 클라이언트', '500대 이상'],
        ['무선', 'QoS', '고급 QoS 지원'],
        ['보안', '보안', '보안 부팅 · 장치별 고유 인증서 제공'],
        ['전원', '전원', 'PoE 자동 감지 전력 적응'],
        ['관리', '로컬 관리', '최대 50대 로컬 AP 관리 가능']
      ]
    },
    {
      id: 'gwn7661e', model: 'GWN7661E', cat: 'ap', sub: 'wall', tag: 'Wi-Fi 6 벽부형', page: 6,
      procurement: '25632329',
      name: '벽부형 Wi-Fi 6 3×3 엑세스포인트',
      img: 'assets/gwn7661e.webp',
      desc:
        'GWN7661E는 AX3000 성능의 Wi-Fi 6 벽부형 엑세스포인트로, 사무실, 호텔, 아파트 등 다양한 환경에서 안정적인 무선 네트워크를 제공합니다. 최대 3Gbps의 무선 속도와 100m 커버리지를 지원하며, 3개의 기가비트 포트를 통해 IP 전화, TV, PC 등 다양한 유선 장치 연결이 가능합니다. GWN.Cloud 및 GWN Manager를 통한 클라우드와 온프레미스 네트워크 관리 기능을 제공합니다.',
      chips: ['최대 3Gbps · 커버리지 100m', '동시 256 클라이언트', '벽부형 · 기가비트 3포트', 'PSE 포트 최대 12W'],
      kws: ['wifi6', 'wi-fi 6', 'ax3000', '벽부형', 'wall', '256', '3x3', 'pse', '100m', '호텔', 'ap', '엑세스포인트'],
      specs: [
        ['무선', 'Wi-Fi 표준', 'IEEE 802.11 a/b/g/n/ac/ax'],
        ['무선', '채널 대역폭', '2.4G: 20 / 40MHz · 5G: 20 / 40 / 80 / 160MHz'],
        ['무선', 'MU-MIMO', '2×2:2 2.4GHz · 3×3:2 5GHz, MU-MIMO'],
        ['무선', '무선 처리량', '2402 Mbps (5GHz) · 573.5 Mbps (2.4GHz)'],
        ['무선', 'SSID', '32 SSIDs total, 16 per radio (2.4GHz & 5GHz)'],
        ['무선', '동시 클라이언트', '256'],
        ['무선', '블루투스(BLE)', '—'],
        ['하드웨어', '네트워크 인터페이스', '1× autosensing 10/100/1000 uplink Ethernet port with PoE/PoE+ · 2× autosensing 10/100/1000 Ethernet port with PSE · 1× autosensing 10/100/2500 Ethernet port'],
        ['하드웨어', '네트워크 관리', AP_MGMT],
        ['전원', '전원 타입', 'Support 802.3az · PoE 802.3af / 802.3at'],
        ['전원', '전력', '모든 PSE 포트 최대 출력 12W · 최대 소비전력 25W']
      ]
    },

    /* --------------------------- Wi-Fi 6 실외형 AP --------------------------- */
    {
      id: 'gwn7664elr', model: 'GWN7664ELR', cat: 'ap', sub: 'wifi6-out', tag: 'Wi-Fi 6 실외형', page: 7,
      procurement: '25612625',
      name: '실외용 Wi-Fi 6 4×4 엑세스포인트',
      img: 'assets/gwn7664elr.webp',
      desc:
        'GWN7664ELR은 야외 환경을 위한 Wi-Fi 6 기반의 고성능 엑세스포인트로, IP67 방수 설계와 4×4:4 MU-MIMO 및 OFDMA 기술을 통해 최대 6Gbps의 무선 속도와 최대 300m의 확장된 커버리지를 제공합니다. 최대 512개의 클라이언트를 지원하며, GWN.Cloud와 GWN Manager를 통한 클라우드 및 온프레미스 네트워크 관리가 가능합니다. 공공 Wi-Fi, 기업, 공장, 학교 등 고밀도 야외 환경에 적합합니다.',
      chips: ['최대 6Gbps · 커버리지 300m', 'IP67 방수 · 동시 512 클라이언트', '4×4:4 MU-MIMO · OFDMA', '2.5G RJ45 + 2.5G SFP'],
      kws: ['wifi6', '실외', 'outdoor', 'ip67', '300m', '6gbps', '512', '4x4', 'ofdma', 'ap', '엑세스포인트'],
      note:
        '카탈로그 7쪽 인터페이스 표기 "1x 2.5G SFP Port5337"의 숫자는 인쇄 오류로 보여 "2.5G SFP port"로 정리했습니다. 조달청 물품식별번호 25612625는 11쪽 GWN7721과 동일하게 기재되어 있으며, grandstream.co.kr 공식 라인업에서도 두 모델 모두 25612625로 표시됩니다(2026-12-23 확인).',
      specs: [
        ['무선', 'Wi-Fi 표준', 'IEEE 802.11 b/g/n/ac/ax'],
        ['무선', '채널 대역폭', '5G: 20 / 40 / 80 / 160MHz (×4) · 2.4G: 20 / 40MHz (×4)'],
        ['무선', 'MU-MIMO', '4×4:4 2.4GHz · 4×4:4 5GHz, MU-MIMO'],
        ['무선', '무선 처리량', '4804 Mbps (5GHz) · 1147 Mbps (2.4GHz)'],
        ['무선', 'SSID', '32 SSIDs total, 16 per radio (2.4GHz & 5GHz)'],
        ['무선', '동시 클라이언트', '512'],
        ['무선', '블루투스(BLE)', '—'],
        ['하드웨어', '네트워크 인터페이스', '1× 2.5G RJ45 port + 1× 2.5G SFP port'],
        ['하드웨어', '네트워크 관리', AP_MGMT],
        ['전원', '전원 타입', 'PoE 802.3at'],
        ['전원', '최대 소비전력', '24W'],
        ['환경', '보호 · 커버리지', 'IP67 방수 설계 · 최대 300m 커버리지']
      ]
    },
    {
      id: 'gwn7660elr', model: 'GWN7660ELR', cat: 'ap', sub: 'wifi6-out', tag: 'Wi-Fi 6 실외형', page: 7,
      procurement: '25703737',
      name: '실외용 Wi-Fi 6 2×2 엑세스포인트',
      img: 'assets/gwn7660elr.webp',
      desc:
        'GWN7660ELR은 고밀도 환경을 위한 장거리 Wi-Fi 6 실외형 엑세스포인트로, 2×2:2 MIMO와 OFDMA 기술을 통해 안정적인 무선 성능과 최대 300m의 확장된 커버리지를 제공합니다. IP67 방수·방진 설계와 -30℃~60℃의 넓은 작동 온도를 지원하여 다양한 야외 환경에서도 안정적으로 운영할 수 있으며, GWN.Cloud와 GWN Manager를 통한 클라우드 및 온프레미스 네트워크 관리가 가능합니다.',
      chips: ['최대 300m 장거리 커버리지', 'IP67 · -30℃~60℃ 동작', '동시 256 클라이언트', '1G RJ45 + 2.5G SFP'],
      kws: ['wifi6', '실외', 'outdoor', 'ip67', '300m', '256', '2x2', 'ofdma', '방수', 'ap', '엑세스포인트'],
      specs: [
        ['무선', 'Wi-Fi 표준', 'IEEE 802.11 a/b/g/n/ac/ax'],
        ['무선', '채널 대역폭', '2.4G: 20 / 40MHz · 5G: 20 / 40 / 80 / 160MHz'],
        ['무선', 'MU-MIMO', '2×2:2 2.4GHz · 2×2:2 5GHz, MU-MIMO'],
        ['무선', '무선 처리량', '2402 Mbps (5GHz) · 573.5 Mbps (2.4GHz)'],
        ['무선', 'SSID', '32 SSIDs total, 16 per radio (2.4GHz & 5GHz)'],
        ['무선', '동시 클라이언트', '256'],
        ['무선', '블루투스(BLE)', '—'],
        ['하드웨어', '네트워크 인터페이스', '1× 1G RJ45 port · 1× 2.5G SFP port'],
        ['하드웨어', '네트워크 관리', AP_MGMT],
        ['전원', '전원 타입', 'PoE 802.3af / 802.3at'],
        ['전원', '최대 소비전력', '13W'],
        ['환경', '보호 · 동작 온도', 'IP67 방수·방진 · -30℃~60℃ · 최대 300m 커버리지']
      ]
    },

    /* --------------------------- L3 광모듈 집선 스위치 --------------------------- */
    {
      id: 'gwn7832', model: 'GWN7832', cat: 'sw', sub: 'fiber', tag: '광집선 스위치 (12×10G)', page: 8,
      name: 'Layer 3 네트워크 광모듈 집선스위치 (Non PoE)',
      img: 'assets/gwn7832.webp',
      desc:
        'GWN7832는 대규모 기업 네트워크 및 데이터 집선 환경을 위한 고성능 Layer 3 집선 스위치로, 최대 12개의 10Gb SFP+ 포트를 통해 초고속 네트워크 연결과 높은 확장성을 제공합니다. 고급 VLAN, QoS, IGMP/MLD Snooping 및 강력한 보안 기능을 통해 안정적인 네트워크 운영을 지원하며, GWN.Cloud 및 GWN Manager 기반의 클라우드·온프레미스 관리 플랫폼을 통해 중앙 집중식 네트워크 관리가 가능합니다.',
      chips: ['12× 10G SFP+', '스위치 용량 240Gbps', '178.56Mpps · 지연 <2μs', '4K VLAN · 32K MAC'],
      kws: ['l3', '집선', '10g', 'sfp+', '240gbps', '178.56mpps', 'non poe', '스위치', 'aggregation'],
      specs: [
        ['네트워크 인터페이스', '인터페이스', '12× 10G SFP+'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', '2개 제공'],
        ['네트워크 인터페이스', '전원', '1개 기본제공(60W) / 4핀 12V/60W External RPS(별매)'],
        ['네트워크 성능', '스위치 용량', '240Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '178.56Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '<2μs / 32K MAC addresses / 6 link aggregation'],
        ['네트워크 기능', 'VLAN', '4K VLANs'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping (IGMPv2/v3) · MLD Snooping (MLDv1/v2) · MVR (pending)'],
        ['네트워크 기능', 'QoS / ACL', 'Port priority / Priority mapping / Queue scheduling (SP, WRR, WFQ, SP-WRR, SP-WFQ) / Traffic shaping / Rate limit'],
        ['네트워크 기능', 'DHCP', 'DHCP server, DHCP relay, Option 82, 60, 160 and 43'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },
    {
      id: 'gwn7831', model: 'GWN7831', cat: 'sw', sub: 'l3', tag: 'L3 스위치 (광모듈 집선)', page: 8,
      name: 'Layer 3 네트워크 광모듈 집선스위치 (Non PoE)',
      img: 'assets/gwn7831.webp',
      desc:
        'GWN7831은 중·대규모 기업 네트워크 환경을 위한 Layer 3 집선 스위치로, 24개의 SFP 포트와 4개의 10Gb SFP+ 업링크 포트를 제공하여 고성능 네트워크 확장과 안정적인 데이터 전송을 지원합니다. 고급 VLAN, QoS, IGMP/MLD Snooping 및 다양한 보안 기능을 통해 안정적이고 효율적인 네트워크 운영이 가능하며, GWN.Cloud 및 GWN Manager를 통한 클라우드·온프레미스 네트워크 관리 기능을 제공합니다.',
      chips: ['24× 1G GbE + 4× 10G SFP+ + 4× Combo', '스위치 용량 128Gbps', '95.232Mpps · 지연 <4μs', '14 link aggregation'],
      kws: ['l3', '집선', 'sfp', '10g', '128gbps', '95.232mpps', 'combo', 'non poe', '스위치'],
      specs: [
        ['네트워크 인터페이스', '인터페이스', '24× 1G GbE / 4× 10G SFP+ / 4× Combo'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', '2개 제공'],
        ['네트워크 인터페이스', '전원', '1개 기본제공(60W) / 4핀 12V/60W External RPS(별매)'],
        ['네트워크 성능', '스위치 용량', '128Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '95.232Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '<4μs / 16K MAC addresses / 14 link aggregation'],
        ['네트워크 기능', 'VLAN', '4K VLANs'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping (IGMPv2/v3) · MLD Snooping (MLDv1/v2) · MVR (pending)'],
        ['네트워크 기능', 'QoS / ACL', 'Port priority / Priority mapping / Queue scheduling (SP, WRR, WFQ, SP-WRR, SP-WFQ) / Traffic shaping / Rate limit'],
        ['네트워크 기능', 'DHCP', 'DHCP server, DHCP relay, Option 82, 60, 160 and 43'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },

    /* ------------------------------- L3 스위치 ------------------------------- */
    {
      id: 'gwn7816', model: 'GWN7816', cat: 'sw', sub: 'l3', tag: 'L3 스위치 48포트', page: 9,
      name: 'Layer 3 네트워크 스위치 (48포트 · Non PoE)',
      img: 'assets/gwn7816.webp',
      desc:
        'GWN7816(P)는 중·대형 기업 환경을 위한 48포트 Layer 3 관리형 네트워크 스위치로, 안정적이고 확장 가능한 고성능 네트워크 구축을 지원합니다. VLAN, QoS, IGMP/MLD 스누핑 등 다양한 네트워크·보안 기능을 제공하며, Web UI, CLI, GWN.Cloud, GWN Manager를 통한 중앙 관리가 가능합니다.',
      chips: ['48× 1G GbE + 6× 10G SFP+', '스위치 용량 216Gbps', '160.704Mpps · 지연 4μs 미만', '32K MAC · 27 link aggregation'],
      kws: ['l3', '48포트', '48 port', 'gbE', 'sfp+', '216gbps', '160.704mpps', 'non poe', '스위치'],
      specs: [
        ['네트워크 인터페이스', '인터페이스', '48× 1G GbE / 6× 10G SFP+'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', '4개 제공'],
        ['PoE 포트', 'PoE 포트수', '— (Non PoE)'],
        ['PoE 포트', 'PoE 최대 총출력전력', '—'],
        ['네트워크 성능', '스위치 용량', '216Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '160.704Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '4μs 미만 / 32K MAC addresses / 27 link aggregation'],
        ['네트워크 기능', 'VLAN', '4K VLANs'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping / MLD Snooping / MVR (pending)'],
        ['네트워크 기능', 'QoS / ACL', QOS_L2_STD + ' / 2K ACL for Ethernet, IPv4 and IPv6'],
        ['네트워크 기능', 'DHCP', 'DHCP server, DHCP relay, Option 82, 60, 160 and 43'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },
    {
      id: 'gwn7816p', model: 'GWN7816P', cat: 'sw', sub: 'l3', tag: 'L3 스위치 48포트 PoE', page: 9,
      name: 'Layer 3 네트워크 스위치 (48포트 · PoE)',
      img: 'assets/gwn7816.webp',
      desc:
        'GWN7816P는 중·대형 기업 환경을 위한 48포트 Layer 3 관리형 PoE 스위치로, IP 전화기, IP 카메라, Wi-Fi 엑세스포인트 등 다양한 장치에 전원을 공급할 수 있습니다. VLAN, QoS, IGMP/MLD 스누핑 등 다양한 네트워크·보안 기능과 Web UI, CLI, GWN.Cloud, GWN Manager를 통한 중앙 관리를 지원합니다.',
      chips: ['48× 1G GbE + 6× 10G SFP+', '48 PoE 포트 · 740W (1 PSU)', 'PoE++ 60W (1–8포트)', '216Gbps · 160.704Mpps'],
      kws: ['l3', '48포트', 'poe', 'poe++', '740w', 'sfp+', '216gbps', '160.704mpps', '스위치'],
      specs: [
        ['네트워크 인터페이스', '인터페이스', '48× 1G GbE / 6× 10G SFP+'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', '4개 제공'],
        ['PoE 포트', 'PoE 포트수', '48'],
        ['PoE 포트', 'PoE 포트별 최대 출력전력', '60W (1–8포트, PoE++) · 30W (9–48포트)'],
        ['PoE 포트', 'PoE 최대 총출력전력', '1PSU당 740W'],
        ['PoE 포트', 'PoE 표준', 'IEEE 802.3af/at/bt'],
        ['네트워크 성능', '스위치 용량', '216Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '160.704Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '4μs 미만 / 32K MAC addresses / 27 link aggregation'],
        ['네트워크 기능', 'VLAN', '4K VLANs'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping / MLD Snooping / MVR (pending)'],
        ['네트워크 기능', 'QoS / ACL', QOS_L2_STD + ' / 2K ACL for Ethernet, IPv4 and IPv6'],
        ['네트워크 기능', 'DHCP', 'DHCP server, DHCP relay, Option 82, 60, 160 and 43'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },
    {
      id: 'gwn7813', model: 'GWN7813', cat: 'sw', sub: 'l3', tag: 'L3 스위치 24포트', page: 9,
      name: 'Layer 3 네트워크 스위치 (24포트 · Non PoE)',
      img: 'assets/gwn7813.webp',
      desc:
        'GWN7813(P)는 중·대형 기업 환경을 위한 Layer 3 관리형 네트워크 스위치로, 안정적이고 확장 가능한 고성능 네트워크 구축을 지원합니다. VLAN, QoS, IGMP/MLD 스누핑 등 다양한 네트워크·보안 기능을 제공하며, Web UI, CLI, GWN.Cloud, GWN Manager를 통한 중앙 관리가 가능합니다.',
      chips: ['24× 1G GbE + 4× 10G SFP+', '스위치 용량 128Gbps', '95.232Mpps · 지연 4μs 미만', '32 link aggregation'],
      kws: ['l3', '24포트', '24 port', 'sfp+', '128gbps', '95.232mpps', 'non poe', '스위치'],
      specs: [
        ['네트워크 인터페이스', '인터페이스', '24× 1G GbE / 4× 10G SFP+'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', '—'],
        ['PoE 포트', 'PoE 포트수', '— (Non PoE)'],
        ['PoE 포트', 'PoE 최대 총출력전력', '—'],
        ['네트워크 성능', '스위치 용량', '128Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '95.232Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '4μs 미만 / 16K MAC addresses / 32 link aggregation'],
        ['네트워크 기능', 'VLAN', '4K VLANs'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping / MLD Snooping / MVR (pending)'],
        ['네트워크 기능', 'QoS / ACL', QOS_L2_STD + ' / 2K ACL for Ethernet, IPv4 and IPv6'],
        ['네트워크 기능', 'DHCP', 'DHCP server, DHCP relay, Option 82, 60, 160 and 43'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },
    {
      id: 'gwn7813p', model: 'GWN7813P', cat: 'sw', sub: 'l3', tag: 'L3 스위치 24포트 PoE', page: 9,
      name: 'Layer 3 네트워크 스위치 (24포트 · PoE)',
      img: 'assets/gwn7813.webp',
      desc:
        'GWN7813P는 중·대형 기업 환경을 위한 24포트 Layer 3 관리형 PoE 스위치로, IP 전화기, IP 카메라, Wi-Fi 엑세스포인트 등 PoE 장치에 전원을 공급할 수 있습니다. VLAN, QoS, IGMP/MLD 스누핑 등 다양한 네트워크·보안 기능과 중앙 관리를 지원합니다.',
      chips: ['24× 1G GbE + 4× 10G SFP+', '24 PoE 포트 · 370W', 'PoE++ 60W (1–8포트)', '128Gbps · 95.232Mpps'],
      kws: ['l3', '24포트', 'poe', 'poe++', '370w', 'sfp+', '128gbps', '95.232mpps', '스위치'],
      specs: [
        ['네트워크 인터페이스', '인터페이스', '24× 1G GbE / 4× 10G SFP+'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', '3개 제공'],
        ['PoE 포트', 'PoE 포트수', '24'],
        ['PoE 포트', 'PoE 포트별 최대 출력전력', '60W (1–8포트, PoE++) · 30W (9–24포트)'],
        ['PoE 포트', 'PoE 최대 총출력전력', '370W'],
        ['PoE 포트', 'PoE 표준', 'IEEE 802.3af/at/bt'],
        ['네트워크 성능', '스위치 용량', '128Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '95.232Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '4μs 미만 / 16K MAC addresses / 32 link aggregation'],
        ['네트워크 기능', 'VLAN', '4K VLANs'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping / MLD Snooping / MVR (pending)'],
        ['네트워크 기능', 'QoS / ACL', QOS_L2_STD + ' / 2K ACL for Ethernet, IPv4 and IPv6'],
        ['네트워크 기능', 'DHCP', 'DHCP server, DHCP relay, Option 82, 60, 160 and 43'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },

    /* --------------------------- L2 고성능 / 컴팩트 --------------------------- */
    {
      id: 'gwn7806ph-pro', model: 'GWN7806PH Pro', cat: 'sw', sub: 'l2', tag: 'L2 고성능 PoE', page: 10,
      procurement: '26163873',
      name: 'Layer 2 네트워크 스위치 (48포트 PoE)',
      img: 'assets/gwn7806ph-pro.webp',
      desc:
        'GWN7806PH Pro는 고성능 네트워크 환경을 위한 Layer 2 관리형 PoE 스위치로, 10G SFP+ 업링크 포트를 통해 최대 10Gbps 네트워크 연결을 제공하며 VLAN, QoS, IGMP/MLD Snooping 등 다양한 네트워크 기능과 보안 기능을 지원합니다. PoE 기능으로 IP 전화기, IP 카메라, Wi-Fi 엑세스포인트 등 다양한 PoE 장치에 전원을 공급할 수 있으며, Web UI, CLI, GWN.Cloud, GWN Manager를 통한 통합 네트워크 관리가 가능합니다.',
      chips: ['48× 1G GbE + 6× 10G SFP+', '48 PoE 포트 · 740W', '스위치 용량 216Gbps', '160.704Mpps · 32K MAC'],
      kws: ['l2', '48포트', 'poe', 'pro', '740w', 'sfp+', '10g', '216gbps', '160.704mpps', '스위치'],
      note: '카탈로그 10쪽 패킷 처리 성능이 "160.704Mpp"로 인쇄되어 있어 3쪽 표기("160.704Mpps")에 맞춰 정리했습니다.',
      specs: [
        ['네트워크 인터페이스', '인터페이스', '48× 1G GbE / 6× 10G SFP+'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', '4개 제공'],
        ['PoE 포트', 'PoE 포트수', '48'],
        ['PoE 포트', 'PoE 포트별 최대 출력전력', '60W'],
        ['PoE 포트', 'PoE 최대 총출력전력', '740W'],
        ['네트워크 성능', '스위치 용량', '216Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '160.704Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '4μs 미만 / 32K MAC addresses'],
        ['네트워크 기능', 'VLAN', '4K VLANs'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping / MLD Snooping'],
        ['네트워크 기능', 'QoS / ACL', QOS_PRO + '256 ACL for Ethernet, IPv4 and IPv6 with 1.5K ACE'],
        ['네트워크 기능', 'DHCP', 'DHCP client, DHCP server, DHCP relay and DHCP snooping'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },
    {
      id: 'gwn7803ph-pro', model: 'GWN7803PH Pro', cat: 'sw', sub: 'l2', tag: 'L2 고성능 PoE', page: 10,
      procurement: '26163872',
      name: 'Layer 2 네트워크 스위치 (24포트 PoE)',
      img: 'assets/gwn7803ph-pro.webp',
      desc:
        'GWN7803PH Pro는 고성능 네트워크 환경을 위한 Layer 2 관리형 PoE 스위치로, 10G SFP+ 업링크 포트를 통해 최대 10Gbps 네트워크 연결을 제공하며 VLAN, QoS, IGMP/MLD Snooping 등 다양한 네트워크 기능과 보안 기능을 지원합니다. PoE 기능으로 IP 전화기, IP 카메라, Wi-Fi 엑세스포인트 등 다양한 PoE 장치에 전원을 공급할 수 있으며, Web UI, CLI, GWN.Cloud, GWN Manager를 통한 통합 네트워크 관리가 가능합니다.',
      chips: ['24× 1G GbE + 2× 10G SFP+', '24 PoE 포트 · 400W', '스위치 용량 88Gbps', '65.472Mpps · 16K MAC'],
      kws: ['l2', '24포트', 'poe', 'pro', '400w', 'sfp+', '10g', '88gbps', '65.472mpps', '스위치'],
      specs: [
        ['네트워크 인터페이스', '인터페이스', '24× 1G GbE / 2× 10G SFP+'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', '3개 제공'],
        ['PoE 포트', 'PoE 포트수', '24'],
        ['PoE 포트', 'PoE 포트별 최대 출력전력', '60W'],
        ['PoE 포트', 'PoE 최대 총출력전력', '400W'],
        ['네트워크 성능', '스위치 용량', '88Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '65.472Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '4μs 미만 / 16K MAC addresses'],
        ['네트워크 기능', 'VLAN', '4K VLANs'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping / MLD Snooping'],
        ['네트워크 기능', 'QoS / ACL', QOS_PRO + '128 ACL for Ethernet, IPv4 and IPv6 with 4K ACE'],
        ['네트워크 기능', 'DHCP', 'DHCP client, DHCP server, DHCP relay and DHCP snooping'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },
    {
      id: 'gwn7803', model: 'GWN7803', cat: 'sw', sub: 'l2', tag: 'L2 스위치 24포트', page: 10,
      procurement: '25187548', procurementNote: '카탈로그에 GWN7803(P) 공통 표기 · grandstream.co.kr 라인업에는 미표시',
      name: 'Layer 2 네트워크 스위치 (4× SFP 업링크 · Non-PoE)',
      img: 'assets/gwn7803.webp',
      desc:
        'GWN7803(P)는 SMB 환경을 위한 24포트 Layer 2 관리형 네트워크 스위치로, 안정적이고 확장 가능한 네트워크 구축을 지원합니다. 4개의 SFP 업링크 포트를 통해 고속 네트워크 연결이 가능하며, VLAN, QoS, IGMP Snooping 등 다양한 네트워크 기능을 제공합니다. Web UI, GWN.Cloud, GWN Manager를 통한 통합 관리가 가능합니다.',
      chips: ['24× 1G GbE + 4× 1G SFP', 'Non-PoE · 56Gbps', '41.66Mpps · 8K MAC', '8 link aggregation'],
      kws: ['l2', '24포트', 'sfp', 'non poe', '56gbps', '41.66mpps', 'smb', '스위치'],
      note: '카탈로그 10쪽 패킷 처리 성능이 "41.66Mbps"로 인쇄되어 있으나 3쪽 라인업 표는 "41.66Mpps"로 표기되어 있습니다.',
      specs: [
        ['네트워크 인터페이스', '인터페이스', '24× 1G GbE / 4× 1G SFP'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', '1개'],
        ['PoE 포트', 'PoE 포트수', '— (Non PoE)'],
        ['네트워크 성능', '스위치 용량', '56Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '41.66Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '8 link aggregation / 8K MAC addresses'],
        ['네트워크 기능', 'VLAN', '4K VLANs'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping / MLD Snooping / MVR (pending)'],
        ['네트워크 기능', 'QoS / ACL', QOS_VOICE_PENDING],
        ['네트워크 기능', 'DHCP', 'DHCP server, DHCP relay, Option 82, 60, 160 and 43'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },
    {
      id: 'gwn7803p', model: 'GWN7803P', cat: 'sw', sub: 'l2', tag: 'L2 스위치 24포트 PoE', page: 10,
      procurement: '25187548', procurementNote: '카탈로그에 GWN7803(P) 공통 표기 · grandstream.co.kr 라인업에는 미표시',
      name: 'Layer 2 네트워크 스위치 (4× SFP 업링크 · PoE)',
      img: 'assets/gwn7803.webp',
      desc:
        'GWN7803P는 SMB 환경을 위한 24포트 Layer 2 관리형 PoE 스위치로, 4개의 SFP 업링크 포트를 통해 고속 네트워크 연결이 가능하며 PoE 모델은 IP 전화기, IP 카메라, Wi-Fi 엑세스포인트 등 다양한 PoE 장치에 전원을 공급할 수 있습니다. VLAN, QoS, IGMP Snooping 등 다양한 네트워크 기능과 Web UI, GWN.Cloud, GWN Manager를 통한 통합 관리를 지원합니다.',
      chips: ['24× 1G GbE + 4× 1G SFP', '24 PoE 포트 · 360W', '30W/포트 · IEEE 802.3af/at', '스위치 용량 56Gbps'],
      kws: ['l2', '24포트', 'poe', 'sfp', '360w', '56gbps', '41.66mpps', 'smb', '스위치'],
      note: '카탈로그 10쪽 패킷 처리 성능이 "41.66Mbps"로 인쇄되어 있으나 3쪽 라인업 표는 "41.66Mpps"로 표기되어 있습니다.',
      specs: [
        ['네트워크 인터페이스', '인터페이스', '24× 1G GbE / 4× 1G SFP'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', '2개'],
        ['PoE 포트', 'PoE 포트수', '24'],
        ['PoE 포트', 'PoE 포트별 최대 출력전력', '30W'],
        ['PoE 포트', 'PoE 최대 총출력전력', '360W'],
        ['PoE 포트', 'PoE 표준', 'IEEE 802.3af/at'],
        ['네트워크 성능', '스위치 용량', '56Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '41.66Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '8 link aggregation / 8K MAC addresses'],
        ['네트워크 기능', 'VLAN', '4K VLANs'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping / MLD Snooping / MVR (pending)'],
        ['네트워크 기능', 'QoS / ACL', QOS_VOICE_PENDING],
        ['네트워크 기능', 'DHCP', 'DHCP server, DHCP relay, Option 82, 60, 160 and 43'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },
    {
      id: 'gwn7721', model: 'GWN7721', cat: 'sw', sub: 'l2', tag: 'L2 컴팩트 스위치', page: 11,
      procurement: '25612625',
      name: 'Layer 2 네트워크 스위치 (8포트 · Non PoE)',
      img: 'assets/gwn7721.webp',
      desc:
        'GWN7721과 GWN7721P는 중소 규모 기업 환경을 위한 10포트 Layer 2 Lite 관리형 스위치로, 8개의 2.5GbE 포트와 2개의 10G SFP+ 업링크 포트를 통해 고속 네트워크 연결과 확장성을 제공합니다. VLAN, QoS, IGMP Snooping 등 다양한 네트워크 기능을 지원하며, Web UI 및 클라우드 기반 관리(GWN.Cloud)를 통해 손쉬운 네트워크 관리와 운영이 가능합니다.',
      chips: ['8× 2.5G GbE + 2× 10G SFP+', '팬리스 (Passive Cooling)', '80Gbps · 59.52Mpps', '최대 32 VLAN'],
      kws: ['l2', '8포트', '2.5g', '10g', 'sfp+', '팬리스', 'fanless', '80gbps', '59.52mpps', '스위치'],
      note: '카탈로그 11쪽 GWN7721의 조달청 물품식별번호가 25612625로, 7쪽 GWN7664ELR과 동일하게 기재되어 있습니다. grandstream.co.kr 공식 라인업에서도 GWN7721·GWN7664ELR 모두 25612625로 표시되어(2026-12-23 확인) 원문 그대로 표기하되, 발주 전 조달청 나라장터에서 확인이 필요합니다.',
      specs: [
        ['네트워크 인터페이스', '인터페이스', '8× 2.5G GbE / 2× 10G SFP+ (1Gbps / 2.5Gbps / 10Gbps)'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', 'Passive Cooling (Fanless)'],
        ['PoE 포트', 'PoE 포트수', '— (Non PoE)'],
        ['네트워크 성능', '스위치 용량', '80Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '59.52Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '4μs 미만 / 16K MAC address capacity'],
        ['네트워크 기능', 'VLAN', 'Supports up to 32 VLANs (out of 4K VLAN IDs)'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping'],
        ['네트워크 기능', 'QoS / ACL', 'Auto prioritization of the incoming port of the packet / Priority Mapping / Queue scheduling (SP, WFQ) / Supports port priority, 802.1P priority and DSCP priority / Bandwidth control / Rate limit'],
        ['네트워크 기능', 'DHCP', 'DHCP client'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },
    {
      id: 'gwn7721p', model: 'GWN7721P', cat: 'sw', sub: 'l2', tag: 'L2 컴팩트 스위치 PoE', page: 11,
      procurement: '26163865',
      name: 'Layer 2 네트워크 스위치 (8포트 · PoE)',
      img: 'assets/gwn7721.webp',
      desc:
        'GWN7721P는 중소 규모 기업 환경을 위한 10포트 Layer 2 Lite 관리형 PoE 스위치로, 8개의 2.5GbE 포트와 2개의 10G SFP+ 업링크 포트를 제공합니다. PoE 지원 모델로 IP 전화기, IP 카메라, Wi-Fi 엑세스포인트 등 다양한 PoE 장치에 전원을 공급할 수 있으며, Web UI 및 GWN.Cloud를 통해 손쉬운 네트워크 관리가 가능합니다.',
      chips: ['8× 2.5G GbE + 2× 10G SFP+', '8 PoE 포트 · 130W', '팬리스 (Passive Cooling)', '80Gbps · 59.52Mpps'],
      kws: ['l2', '8포트', '2.5g', '10g', 'sfp+', 'poe', '130w', '팬리스', 'fanless', '스위치'],
      specs: [
        ['네트워크 인터페이스', '인터페이스', '8× 2.5G GbE / 2× 10G SFP+ (1Gbps / 2.5Gbps / 10Gbps)'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', 'Passive Cooling (Fanless)'],
        ['PoE 포트', 'PoE 포트수', '8'],
        ['PoE 포트', 'PoE 포트별 최대 출력전력', '30W'],
        ['PoE 포트', 'PoE 최대 총출력전력', '130W'],
        ['네트워크 성능', '스위치 용량', '80Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '59.52Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '4μs 미만 / 16K MAC address capacity'],
        ['네트워크 기능', 'VLAN', 'Supports up to 32 VLANs (out of 4K VLAN IDs)'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping'],
        ['네트워크 기능', 'QoS / ACL', 'Auto prioritization of the incoming port of the packet / Priority Mapping / Queue scheduling (SP, WFQ) / Supports port priority, 802.1P priority and DSCP priority / Bandwidth control / Rate limit'],
        ['네트워크 기능', 'DHCP', 'DHCP client'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },
    {
      id: 'gwn7801p', model: 'GWN7801P', cat: 'sw', sub: 'l2', tag: 'L2 컴팩트 스위치 PoE', page: 11,
      procurement: '25187547',
      name: 'Layer 2 네트워크 스위치 (2× SFP 업링크 · PoE)',
      img: 'assets/gwn7801p.webp',
      desc:
        'GWN7801P는 SMB 환경을 위한 8포트 Layer 2 관리형 PoE 네트워크 스위치로, 안정적이고 확장 가능한 네트워크 구축을 지원합니다. 2개의 SFP 업링크 포트를 통해 유연한 네트워크 확장이 가능하며, PoE 기능을 통해 IP 전화기, IP 카메라, Wi-Fi 엑세스포인트 등 다양한 PoE 장치에 전원을 공급할 수 있습니다. VLAN, QoS, IGMP Snooping 등 다양한 네트워크 기능을 지원하며 Web UI, GWN.Cloud, GWN Manager를 통한 통합 관리가 가능합니다.',
      chips: ['8× 1G GbE + 2× 1G SFP', '8 PoE 포트 · 120W', '30W/포트 · IEEE 802.3af/at', '20Gbps · 14.88Mpps'],
      kws: ['l2', '8포트', 'poe', 'sfp', '120w', '20gbps', '14.88mpps', 'smb', '스위치'],
      note: '카탈로그 11쪽 패킷 처리 성능이 "14.88Mbps"로 인쇄되어 있으나 3쪽 라인업 표는 "14.88Mpps"로 표기되어 있습니다.',
      specs: [
        ['네트워크 인터페이스', '인터페이스', '8× 1G GbE / 2× 1G SFP'],
        ['네트워크 인터페이스', '냉각 방식 (Fan)', '—'],
        ['PoE 포트', 'PoE 포트수', '8'],
        ['PoE 포트', 'PoE 포트별 최대 출력전력', '30W'],
        ['PoE 포트', 'PoE 최대 총출력전력', '120W'],
        ['PoE 포트', 'PoE 표준', 'IEEE 802.3af/at'],
        ['네트워크 성능', '스위치 용량', '20Gbps'],
        ['네트워크 성능', '패킷 처리 성능', '14.88Mpps'],
        ['네트워크 성능', '네트워크 지연시간', '8 link aggregation / 8K MAC addresses'],
        ['네트워크 기능', 'VLAN', '4K VLANs'],
        ['네트워크 기능', '멀티캐스트', 'IGMP Snooping / MLD Snooping / MVR (pending)'],
        ['네트워크 기능', 'QoS / ACL', QOS_VOICE_PENDING],
        ['네트워크 기능', 'DHCP', 'DHCP server, DHCP relay, Option 82, 60, 160 and 43'],
        ['네트워크 기능', 'IPv6 지원', 'IPv6 및 IPv4 네트워크에서의 배포 지원'],
        ['관리 기능', '관리', 'AAA 인증 (RADIUS, TACACS+ 포함)']
      ]
    },

    /* ------------------------------ FXS 게이트웨이 ------------------------------ */
    {
      id: 'ht812v2', model: 'HT812 v2', cat: 'voice', sub: 'gateway', tag: 'FXS 게이트웨이', page: 12,
      name: 'FXS 아날로그 게이트웨이 (2포트)',
      img: 'assets/ht812v2-front.webp', img2: 'assets/ht812v2-rear.webp',
      desc:
        '그랜드스트림 HT812 v2은 기존 아날로그 전화기를 VoIP 네트워크에 연결할 수 있도록 설계된 2포트 아날로그-VoIP ATA 게이트웨이입니다. 2개의 FXS 포트와 통합 기가비트 NAT 라우터를 통해 안정적인 네트워크 연결과 뛰어난 음성 품질을 제공하며, TLS/SRTP 기반 보안, 자동 프로비저닝, T.38 Fax-over-IP 등을 지원합니다. 소규모 사무실 및 기업 환경에서 기존 아날로그 전화 시스템을 VoIP 환경으로 손쉽게 전환할 수 있는 솔루션입니다.',
      chips: ['RJ11 FXS 2포트', '기가비트 NAT 라우터 (RJ45 2포트)', 'T.38 Fax-over-IP · TLS/SRTP', 'G.711 / G.722 / G.729A/B / Opus'],
      kws: ['fxs', 'ata', '아날로그', '게이트웨이', 'voip', '2포트', '팩스', 't.38', 'nat'],
      note: 'grandstream.co.kr 공식 라인업에는 HT812(모델명에 v2 미표기)로 등록되어 있으며, 본 페이지는 카탈로그 12쪽 기준 HT812 v2 스펙으로 정리했습니다.',
      specs: [
        ['인터페이스', '전화 인터페이스', 'RJ11 FXS 2포트 (FXS 게이트웨이와의 피어링을 통해 확장 가능)'],
        ['인터페이스', '네트워크 인터페이스', '10/100/1000Mbps RJ45 2포트'],
        ['인터페이스', 'NAT 라우터', '지원 (기가비트 라우팅 성능)'],
        ['음성', '전화 기능', 'Caller ID display or block, call waiting, flash, blind or attended transfer, forward, hold, do not disturb, 3-way conference'],
        ['음성', '음성 코덱', 'G.711 with Annex I (PLC) and Annex II (VAD/CNG), G.722, G.723.1, G.729A/B, G.726, iLBC, OPUS, dynamic jitter buffer, advanced line echo cancellation'],
        ['음성', '팩스 지원', 'T.38 compliant Group 3 Fax Relay up to 14.4kbps and auto-switch to G.711 for Fax Pass-through'],
        ['보안 및 관리', '보안 · 관리', 'TLS/SIPS/HTTPS · SDP (RFC 2327) · Refer (RFC 3515) · Offer/Answer (RFC 3265) · SIP V2.0 (RFC 3261, 3262, 3264) · ETC (3GPP TS 24.629, RFC 3515, RFC 3891, RFC 3892) · SIP Session Timer (RFC 4028)']
      ]
    },
    {
      id: 'ht818v2', model: 'HT818 v2', cat: 'voice', sub: 'gateway', tag: 'FXS 게이트웨이', page: 12,
      name: 'FXS 아날로그 게이트웨이 (8포트)',
      img: 'assets/ht818v2-front.webp', img2: 'assets/ht818v2-rear.webp',
      desc:
        '그랜드스트림 HT818 v2은 대규모 아날로그 전화 환경을 VoIP 네트워크로 전환하기 위한 8포트 아날로그-VoIP 게이트웨이입니다. 8개의 FXS 포트와 기가비트 NAT 라우터를 통해 다수의 아날로그 전화기를 IP 기반 통신 환경에 연결할 수 있으며, HD 음성 품질, TLS/SRTP 보안, 자동 프로비저닝, T.38 Fax-over-IP 등을 지원합니다. 기업 및 다회선 전화 환경에서 안정적인 VoIP 전환을 지원하는 고성능 게이트웨이입니다.',
      chips: ['RJ11 FXS 8포트', '기가비트 NAT 라우터 (RJ45 2포트)', 'HD 음성 품질 · TLS/SRTP', 'T.38 Fax-over-IP'],
      kws: ['fxs', 'ata', '아날로그', '게이트웨이', 'voip', '8포트', '팩스', 't.38', 'nat'],
      note: 'grandstream.co.kr 공식 라인업에는 HT818(모델명에 v2 미표기)로 등록되어 있으며, 본 페이지는 카탈로그 12쪽 기준 HT818 v2 스펙으로 정리했습니다.',
      specs: [
        ['인터페이스', 'FXS 포트', 'RJ11 FXS 8포트 (FXS 게이트웨이와의 피어링을 통해 확장 가능)'],
        ['인터페이스', '네트워크 포트', '10/100/1000Mbps RJ45 2포트'],
        ['인터페이스', 'NAT 라우터', '지원 (기가비트 라우팅 성능)'],
        ['음성', '전화 기능', 'Caller ID display or block, call waiting, flash, blind or attended transfer, forward, hold, do not disturb, 3-way conference'],
        ['음성', '음성 코덱', 'G.711 with Annex I (PLC) and Annex II (VAD/CNG), G.722, G.723.1, G.729A/B, G.726, iLBC, OPUS, dynamic jitter buffer, advanced line echo cancellation'],
        ['음성', '팩스 지원', 'T.38 compliant Group 3 Fax Relay up to 14.4kbps and auto-switch to G.711 for Fax Pass-through'],
        ['보안 및 관리', '보안 · 관리', 'TLS/SIPS/HTTPS · SDP (RFC 2327) · Refer (RFC 3515) · Offer/Answer (RFC 3265) · SIP V2.0 (RFC 3261, 3262, 3264) · ETC (3GPP TS 24.629, RFC 3515, RFC 3891, RFC 3892) · SIP Session Timer (RFC 4028)']
      ]
    },

    /* -------------------------------- IP 전화기 -------------------------------- */
    {
      id: 'wp826', model: 'WP826', cat: 'voice', sub: 'phone', tag: '무선 IP 전화기', page: 13,
      name: '무선 IP전화기 (Wi-Fi IP Phone)',
      img: 'assets/wp826.webp',
      desc:
        'WP826은 사무실, 물류, 의료, 보안 등 다양한 산업 환경에 적합한 무선 Wi-Fi IP 전화기입니다. 듀얼밴드 Wi-Fi 6, 로밍 지원, Opus HD 음성 코덱, 4자 음성회의 기능을 제공하여 안정적인 무선 통화 환경을 지원합니다. 3000mAh 배터리를 통해 최대 12시간 연속 통화와 240시간 대기 시간을 제공하여 이동이 많은 업무 환경에서 효율적인 커뮤니케이션을 지원합니다.',
      chips: ['Wi-Fi 6 듀얼밴드 · 로밍', '2.4" 컬러 LCD (240×320)', '3 SIP 계정 · 3 라인', '최대 12시간 통화 / 240시간 대기'],
      kws: ['무선', 'wifi', 'wi-fi 6', 'wp826', 'ip 전화기', 'ip phone', '배터리', 'ptt', 'roaming', '로밍'],
      specs: [
        ['프로토콜', '프로토콜 / 표준', 'DHCP, SSH, NTP, LDAP, SRTP, RTP/RTCP, HTTP/HTTPS, TCP, UDP, TLS, ICMP, IPv4, IPv6, 802.1x'],
        ['프로토콜', 'Wi-Fi 지원 및 암호화', 'Wi-Fi 6 802.11 a/b/g/n/ac/ax (2.4GHz & 5GHz) · WEP, WPA, WPA2, WPA3 (personal) · Bluetooth 내장 (무선 헤드셋 연결 가능)'],
        ['통화', 'SIP 계정 / 라인', '3 SIP account, 3 lines'],
        ['하드웨어', '디스플레이', '2.4 inch (240×320) color LCD · 1× Dual color MWI'],
        ['통화', '음성 코덱 및 기능', 'G.729A/B, G.711μ/a-law, G.726, G.722(wide-band), G.723, DTMF (in audio, RFC2833, SIP INFO)'],
        ['하드웨어', '배터리', '3000mAh 배터리 / 최대 12시간 통화 / 240시간 대기'],
        ['하드웨어', 'PTT (Push-to-Talk)', 'Customizable function button for alarm and paging'],
        ['관리', '관리 기능', 'GDMS (Grandstream Device Management System) 지원']
      ]
    },
    {
      id: 'grp2601p', model: 'GRP2601P', cat: 'voice', sub: 'phone', tag: '유선 IP 전화기', page: 13,
      name: '유선 IP전화기 (Desk IP Phone)',
      img: 'assets/grp2601p.webp',
      desc:
        'GRP2601P·GRP2604P는 기업 및 서비스 환경에서 대량 배포를 위해 설계된 Carrier-Grade IP 전화기로, 안정적인 음성 통신과 간편한 관리 기능을 제공합니다. HD 음성, 노이즈 차단 기술, 다자간 음성 회의 기능을 지원하며 PoE 기반 네트워크 연결을 통해 설치가 간편합니다. GDMS 클라우드 관리 플랫폼을 통해 장치 설정, 모니터링 및 대규모 배포 관리가 가능합니다.',
      chips: ['2 SIP 계정 · 2 라인', '2.4" LCD (132×48)', '10/100 Mbps 이더넷 · PoE', '5자 오디오 컨퍼런스'],
      kws: ['유선', 'desk', 'ip 전화기', 'ip phone', 'poe', 'grp', '컨퍼런스', 'gdms'],
      specs: [
        ['프로토콜', '프로토콜 / 표준', 'SIP (RFC3261), TCP / UDP / RTP / RTCP, TLS / SRTP (Secure Voice Communication), DHCP, NTP, 802.1X'],
        ['통화', 'SIP 계정 / 라인', '2 SIP account, 2 lines'],
        ['하드웨어', '디스플레이', '2.4 inch (132×48) LCD Display'],
        ['하드웨어', 'Network Interfaces', 'Dual switched auto-negotiation 10/100 Mbps Ethernet ports, integrated PoE'],
        ['하드웨어', '전원', 'PoE: IEEE 802.3af Class 1, 3.84W / IEEE 802.3az (EEE)'],
        ['통화', '음성 코덱 및 기능', 'G.729A/B, G.711μ/a-law, G.726, G.722(wide-band), G.723, DTMF (in audio, RFC2833, SIP INFO)'],
        ['통화', '컨퍼런스', '5-Way Audio Conference'],
        ['관리', '관리 기능', 'GDMS (Grandstream Device Management System) 지원']
      ]
    },
    {
      id: 'grp2604p', model: 'GRP2604P', cat: 'voice', sub: 'phone', tag: '유선 IP 전화기', page: 13,
      name: '유선 IP전화기 (Desk IP Phone)',
      img: 'assets/grp2604p.webp',
      desc:
        'GRP2604P는 기업 및 서비스 환경에서 대량 배포를 위해 설계된 Carrier-Grade IP 전화기로, 안정적인 음성 통신과 간편한 관리 기능을 제공합니다. HD 음성, 노이즈 차단 기술, 다자간 음성 회의 기능을 지원하며, 기가비트 이더넷과 PoE 기반 네트워크 연결을 통해 설치가 간편합니다. GDMS 클라우드 관리 플랫폼을 통해 장치 설정, 모니터링 및 대규모 배포 관리가 가능합니다.',
      chips: ['6 SIP 계정 · 3 라인', '2.7" 백라이트 그래픽 LCD', '기가비트 이더넷 · PoE', '5자 오디오 컨퍼런스'],
      kws: ['유선', 'desk', 'ip 전화기', 'ip phone', 'poe', 'grp', '기가비트', '컨퍼런스', 'gdms'],
      specs: [
        ['프로토콜', '프로토콜 / 표준', 'SIP (RFC3261), RTP/RTCP, TCP/IP/UDP, HTTP/HTTPS, DHCP, DNS, NTP, SNMP, 802.1X, TLS/SRTP, IPv6'],
        ['통화', 'SIP 계정 / 라인', '6 SIP account, 3 lines'],
        ['하드웨어', '디스플레이', '2.7 inch (132×64) backlit graphical LCD Display'],
        ['하드웨어', 'Network Interfaces', 'Dual switched autosensing 10/100/1000 Mbps Gigabit Ethernet ports with integrated PoE'],
        ['하드웨어', '전원', 'PoE: IEEE 802.3af Class 2, 3.84W–6.49W · IEEE 802.3az (EEE)'],
        ['통화', '음성 코덱 및 기능', 'G.729A/B, G.711μ/a-law, G.726, G.722(wide-band), G.723, DTMF (in audio, RFC2833, SIP INFO)'],
        ['통화', '컨퍼런스', '5-Way Audio Conference'],
        ['관리', '관리 기능', 'GDMS (Grandstream Device Management System) 지원']
      ]
    },
    {
      id: 'ucm6304', model: 'UCM6304', cat: 'voice', sub: 'pbx', tag: 'IP-PBX', page: '공식', source: 'official',
      name: 'IP-PBX 통합 커뮤니케이션 어플라이언스',
      img: 'assets/ucm6304.webp', img2: 'assets/ucm6304-rear.webp',
      desc:
        'UCM6304는 최대 3,000명의 사용자와 최대 450개의 동시 통화를 지원하는 Grandstream IP-PBX 어플라이언스입니다. Grandstream SIP 단말기 제로 설정(Zero Configuration) 프로비저닝, 내장 회의·미팅 플랫폼과 Wave 앱, CRM·PMS 연동용 API를 제공하며 Asterisk 16 오픈소스 기반으로 동작합니다.',
      chips: ['최대 3,000 사용자 · 450 동시 통화', '3× 기가비트 RJ45 (PoE+)', '내장 회의 · Wave 앱', 'Asterisk 16 기반 · GDMS'],
      kws: ['ip-pbx', 'pbx', 'ucm', 'ucm6304', '통합', '커뮤니케이션', '회의', 'wave', '3000', '450', 'asterisk', 'gdms'],
      note:
        '2026 그랜드스트림 카탈로그(2~15쪽)에는 수록되지 않은 모델로, grandstream.co.kr 공식 제품 라인업(IP-PBX)에서 확인했습니다(2026-12-23). 스펙은 공식 사이트에 표기된 항목만 정리했습니다.',
      specs: [
        ['용량', '사용자 · 동시 통화', '최대 3,000명 사용자 · 최대 450개 동시 통화'],
        ['통화 · 협업', '프로비저닝', 'Grandstream SIP 단말기 제로 설정(Zero Configuration) 프로비저닝 지원'],
        ['통화 · 협업', '회의 · 미팅', '내장 회의 및 미팅 플랫폼 (데스크톱 · Wave 앱 · SIP 단말기 지원)'],
        ['통화 · 협업', 'Wave 앱', 'Android · iOS · Chrome · Firefox용 Wave 앱으로 모든 UCM6300 사용자 및 솔루션과 통신'],
        ['통화 · 협업', '연동', 'CRM · PMS 플랫폼 포함 서드파티 연동용 API 제공'],
        ['통화 · 협업', '음성 · 비디오 코덱', 'Full-Band Opus · H.265 / H.264 / H.263 / H.263+ / VP8 (최대 50% 패킷 손실에서도 안정적인 통신)'],
        ['하드웨어', '네트워크 인터페이스', 'PoE+ 지원 통합 3× 기가비트 오토센싱 RJ45 · NAT 라우터 지원'],
        ['보안', '보안', '보안 부팅 · 고유 인증서 · 랜덤 기본 비밀번호 · 자동 NAT 방화벽 통과 서비스'],
        ['관리', '관리', '클라우드 기반 설정 · 관리 · 모니터링용 GDMS 지원 · Asterisk 16 오픈소스 기반']
      ]
    },

    /* ------------------------------ 통합 컨트롤러 ------------------------------ */
    {
      id: 'gwn-manager', model: 'GWN Manager', cat: 'ctrl', sub: 'manager', tag: '온프레미스 컨트롤러', page: 14,
      procurement: '25130187',
      name: 'GWN MANAGER 컨트롤러 (S/W) · 온프레미스',
      img: 'assets/gwn-manager.webp',
      desc:
        '내부망에서 직접 운영하는 온프레미스 GWN 소프트웨어 컨트롤러입니다. 컨트롤러로 전송되는 사용자 트래픽 없이 로컬 데이터 전달이 가능하며, X.509 기반 엔드 투 엔드 뱅크 등급 TLS 암호화 인증서 인증과 사용자·권한 관리, 다중 요소 인증을 지원합니다. 최대 3,000대 장치·30,000대 클라이언트까지 운영할 수 있습니다.',
      chips: ['온프레미스 S/W 컨트롤러', '최대 3,000대 장치 · 30,000 클라이언트', 'X.509 TLS · 사용자/권한 관리', 'CentOS RPM · OVA 배포'],
      kws: ['컨트롤러', 'manager', '온프레미스', 'on-premise', '소프트웨어', '3,000', '3000', 'tls', 'ova', 'cent os'],
      specs: [
        ['하드웨어 요구사항', '최대 200대 장치 · 2,000대 클라이언트', 'CPU: Intel Core i3-3240 이상 · RAM: 4GB 이상 · 스토리지: 250GB (SSD 선호, 보유 데이터 크기에 따라 다름)'],
        ['하드웨어 요구사항', '최대 3,000대 장치 · 30,000대 클라이언트', 'CPU: Intel Xeon Silver 4210 · RAM: 16GB 이상 · 스토리지: 250GB (SSD 선호, 보유 데이터 크기에 따라 다름)'],
        ['배포 유형', '배포 유형', 'CentOS에 rpm 소프트웨어 패키지 설치 · 가상 소프트웨어 또는 시스템별 OVA 형식 파일 실행'],
        ['중앙 집중식 관리', '보안 · 인증', '로컬 데이터 전달, 컨트롤러로 전송되는 사용자 트래픽 없음 · X.509를 사용한 엔드 투 엔드 뱅크 등급 TLS 암호화 인증서 기반 인증 · 사용자 및 권한 관리, 다중 요소 인증 지원'],
        ['기능', '기능', 'iOS 및 Android용 모바일 앱 · 네트워크 기반 관리 및 유니파이드 디바이스 구성 · 네트워크/장치/클라이언트/게스트 모니터링 · 디바이스의 시각적 정보를 표시하는 네트워크 토폴로지 · Layer 2 및 Layer 3 기반 AP 탐색'],
        ['지원 장치', '지원 장치', 'GWN 시리즈 엑세스포인트: GWN7660(LR) 외 10종 · GWN 라우터: GWN7052, GWN7062']
      ]
    },
    {
      id: 'gwn-cloud', model: 'GWN.Cloud', cat: 'ctrl', sub: 'cloud', tag: '클라우드 컨트롤러', page: 15,
      name: 'GWN 시리즈 클라우드 컨트롤러',
      img: 'assets/gwn-cloud-laptop.webp',
      desc:
        'GWN.Cloud는 그랜드스트림 액세스포인트 등 네트워크 장비를 위한 클라우드 관리 플랫폼입니다. 간소화된 모니터링 및 유지보수 솔루션으로 여러 위치의 네트워크를 관리하는 것이 쉬워지며, 보안 네트워크를 몇 초 안에 배포한 다음 동일한 인터페이스에서 관리할 수 있습니다. 웹 브라우저 또는 모바일 앱에서 실시간 모니터링, 알림, 통계 및 보고서를 제공합니다.',
      chips: ['클라우드 관리 (gwn.cloud/register)', '무제한 AP 관리', '실시간 모니터링 · 알림 · 통계', 'X.509 TLS · 다중 요소 인증'],
      kws: ['컨트롤러', 'cloud', '클라우드', 'gwn.cloud', '무제한', '모니터링', '토폴로지', '앱'],
      specs: [
        ['등록', '등록 방법', '① www.gwn.cloud/register 에서 가입 · ② 모바일 앱 또는 웹 UI를 사용하여 Wi-Fi AP 추가'],
        ['기능', '모니터링 · 보고서', '웹 브라우저 또는 모바일 앱에서 실시간 모니터링, 알림, 통계 및 보고서 확인'],
        ['엔터프라이즈급 지원', '보안 · 인증', '로컬 데이터 전달, 컨트롤러로 전송되는 사용자 트래픽 없음 · X.509를 사용한 엔드 투 엔드 뱅크 등급 TLS 암호화 인증서 기반 인증 · 사용자 및 권한 관리, 다중 요소 인증 지원'],
        ['다양한 부가 기능', '기능', 'iOS 및 Android용 모바일 앱 · 네트워크 기반 관리 및 유니파이드 디바이스 구성 · 네트워크/장치/클라이언트/게스트 모니터링 · 네트워크 토폴로지 · Layer 2 및 Layer 3 기반 AP 탐색']
      ]
    }
  ];

  const cats = [
    { key: 'all', label: '전체' },
    { key: 'ap', label: '액세스 포인트' },
    { key: 'sw', label: '네트워크 스위치' },
    { key: 'voice', label: '보이스' },
    { key: 'ctrl', label: '매니저·클라우드' }
  ];

  /* 공식 사이트(grandstream.co.kr) 필터 체계에 맞춘 서브카테고리 */
  const subcats = {
    ap: [
      { key: 'all', label: '전체 AP' },
      { key: 'wifi7', label: 'Wi-Fi 7' },
      { key: 'wifi6e', label: 'Wi-Fi 6E' },
      { key: 'wifi6-in', label: 'Wi-Fi 6 실내' },
      { key: 'wifi6-out', label: 'Wi-Fi 6 실외' },
      { key: 'wall', label: '벽부형' }
    ],
    sw: [
      { key: 'all', label: '전체 스위치' },
      { key: 'fiber', label: '광집선' },
      { key: 'l3', label: 'L3' },
      { key: 'l2', label: 'L2' }
    ],
    voice: [
      { key: 'all', label: '전체 보이스' },
      { key: 'pbx', label: 'IP-PBX' },
      { key: 'gateway', label: '게이트웨이' },
      { key: 'phone', label: 'IP 전화기' }
    ],
    ctrl: [
      { key: 'all', label: '전체' },
      { key: 'manager', label: '매니저' },
      { key: 'cloud', label: '클라우드' }
    ]
  };

  /* ---------------------------- Wi-Fi AP 비교표 행 ---------------------------- */
  const apCompare = [
    { model: 'GWN7674', id: 'gwn7674', type: '실내 천장형', std: 'Wi-Fi 7 (802.11be)', speed: '21Gbps (11529 + 8647 + 688 Mbps)', clients: '768', iface: '1× 10G RJ45 (PoE) + 1× 2.5G RJ45 (PoE)', power: 'PoE 802.3bt · 36W', proc: '—' },
    { model: 'GWN7672', id: 'gwn7672', type: '실내 천장형', std: 'Wi-Fi 7 (802.11be)', speed: '11Gbps (5765 + 4320 + 688 Mbps)', clients: '384', iface: '2× 5G RJ45', power: 'PoE+ 802.3at · 25W', proc: '26166228' },
    { model: 'GWN7665', id: 'gwn7665', type: '실내 천장형', std: 'Wi-Fi 6E (802.11ax)', speed: '5.4Gbps (2403 + 2403 + 573.5 Mbps)', clients: '384', iface: '1× 2.5G RJ45 + 1× 1G RJ45', power: 'PoE 802.3at · 22.55W', proc: '25612626' },
    { model: 'GWN7664E', id: 'gwn7664e', type: '실내 천장형', std: 'Wi-Fi 6 (802.11ax)', speed: '6Gbps (4804 + 1147 Mbps)', clients: '512', iface: '2× 2.5G RJ45', power: 'PoE 802.3at · 21W', proc: '25612624' },
    { model: 'GWN7660E', id: 'gwn7660e', type: '실내 천장형', std: 'Wi-Fi 6 (802.11ax)', speed: '3Gbps (2402 + 573.5 Mbps)', clients: '256', iface: '1× 1G RJ45', power: 'PoE 802.3af/at · 12.95W', proc: '25846423' },
    { model: 'GWN7660', id: 'gwn7660', type: '실내 천장형', std: 'Wi-Fi 6', speed: '1.77Gbps', clients: '500+', iface: '2× 1G RJ45', power: 'PoE 자동 감지', proc: '25102856' },
    { model: 'GWN7661E', id: 'gwn7661e', type: '벽부형', std: 'Wi-Fi 6 (802.11ax)', speed: '3Gbps (2402 + 573.5 Mbps)', clients: '256', iface: '1× 1G 업링크(PoE) + 2× 1G PSE + 1× 2.5G', power: 'PoE 802.3af/at · 25W (PSE 최대 12W)', proc: '25632329' },
    { model: 'GWN7664ELR', id: 'gwn7664elr', type: '실외형 (IP67)', std: 'Wi-Fi 6 (802.11ax)', speed: '6Gbps (4804 + 1147 Mbps)', clients: '512', iface: '1× 2.5G RJ45 + 1× 2.5G SFP', power: 'PoE 802.3at · 24W', proc: '25612625' },
    { model: 'GWN7660ELR', id: 'gwn7660elr', type: '실외형 (IP67)', std: 'Wi-Fi 6 (802.11ax)', speed: '3Gbps (2402 + 573.5 Mbps)', clients: '256', iface: '1× 1G RJ45 + 1× 2.5G SFP', power: 'PoE 802.3af/at · 13W', proc: '25703737' }
  ];

  /* ---------------------------- 스위치 비교표 행 ---------------------------- */
  const swCompare = [
    { model: 'GWN7832', id: 'gwn7832', type: '광집선 · 12포트', ports: '12× 10G SFP+', poe: 'Non-PoE', poeout: '—', cap: '240Gbps', pps: '178.56Mpps', proc: '—' },
    { model: 'GWN7831', id: 'gwn7831', type: 'L3 · 28포트', ports: '24× 1G GbE + 4× 10G SFP+ + 4× Combo', poe: 'Non-PoE', poeout: '—', cap: '128Gbps', pps: '95.232Mpps', proc: '—' },
    { model: 'GWN7816', id: 'gwn7816', type: 'L3 · 48포트', ports: '48× 1G GbE + 6× 10G SFP+', poe: 'Non-PoE', poeout: '—', cap: '216Gbps', pps: '160.704Mpps', proc: '—' },
    { model: 'GWN7816P', id: 'gwn7816p', type: 'L3 · 48포트', ports: '48× 1G GbE + 6× 10G SFP+', poe: 'PoE (48포트)', poeout: '740W (1PSU)', cap: '216Gbps', pps: '160.704Mpps', proc: '—' },
    { model: 'GWN7813', id: 'gwn7813', type: 'L3 · 24포트', ports: '24× 1G GbE + 4× 10G SFP+', poe: 'Non-PoE', poeout: '—', cap: '128Gbps', pps: '95.232Mpps', proc: '—' },
    { model: 'GWN7813P', id: 'gwn7813p', type: 'L3 · 24포트', ports: '24× 1G GbE + 4× 10G SFP+', poe: 'PoE (24포트)', poeout: '370W', cap: '128Gbps', pps: '95.232Mpps', proc: '—' },
    { model: 'GWN7806PH Pro', id: 'gwn7806ph-pro', type: 'L2 · 48포트', ports: '48× 1G GbE + 6× 10G SFP+', poe: 'PoE (48포트)', poeout: '740W', cap: '216Gbps', pps: '160.704Mpps', proc: '26163873' },
    { model: 'GWN7803PH Pro', id: 'gwn7803ph-pro', type: 'L2 · 24포트', ports: '24× 1G GbE + 2× 10G SFP+', poe: 'PoE (24포트)', poeout: '400W', cap: '88Gbps', pps: '65.472Mpps', proc: '26163872' },
    { model: 'GWN7803', id: 'gwn7803', type: 'L2 · 24포트', ports: '24× 1G GbE + 4× 1G SFP', poe: 'Non-PoE', poeout: '—', cap: '56Gbps', pps: '41.66Mpps', proc: '25187548' },
    { model: 'GWN7803P', id: 'gwn7803p', type: 'L2 · 24포트', ports: '24× 1G GbE + 4× 1G SFP', poe: 'PoE (24포트)', poeout: '360W', cap: '56Gbps', pps: '41.66Mpps', proc: '25187548' },
    { model: 'GWN7721', id: 'gwn7721', type: 'L2 · 8포트 (2.5G)', ports: '8× 2.5G GbE + 2× 10G SFP+', poe: 'Non-PoE', poeout: '—', cap: '80Gbps', pps: '59.52Mpps', proc: '25612625' },
    { model: 'GWN7721P', id: 'gwn7721p', type: 'L2 · 8포트 (2.5G)', ports: '8× 2.5G GbE + 2× 10G SFP+', poe: 'PoE (8포트)', poeout: '130W', cap: '80Gbps', pps: '59.52Mpps', proc: '26163865' },
    { model: 'GWN7801P', id: 'gwn7801p', type: 'L2 · 8포트', ports: '8× 1G GbE + 2× 1G SFP', poe: 'PoE (8포트)', poeout: '120W', cap: '20Gbps', pps: '14.88Mpps', proc: '25187547' }
  ];

  return { products, cats, subcats, apCompare, swCompare };
})();
