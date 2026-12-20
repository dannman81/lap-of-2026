/* Lap of 2026 — 스토리형 리캡 */
'use strict';

/* 팬 유형 캐릭터 (도형 + 소품, 팀 컬러) */
function charSVG(ch, c1, c2) {
  const eyes = `<ellipse cx="86" cy="96" rx="11" ry="14" fill="#fff"/><ellipse cx="126" cy="96" rx="11" ry="14" fill="#fff"/><circle cx="89" cy="99" r="6" fill="#111"/><circle cx="129" cy="99" r="6" fill="#111"/>`;
  const smile = `<path d="M96,126 Q108,138 120,126" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>`;
  const legs = `<ellipse cx="105" cy="212" rx="60" ry="7" fill="rgba(0,0,0,.18)"/><path d="M85,165 L80,205 M125,165 L130,205" stroke="#111" stroke-width="7" stroke-linecap="round"/><ellipse cx="74" cy="207" rx="12" ry="6" fill="#111"/><ellipse cx="136" cy="207" rx="12" ry="6" fill="#111"/>`;
  const circle = `<circle cx="105" cy="105" r="70" fill="${c1}"/>`;
  const B = {
    headset: legs + circle + `<path d="M45,92 A62,62 0 0 1 165,92" fill="none" stroke="#111" stroke-width="11" stroke-linecap="round"/><rect x="24" y="82" width="26" height="44" rx="11" fill="#111"/><rect x="160" y="82" width="26" height="44" rx="11" fill="#111"/><path d="M36,122 C40,150 62,152 84,140" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/><circle cx="86" cy="139" r="6" fill="#111"/>` + eyes + smile + `<path d="M150,150 L178,140 L186,168 L158,178 Z" fill="#fff" stroke="#111" stroke-width="3"/><path d="M160,155 L176,150 M162,162 L178,157" stroke="#111" stroke-width="2"/><text x="168" y="36" font-family="AB" font-size="15" fill="#111">3AM</text>`,
    sun: legs + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${105 + Math.cos(a) * 78},${105 + Math.sin(a) * 78} L${105 + Math.cos(a) * 98},${105 + Math.sin(a) * 98}" stroke="${c1}" stroke-width="9" stroke-linecap="round"/>`; }).join('') + circle + eyes + smile + `<ellipse cx="72" cy="120" rx="9" ry="5" fill="#ff7aa8" opacity=".6"/><ellipse cx="140" cy="120" rx="9" ry="5" fill="#ff7aa8" opacity=".6"/>`,
    halo: legs + `<ellipse cx="105" cy="22" rx="46" ry="11" fill="none" stroke="#FFE14D" stroke-width="7"/>` + `<path d="M35,120 Q35,38 105,38 Q175,38 175,120 L175,150 Q175,170 155,170 L55,170 Q35,170 35,150Z" fill="${c1}"/><rect x="50" y="78" width="110" height="44" rx="20" fill="#111"/><ellipse cx="86" cy="100" rx="10" ry="12" fill="#fff"/><ellipse cx="124" cy="100" rx="10" ry="12" fill="#fff"/>` + `<path d="M90,145 Q105,155 120,145" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>`,
    cloud: legs + `<path d="M50,150 Q20,150 22,122 Q24,96 52,98 Q56,58 96,60 Q120,34 150,58 Q190,62 186,104 Q204,120 190,140 Q182,152 160,150Z" fill="${c1}"/>` + eyes + smile,
    owl: legs + `<path d="M48,60 L40,22 L78,44Z M162,60 L170,22 L132,44Z" fill="${c1}"/>` + circle + `<circle cx="84" cy="98" r="22" fill="#fff"/><circle cx="126" cy="98" r="22" fill="#fff"/><circle cx="84" cy="98" r="10" fill="#111"/><circle cx="126" cy="98" r="10" fill="#111"/><path d="M98,118 L105,132 L112,118Z" fill="#FFB000"/>`,
    blind: legs + `<rect x="35" y="35" width="140" height="135" rx="26" fill="${c1}"/><rect x="55" y="80" width="46" height="34" rx="14" fill="#111"/><rect x="109" y="80" width="46" height="34" rx="14" fill="#111"/>` + `<path d="M92,140 Q105,148 118,140" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>`,
    moon: legs + `<path d="M140,40 A72,72 0 1 0 150,170 A56,56 0 1 1 140,40Z" fill="${c1}"/><circle cx="80" cy="96" r="9" fill="#111"/><path d="M70,128 Q82,138 94,128" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/><text x="150" y="60" font-size="22" fill="#FFE14D">★</text><text x="168" y="100" font-size="14" fill="#FFE14D">★</text>`,
    shield: legs + `<path d="M105,30 L172,52 Q172,140 105,180 Q38,140 38,52Z" fill="${c1}"/>` + eyes + `<path d="M98,128 L112,128" stroke="#111" stroke-width="5" stroke-linecap="round"/>`,
    cape: legs + `<path d="M40,90 L20,190 L190,190 L170,90Z" fill="#111"/><path d="M40,90 L20,190 L190,190 L170,90Z" fill="url(#chk)" opacity=".9"/>` + circle + eyes + smile,
    croissant: legs + `<path d="M25,130 Q30,50 105,48 Q180,50 185,130 Q160,110 140,128 Q120,100 105,124 Q90,100 70,128 Q50,110 25,130Z" fill="${c1}"/><path d="M70,70 Q80,95 72,120 M105,52 Q112,85 105,120 M140,70 Q130,95 138,120" stroke="rgba(0,0,0,.25)" stroke-width="4" fill="none"/><circle cx="88" cy="84" r="7" fill="#111"/><circle cx="122" cy="84" r="7" fill="#111"/>`,
    popcorn: legs + `<circle cx="70" cy="58" r="22" fill="#FFF6D8"/><circle cx="105" cy="46" r="24" fill="#FFF6D8"/><circle cx="140" cy="58" r="22" fill="#FFF6D8"/><path d="M45,70 L165,70 L150,175 L60,175Z" fill="${c1}"/><path d="M70,70 L76,175 M105,70 L105,175 M140,70 L134,175" stroke="#fff" stroke-width="10" opacity=".55"/>` + `<ellipse cx="86" cy="112" rx="10" ry="13" fill="#fff"/><ellipse cx="124" cy="112" rx="10" ry="13" fill="#fff"/><circle cx="88" cy="115" r="5.5" fill="#111"/><circle cx="126" cy="115" r="5.5" fill="#111"/><path d="M96,140 Q105,148 114,140" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>`,
    car: `<ellipse cx="105" cy="200" rx="85" ry="8" fill="rgba(0,0,0,.18)"/><path d="M20,160 L30,120 L70,110 L95,70 L150,70 L175,110 L195,120 L195,160Z" fill="${c1}"/><rect x="100" y="80" width="44" height="28" rx="6" fill="#fff"/><circle cx="60" cy="168" r="24" fill="#111"/><circle cx="160" cy="168" r="24" fill="#111"/><circle cx="60" cy="168" r="9" fill="#bbb"/><circle cx="160" cy="168" r="9" fill="#bbb"/><circle cx="114" cy="92" r="6" fill="#111"/><circle cx="132" cy="92" r="6" fill="#111"/>`,
    graph: legs + `<rect x="35" y="35" width="140" height="135" rx="20" fill="${c1}"/><path d="M52,150 L80,118 L104,132 L132,86 L158,100" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="62" y="56" width="34" height="22" rx="6" fill="#111"/><rect x="114" y="56" width="34" height="22" rx="6" fill="#111"/><path d="M96,66 L114,66" stroke="#111" stroke-width="4"/>`,
    earbuds: legs + `<path d="M105,25 L185,165 L25,165Z" fill="${c1}" stroke-linejoin="round"/><circle cx="62" cy="118" r="9" fill="#fff"/><circle cx="148" cy="118" r="9" fill="#fff"/><path d="M62,127 L62,150 M148,127 L148,150" stroke="#fff" stroke-width="3"/>` + `<circle cx="92" cy="112" r="6" fill="#111"/><circle cx="118" cy="112" r="6" fill="#111"/><path d="M96,136 Q105,144 114,136" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>`,
    laugh: legs + circle + `<path d="M74,96 Q86,84 98,96 M112,96 Q124,84 136,96" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round"/><path d="M72,118 Q105,170 138,118Z" fill="#111"/><path d="M84,140 Q105,158 126,140" fill="#ff7aa8"/><path d="M56,90 Q50,104 56,112" stroke="#47C7FC" stroke-width="5" fill="none"/>`,
    balloon: `<path d="M105,160 Q95,180 110,200 Q120,215 105,230" fill="none" stroke="#111" stroke-width="3"/><ellipse cx="105" cy="92" rx="66" ry="76" fill="${c1}"/><path d="M98,166 L112,166 L105,156Z" fill="${c1}"/><ellipse cx="78" cy="62" rx="12" ry="18" fill="#fff" opacity=".35"/>` + eyes + smile
  };
  return `<svg viewBox="0 0 210 235" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="chk" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff"/><rect x="10" y="10" width="10" height="10" fill="#fff"/></pattern></defs>${B[ch] || B.headset}</svg>`;
}
window.charSVG = charSVG;

/* 공통 장식 */
const deco = {
  track: (style, col = 'var(--c3)') => `<svg class="abs" style="${style}" viewBox="0 0 460 300"><path d="M30,170 C30,90 120,60 190,90 S300,20 360,80 S420,220 330,240 S210,200 150,250 S30,250 30,170Z" fill="none" stroke="${col}" stroke-width="14" stroke-linejoin="round"/></svg>`,
  speed: (n = 30, col = '#fff') => { let s = ''; for (let i = 0; i < n; i++) s += `<i style="position:absolute;display:block;left:${rnd() * 100 - 20}%;top:${rnd() * 100}%;width:${20 + rnd() * 50}%;height:${1 + rnd() * 2}px;background:${col};opacity:${.08 + rnd() * .3}"></i>`; return `<div class="abs" style="inset:0">${s}</div>`; }
};
const momentData = k => {
  const v = S[k]; if (!v) return null;
  if (v.src === 'C') return { when: L({ ko: '나만의 순간', en: 'My moment' }), what: v.text, custom: true };
  const m = (MOMENTS[(v.src === 'T' ? 'T:' + S.team : 'D:' + S.driver)] || {})[k === 'happy' ? 'happy' : 'sad']; return m ? m[v.i] : null;
};
const radioData = () => {
  if (!S.radio) return null;
  if (S.radio.id) return RADIOS.find(r => r.id === S.radio.id);
  const gp = S.radio.gp ? R(S.radio.gp) : null, dd = DRIVERS[S.radio.d || S.driver];
  return { d: S.radio.d || S.driver, q: S.radio.text, ko: '', who: { ko: `${dd.ko}${gp ? ' · ' + gp.ko + ' GP' : ''} · 내가 기억하는 라디오`, en: `${dd.en}${gp ? ' · ' + gp.en + ' GP' : ''} · from memory` }, custom: true };
};
const wordText = () => S.word ? (S.word.i != null ? WORDS[S.word.i] : null) : null;

/* ---------- 슬라이드 정의 ---------- */
function buildSlides() {
  const P = pal(), D = DRIVERS[S.driver], TM = TEAMS[S.team], ko = S.lang === 'ko';
  const out = [];
  // 0 인트로
  out.push({ dur: 4200, html: () => `<div class="slide" style="background:var(--c3)">
    ${deco.speed(40)}<div class="abs" style="right:-110px;bottom:200px;width:260px;height:260px;border-radius:50%;background:var(--c1);opacity:.9"></div>
    <div class="abs checker" style="left:0;right:0;bottom:120px;height:22px"></div>
    <div class="abs fadeup" style="left:22px;top:110px;font-size:16px;font-weight:800">${ko ? `${esc(nm())}의` : `${esc(nm())}'s`}</div>
    <div class="abs ab fadeup d1" style="left:20px;top:140px;font-size:clamp(70px,22vw,96px);line-height:.88">LAP<br>OF<br><span style="color:var(--c1)">2026</span></div>
    <div class="abs fadeup d2" style="left:22px;bottom:170px;font-size:15px;font-weight:700;opacity:.85">${ko ? '23라운드, 한 바퀴 돌아볼까요? 🏁' : '23 rounds. Shall we take a lap? 🏁'}</div></div>` });
  // 1 팀
  out.push({ dur: 5600, html: () => `<div class="slide" style="background:var(--c1);color:var(--on)">
    <div class="abs" style="left:-80px;top:52%;width:520px;height:520px;border-radius:50%;background:var(--c3)"></div>
    <div class="abs" style="left:-80px;top:52%;width:520px;height:520px;border-radius:50%;border:22px solid var(--c2);transform:scale(.82)"></div>
    <div class="abs checker" style="left:0;right:0;top:calc(52% - 30px);height:16px;opacity:.85"></div>
    <div class="sl-title fadeup">${ko ? `${esc(nm())}${josa(nm(), '은', '는').slice(-1)} 올해\n이 팀과 달렸어요` : `This year, ${esc(nm())}\nraced with`}</div>
    <img class="abs popin" src="${logo(S.team)}" style="left:22px;top:150px;height:96px;max-width:60%;object-fit:contain;${['mercedes', 'mclaren', 'alpine', 'rb', 'williams', 'aston', 'audi', 'haas'].includes(S.team) && P.on !== '#ffffff' ? 'filter:brightness(0)' : ''}">
    <div class="abs ab fadeup d1" style="left:22px;top:258px;font-size:clamp(34px,11vw,44px)">${esc(TM.en.toUpperCase())}</div>
    <div class="abs fadeup d3" style="left:0;right:0;top:calc(52% + 80px);text-align:center;color:#fff">
      <div style="font-size:14px;font-weight:700;opacity:.8">${ko ? '전 세계' : 'Together with'}</div>
      <div class="ab" style="font-size:clamp(48px,16vw,64px);color:var(--c1);margin:6px 0 8px">${folHTML(TM.fol)}</div>
      <div style="font-size:15px;font-weight:800">${ko ? '명의 팬과 함께 응원했어요' : 'fans around the world'}</div>
      <div class="sm" style="font-size:9px;opacity:.5;margin-top:10px">${ko ? '* 팀 인스타그램 팔로워 · 2026년 3월 기준' : '* Team Instagram followers · as of March 2026'}</div></div></div>` });
  // 2 드라이버
  const st = drvStats(S.driver);
  out.push({ dur: 5600, html: () => `<div class="slide" style="background:var(--c3)">
    ${deco.speed(26)}<div class="abs ab popin" style="right:-20px;top:90px;font-size:clamp(200px,64vw,280px);color:var(--c1);opacity:.95;line-height:.8">${D.n}</div>
    <div class="sl-title fadeup">${ko ? '그리고 마음속 1번은' : 'And your number one'}</div>
    <div class="abs fadeup d2" style="left:22px;top:360px"><div class="tw" style="font-weight:900;font-style:italic;font-size:clamp(30px,10vw,40px);line-height:.95">${esc(D.en.split(' ')[0].toUpperCase())}<br>${esc(D.last)}</div>
      ${D.fol ? `<div style="font-size:13px;font-weight:700;margin-top:10px;opacity:.8">${ko ? `인스타 팔로워 ${fmtFol(D.fol)}명과 함께` : `with ${fmtFol(D.fol)} Instagram followers`}</div>` : ''}</div>
    <div class="abs fadeup d3" style="left:22px;right:22px;bottom:90px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center">
      ${[['P' + st.pos, ko ? '최종 순위' : 'Final'], [st.pts, ko ? '포인트' : 'Points'], [st.w, ko ? '우승' : 'Wins'], [st.pod, ko ? '포디움' : 'Podiums']].map(([a, b]) => `<div style="background:rgba(255,255,255,.08);border-radius:12px;padding:10px 0"><div class="ab" style="font-size:22px;color:var(--c1)">${a}</div><div style="font-size:10px;font-weight:700;opacity:.7;margin-top:4px">${b}</div></div>`).join('')}</div>
    <div class="abs sm" style="left:0;right:0;bottom:70px;text-align:center;font-size:8.5px;opacity:.45">${ko ? '우승·포디움은 그랑프리 본선 기준' : 'Wins & podiums: Grand Prix races'}</div></div>` });
  // 3 팬 유형
  const ft = fanType(), F = FAN_TYPES[ft];
  out.push({ dur: 6000, html: () => `<div class="slide" style="background:#0B0B0D">
    <div class="abs fadeup" style="left:0;right:0;top:64px;text-align:center"><div style="font-size:12px;font-weight:800;opacity:.6">${ko ? '나의 팬 유형은' : 'YOUR FAN TYPE IS'}</div><div class="ab" style="font-size:44px;margin-top:8px;color:var(--c1);letter-spacing:.04em">${ft}</div></div>
    <div class="abs popin" style="left:30px;right:30px;top:140px;height:260px;border-radius:24px;background:var(--c2);overflow:hidden">
      <div class="abs" style="left:-30px;bottom:-60px;width:180px;height:180px;border-radius:50%;background:rgba(255,255,255,.35)"></div>
      <div class="abs" style="left:50%;top:14px;width:210px;height:235px;margin-left:-105px;animation:floaty 3s ease-in-out infinite">${charSVG(F.ch, P.c1)}</div></div>
    <div class="abs fadeup d2" style="left:16px;right:16px;top:418px;text-align:center"><div style="font-size:26px;font-weight:900;letter-spacing:-.04em">${esc(L(F))}</div><div style="font-size:13px;opacity:.65;margin-top:6px;font-weight:500">${esc(S.lang === 'ko' ? F.dko : F.den)}</div></div>
    <div class="abs fadeup d3" style="left:24px;right:24px;top:484px">${fanBarsHTML()}<div style="font-size:9.5px;font-weight:600;opacity:.45;text-align:center;margin-top:12px">${ko ? '* 설문 답변 기준으로 계산했어요' : '* Calculated from your answers'}</div></div></div>` });
  // 4 슬롯머신
  out.push({ dur: 6000, html: () => `<div class="slide" style="background:var(--c2);color:#111">
    <div class="abs" style="right:-60px;top:70px;width:200px;height:200px;border-radius:50%;background:var(--c1)"></div>
    <div class="sl-title fadeup">${ko ? `올해 ${esc(nm())}${josa(nm(), '이', '가').slice(-1)}\n챙겨 본 레이스는` : `Races ${esc(nm())}\nwatched this year`}</div>
    <div class="machine"><div class="sm" style="text-align:center;color:var(--c1);font-size:10px;letter-spacing:.3em">★ LAP·O·MATIC ★</div><div class="reels"><div class="reel"><div class="strip" data-v="${Math.floor(S.races / 10)}"></div></div><div class="reel"><div class="strip" data-v="${S.races % 10}"></div></div></div></div>
    <div class="abs fadeup d4" style="left:0;right:0;top:468px;text-align:center"><div class="ab" style="font-size:30px">${S.races} / 23 ROUNDS</div>
      <div style="font-size:14px;font-weight:700;margin-top:10px">${ko ? `시즌의 ${Math.round(S.races / 23 * 100)}%를 함께 달렸어요 🏁` : `${Math.round(S.races / 23 * 100)}% of the season, together 🏁`}</div>
      <div style="font-size:13px;font-weight:700;margin-top:6px;opacity:.75">${ko ? `새벽 경기 ${DAWN.length}번 중 ${S.dawn}번을 버텼어요 🌙` : `Stayed up for ${S.dawn} of ${DAWN.length} late-night races 🌙`}</div></div></div>`,
    play(el, isStatic) {
      $$('.strip', el).forEach((s, i) => {
        const v = +s.dataset.v, n = 20 + i * 10; let html = ''; for (let k = 0; k <= n; k++) html += `<div>${k === n ? v : Math.floor(rnd() * 10)}</div>`; s.innerHTML = html;
        if (isStatic) { s.style.transform = `translateY(-${n * 172}px)`; return; }
        s.style.transition = 'none'; s.style.transform = 'translateY(0)';
        requestAnimationFrame(() => requestAnimationFrame(() => { s.style.transition = `transform ${1.6 + i * .7}s cubic-bezier(.15,.85,.25,1)`; s.style.transform = `translateY(-${n * 172}px)`; }));
      });
      if (!isStatic) setTimeout(() => beep(1046, .25, .12), 2400);
    } });
  // 5 베스트 레이스
  const raceRow = (rn, i, big) => {
    const r = R(rn), ln = raceLine(rn);
    return `<div class="fadeup d${i + 1}" style="border-radius:16px;padding:12px 14px;display:flex;gap:12px;align-items:center;background:${big ? 'var(--c3)' : 'rgba(0,0,0,.1)'};color:${big ? '#fff' : 'inherit'};margin-bottom:10px">
      <div class="ab" style="font-size:${big ? 56 : 40}px;width:${big ? 44 : 32}px;flex:none">${i + 1}</div>
      <div style="flex:1;min-width:0"><div class="sm" style="font-size:9px;opacity:.6">R${String(rn).padStart(2, '0')} · ${esc(r.venue.toUpperCase())} · ${r.date}</div><div style="font-size:${big ? 19 : 16}px;font-weight:900;letter-spacing:-.03em">${esc(raceName(r))}</div>
      <div style="display:flex;gap:5px;margin-top:6px;flex-wrap:wrap">${ln.map(x => `<span class="sm" style="background:${x.team ? '#fff' : (big ? 'var(--c1)' : 'var(--c3)')};color:${x.team ? '#111' : (big ? 'var(--on)' : '#fff')};padding:3px 7px;border-radius:5px;font-size:10px;font-weight:700">${x.team ? `${esc(TM.en.toUpperCase())} +${x.pts}` : `${esc(x.who)} ${esc(x.p)}${x.pts ? ` +${x.pts}` : ''}`}</span>`).join('')}</div></div></div>`;
  };
  out.push({ dur: 6500, html: () => `<div class="slide" style="background:var(--c1);color:var(--on)">
    ${deco.track('right:-70px;bottom:-40px;width:300px;opacity:.5')}
    <div class="sl-title fadeup">${ko ? `${esc(nm())}의\n베스트 레이스 TOP 3` : `${esc(nm())}'s\nbest races`}</div>
    <div class="abs" style="left:16px;right:16px;top:162px">${S.best.map((rn, i) => raceRow(rn, i, i === 0)).join('')}</div>
    <div class="abs sm" style="left:0;right:0;bottom:72px;text-align:center;font-size:9px;opacity:.5">${ko ? '포인트는 그랑프리 본선 기준 · F1 공식 결과' : 'Grand Prix points · official F1 results'}</div></div>` });
  // 6 직관
  if (S.live.length) out.push({ dur: 5600, html: () => `<div class="slide" style="background:var(--c3)">
    <div class="abs" style="left:-60px;top:-60px;width:260px;height:260px;border-radius:50%;background:var(--c2);opacity:.9"></div>
    <div class="sl-title fadeup">${ko ? `그리고 직접 가서\n본 경기 🎟` : `And you were\nthere 🎟`}</div>
    <div class="abs ab popin" style="right:20px;top:150px;font-size:110px;color:var(--c1)">${S.live.length}</div>
    <div class="abs" style="left:16px;right:16px;top:300px">${S.live.slice(0, 4).map((rn, i) => { const r = R(rn), ln = raceLine(rn); return `<div class="fadeup d${i + 1}" style="background:rgba(255,255,255,.08);border-radius:14px;padding:12px 14px;margin-bottom:8px"><div class="sm" style="font-size:9px;opacity:.6">R${rn} · ${esc(r.venue.toUpperCase())}</div><div style="font-size:17px;font-weight:900">${esc(raceName(r))}</div><div style="font-size:12px;font-weight:700;margin-top:4px;color:var(--c1)">${ln.map(x => x.team ? `${esc(L(TM))} +${x.pts}` : `${esc(x.who)} ${esc(x.p)}`).join(' · ')}</div></div>`; }).join('')}</div></div>` });
  // 7·8 스크래치
  const scratchSlide = (k, title, em) => ({ dur: 0, scratch: true, html: () => { const m = momentData(k) || {}; return `<div class="slide" style="background:#18181d">
    <div class="abs" style="inset:0;background:radial-gradient(circle at 80% 20%,${P.c2}66,transparent 50%),radial-gradient(circle at 10% 90%,${P.c1}88,transparent 55%)"></div>
    <div class="sl-title fadeup">${title}</div>
    <div class="scratch"><div class="ph" data-photo="${k}">${em}</div><div class="tx"><small>${esc(m.when || '')}</small><b>${esc(m.what || '')}</b></div><canvas></canvas></div>
    <div class="abs hint" style="left:0;right:0;bottom:84px;text-align:center;font-size:14px;font-weight:700;opacity:.75">👆 ${ko ? '손가락으로 긁어서 확인하세요' : 'Scratch to reveal'}</div></div>`; } });
  out.push(scratchSlide('happy', ko ? '소리 질렀던\n그 순간 😆' : 'The moment\nyou screamed 😆', '😆'));
  out.push(scratchSlide('sad', ko ? '가장 마음 아팠던\n순간 💔' : 'The moment\nthat hurt 💔', '💔'));
  // 9 오버테이크
  const ov = S.overtake && S.overtake.id ? OVERTAKES.find(o => o.id === S.overtake.id) : null;
  const ovD = ov ? DRIVERS[ov.d] : D, ovT = TEAMS[ovD.team];
  out.push({ dur: 5600, html: () => `<div class="slide" style="background:${ovT.c3 || '#111'}">
    <div class="abs" style="inset:0;background:repeating-linear-gradient(-12deg,transparent 0 30px,rgba(255,255,255,.04) 30px 34px)"></div>${deco.speed(40, ovT.c1)}
    <div class="sl-title fadeup">${ko ? '올해의 오버테이크 🏎' : 'Overtake of the year 🏎'}</div>
    <div class="abs popin" style="left:-10px;right:-10px;top:170px;height:220px;transform:skewY(-6deg);background:${ovT.c1};display:flex;align-items:center;justify-content:center;overflow:hidden">
      <div class="ab" style="font-size:180px;color:${ovT.on};opacity:.95;transform:skewY(6deg) skewX(-10deg)">${ov ? ovD.n : '»'}</div>
      <div class="abs" style="left:0;top:0;bottom:0;width:40%;background:linear-gradient(90deg,${ovT.c1},transparent)"></div></div>
    <div class="abs fadeup d2" style="left:22px;right:22px;top:420px">
      ${ov ? `<div class="sm" style="font-size:10px;opacity:.6">${esc(L(ov))}${ov.winner ? ' · 🏆' : ''}</div><div class="tw" style="font-weight:900;font-style:italic;font-size:30px;margin-top:6px;color:${ovT.c1}">${esc(ovD.last)}</div><div style="font-size:16px;font-weight:800;margin-top:6px;line-height:1.35">${esc(ko ? ov.tko : ov.ten)}</div>`
      : `<div class="sm" style="font-size:10px;opacity:.6">${ko ? '내가 기억하는 추월' : 'From my memory'}</div><div style="font-size:22px;font-weight:900;margin-top:8px;line-height:1.35">${esc(S.overtake ? S.overtake.text : '')}</div>`}</div></div>` });
  // 10 팀 라디오
  const rd = radioData() || {}, rdD = DRIVERS[rd.d] || D, rdT = TEAMS[rdD.team], rcol = ['ferrari', 'redbull', 'cadillac'].includes(rdD.team);
  out.push({ dur: 0, radio: true, html: () => `<div class="slide" style="background:var(--c3)">
    <div class="abs" style="right:-120px;top:120px;width:340px;height:340px;border-radius:50%;background:var(--c1)"></div>
    <div class="abs" style="left:-60px;bottom:-40px;width:220px;height:220px;border-radius:50%;border:26px solid var(--c2)"></div>
    <div class="abs" style="inset:0;background:repeating-linear-gradient(-20deg,transparent 0 26px,rgba(255,255,255,.035) 26px 28px)"></div>
    <div class="abs" style="left:22px;top:58px;font-size:15px;font-weight:800">${ko ? `${esc(nm())}의 올해의 팀 라디오 📻` : `${esc(nm())}'s team radio of the year 📻`}</div>
    <div class="bradio"><div class="top"><div class="num" style="color:${rdT.c1}">${rdD.n}</div><div class="nm"><span style="color:${rdT.c1}">${esc(rdD.last)}</span><br>RADIO</div></div>
      <div class="wv">${wave(44, rdT.c1).replace('class="wave"', 'class="wave" style="height:38px;color:' + rdT.c1 + '"')}<img src="assets/logos/${rcol ? rdD.team : rdT.logo}.png" alt=""></div><div style="height:4px;background:${rdT.c1}"></div>
      <div class="txt ${/[가-힣]/.test(rd.q || '') ? 'ko' : ''}" data-full="${esc('"' + (rd.q || '') + '"')}"></div>
      <div class="sub">${rd.ko ? `<b>"${esc(rd.ko)}"</b>` : ''}<small>${esc(L(rd.who))}</small></div></div></div>`,
    play(el, isStatic) {
      const tx = $('.txt', el), full = tx.dataset.full;
      if (isStatic) { tx.textContent = full; return; }
      tx.innerHTML = '<span></span><i class="caret"></i>'; const sp = $('span', tx); let i = 0;
      radioSfx();
      setTimeout(() => { const iv = setInterval(() => { sp.textContent = full.slice(0, ++i); if (i >= full.length) { clearInterval(iv); el._done && el._done(3200); } }, 45); el._iv = iv; }, 900);
    } });
  // 11 카드팩
  out.push({ dur: 0, pack: true, html: () => `<div class="slide" style="background:#0B0B10">
    <div class="abs" style="inset:0;background:conic-gradient(from 200deg at 50% 60%,#ff80c0,#80e0ff,#b0ff80,#ffe080,#ff80c0);opacity:.22;filter:blur(30px)"></div>
    <div class="abs" style="left:0;right:0;top:62px;text-align:center"><div class="sm" style="font-size:10px;letter-spacing:.2em;color:var(--c1)">DRIVER PACK · 2026</div><div style="font-size:22px;font-weight:900;letter-spacing:-.04em;margin-top:6px">${ko ? `${esc(nm())}의 올해의 드라이버 TOP 5` : `${esc(nm())}'s driver TOP 5`}</div></div>
    <div class="tcards">${S.top5.map((c, i) => { const d = DRIVERS[c], tm = TEAMS[d.team], s2 = drvStats(c); return `<div class="tcard5 ${i === 0 ? 'holo' : ''}" data-i="${i}"><div class="in"><div class="face back"><span>LAP OF 2026</span></div><div class="face front" style="background:${tm.c1};color:${tm.on}"><div class="sm" style="font-size:9px;font-weight:700">#${i + 1}${i === 0 ? ' · MY DRIVER' : ''}</div><div class="ab n">${d.n}</div><div class="tw">${esc(d.en.split(' ')[0].toUpperCase())}<br>${esc(d.last)}</div><div class="stats"><div><b>P${s2.pos}</b><small>${ko ? '순위' : 'POS'}</small></div><div><b>${s2.pts}</b><small>PTS</small></div><div><b>${s2.pod}</b><small>${ko ? '포디움' : 'POD'}</small></div></div></div></div></div>`; }).join('')}</div>
    <div class="pack"><div class="ab">LAP OF<br>2026</div><div class="sm" style="font-size:10px;margin-top:10px;font-weight:700">DRIVER PACK</div><div style="font-size:12px;font-weight:800;margin-top:30px">${ko ? '탭해서 뜯기 ✂' : 'Tap to open ✂'}</div></div>
    <div class="abs hint" style="left:0;right:0;bottom:84px;text-align:center;font-size:12px;font-weight:700;opacity:.7">${ko ? '1번 카드는 홀로그램 ✨' : 'Card #1 is holographic ✨'}</div>
    <div class="abs sm" style="left:0;right:0;bottom:70px;text-align:center;font-size:8.5px;opacity:.45">${ko ? '최종 순위·포인트·GP 포디움' : 'Final position · points · GP podiums'}</div></div>`,
    play(el, isStatic) {
      const cards = $$('.tcard5', el), pack = $('.pack', el);
      const lay = () => cards.forEach((c, i) => { const pos = [0, -1, 1, -2, 2][i]; c.style.transform = `translateX(${pos * 58}px) translateY(${Math.abs(pos) * 22 + (i ? 30 : 0)}px) rotate(${pos * 9}deg) scale(${i ? .78 : 1})`; c.style.zIndex = 10 - Math.abs(pos); });
      if (isStatic) { pack.remove(); lay(); cards.forEach(c => c.classList.add('flip')); return; }
      cards.forEach(c => { c.style.transform = 'translateY(40px) scale(.7)'; c.style.zIndex = 1; });
      const open = () => {
        if (pack.classList.contains('open')) return; pack.classList.add('open'); beep(500, .2, .1);
        setTimeout(lay, 300);
        [4, 3, 2, 1, 0].forEach((i, k) => setTimeout(() => { cards[i].classList.add('flip'); beep(700 + k * 120, .08, .08); }, 900 + k * 450));
        setTimeout(() => el._done && el._done(3500), 900 + 5 * 450);
      };
      pack.onclick = e => { e.stopPropagation(); open(); };
      el._auto = setTimeout(open, 2200);
    } });
  // 12 한 단어
  const w = wordText();
  out.push({ dur: 5000, html: () => `<div class="slide" style="background:var(--c3)">
    <div class="abs" style="left:-40px;top:60px;width:calc(100% + 80px);height:330px;background:var(--c1);transform:rotate(-6deg)"></div>
    <div class="abs" style="left:24px;right:24px;top:110px;color:var(--on)"><div class="fadeup" style="font-size:15px;font-weight:800">${ko ? `${esc(nm())}의 2026을 한 단어로` : `${esc(nm())}'s 2026 in one word`}</div>
      <div class="popin" style="font-size:clamp(52px,17vw,70px);font-weight:900;letter-spacing:-.06em;margin-top:18px;line-height:1.02;word-break:keep-all">${esc(w ? L(w) : S.word.text)}${w ? ' ' + w.e : ''}</div></div>
    ${deco.track('left:-40px;bottom:30px;width:340px;opacity:.25', 'var(--c1)')}</div>` });
  // 13 2027 무전
  out.push({ dur: 5600, html: () => `<div class="slide" style="background:var(--c3)">
    ${deco.speed(30)}<div class="abs" style="right:-90px;top:90px;width:260px;height:260px;border-radius:50%;background:var(--c2);opacity:.85"></div>
    <div class="sl-title fadeup">${ko ? '그리고 2027에게\n보내는 무전' : 'And a radio message\nto 2027'}</div>
    <div class="abs popin" style="left:22px;right:22px;top:230px"><div class="wradio" style="box-shadow:0 14px 30px rgba(0,0,0,.4)"><div class="h"><div><div class="ic">📻</div><div><b>${esc(nm())} → ${ko ? '2027 시즌' : '2027 season'}</b><small>TEAM RADIO · ${ko ? '2027 개막전' : '2027 OPENER'}</small></div></div>${wave(16, P.c1).replace('class="wave"', 'class="wave" style="max-width:60px;color:' + P.c1 + '"')}</div><div class="l"></div><div class="m">${esc(S.msg)}</div></div></div>
    <div class="abs fadeup d4" style="left:0;right:0;bottom:90px;text-align:center;font-size:13px;opacity:.7">${ko ? 'Copy that. 2027에 만나요 🏁' : 'Copy that. See you in 2027 🏁'}</div></div>` });
  // 14 아웃트로
  out.push({ dur: 0, outro: true, html: () => `<div class="slide" style="background:#fff;color:#111">
    <div class="abs checker" style="left:-20px;right:-20px;top:-10px;height:46%;background-size:40px 40px;transform:skewY(-8deg)"></div>
    <div class="abs fadeup" style="left:22px;top:50%"><div class="ab" style="font-size:clamp(44px,14vw,58px)">SEASON<br>COMPLETE</div><div style="font-size:15px;font-weight:800;margin-top:14px;line-height:1.5">${ko ? `${esc(nm())}의 2026 시즌,<br>체커기를 받았어요 🏁` : `${esc(nm())}'s 2026 season<br>takes the chequered flag 🏁`}</div></div>
    <button class="cta abs fadeup d2" id="toSum" style="left:22px;right:22px;bottom:84px;height:52px;background:#111;color:#fff;z-index:40">${ko ? '요약 카드 보기 →' : 'See my cards →'}</button></div>` });
  return out;
}
window.buildSlides = buildSlides;

/* 스크래치 */
function setupScratch(el, onDone, isStatic) {
  const box = $('.scratch', el), cv = $('canvas', box);
  if (isStatic) { cv.remove(); return; }
  const r = box.getBoundingClientRect(), k = devicePixelRatio || 1; cv.width = r.width * k; cv.height = r.height * k;
  const g = cv.getContext('2d'); const gr = g.createLinearGradient(0, 0, cv.width, cv.height); gr.addColorStop(0, '#cfd3d8'); gr.addColorStop(.5, '#9aa0a8'); gr.addColorStop(1, '#e2e5e8');
  g.fillStyle = gr; g.fillRect(0, 0, cv.width, cv.height);
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * .15})`; g.fillRect(rnd() * cv.width, rnd() * cv.height, 2 * k, 2 * k); }
  g.fillStyle = 'rgba(0,0,0,.18)'; g.font = `${20 * k}px AB`; g.textAlign = 'center';
  for (let y = 50 * k; y < cv.height; y += 60 * k) g.fillText('SCRATCH ★ SCRATCH', cv.width / 2 + ((y / (60 * k)) % 2 ? 20 : -20) * k, y);
  g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 46 * k;
  let last = null, finished = false, cnt = 0;
  const pt = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
  cv.onpointerdown = e => { e.stopPropagation(); last = pt(e); cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => {
    if (!last) return; e.stopPropagation(); const p = pt(e); g.beginPath(); g.moveTo(...last); g.lineTo(...p); g.stroke(); last = p;
    if (++cnt % 12 === 0 && !finished) { const d = g.getImageData(0, 0, cv.width, cv.height).data; let clear = 0; for (let i = 3; i < d.length; i += 64) if (d[i] === 0) clear++; if (clear / (d.length / 64) > .5) { finished = true; cv.style.transition = 'opacity .5s'; cv.style.opacity = 0; $('.hint', el) && ($('.hint', el).style.opacity = 0); beep(880, .2, .1); onDone(); } }
  };
  cv.onpointerup = cv.onpointercancel = e => { e.stopPropagation(); last = null; };
  cv.onclick = e => e.stopPropagation();
}
async function fillPhotos(el) {
  for (const ph of $$('[data-photo]', el)) { const u = await fileURL(ph.dataset.photo); if (u) ph.innerHTML = `<img src="${u}" alt="">`; }
}
window.fillPhotos = fillPhotos;

/* ---------- 스토리 플레이어 ---------- */
let story = null;
window.renderStory = function () {
  const slides = buildSlides();
  const v = h(`<section class="view" id="story"><div class="segs">${slides.map(() => '<i><b></b></i>').join('')}</div>
    <div class="shead"><span>LAP OF 2026</span><span class="ic"><button id="pp" aria-label="pause">❚❚</button><button id="mu" aria-label="music">${hasMusic ? '♪' : ''}</button><button id="x" aria-label="close">✕</button></span></div>
    <div id="stage" class="abs" style="inset:0"></div><div class="tapzone l"></div><div class="tapzone r"></div>
    <div class="snav"><button id="sp" aria-label="previous">←</button><button id="sn" aria-label="next">→</button></div></section>`);
  app.appendChild(v);
  const stage = $('#stage', v), segs = $$('.segs i', v);
  let idx = 0, timer = null, start = 0, dur = 0, paused = false, raf, elapsed = 0;
  if (hasMusic && player.paused) { player.play().catch(() => {}); }
  function clear() { clearTimeout(timer); cancelAnimationFrame(raf); const old = stage.firstElementChild; if (old) { clearInterval(old._iv); clearTimeout(old._auto); } }
  function show(i) {
    clear(); idx = Math.max(0, Math.min(slides.length - 1, i));
    segs.forEach((s, k) => { s.classList.toggle('d', k < idx); $('b', s).style.width = k < idx ? '100%' : '0'; });
    const sd = slides[idx]; stage.innerHTML = ''; const el = h(sd.html()); stage.appendChild(el);
    fillPhotos(el);
    $('#sp', v).disabled = idx === 0;
    el._done = ms => { if (S.step === 'story' && stage.firstElementChild === el) run(ms); };
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('play')));
    if (sd.play) sd.play(el, false);
    if (sd.scratch) setupScratch(el, () => el._done(2600), false);
    const ts = $('#toSum', el); if (ts) ts.onclick = e => { e.stopPropagation(); finish(); };
    elapsed = 0; if (sd.dur) run(sd.dur); else { dur = 0; }
  }
  function run(ms) { dur = ms; elapsed = 0; start = performance.now(); tickBar(); clearTimeout(timer); if (!paused) timer = setTimeout(() => show(idx + 1 < slides.length ? idx + 1 : idx), ms); }
  function tickBar() { cancelAnimationFrame(raf); const b = $('b', segs[idx]); const f = () => { if (!dur) return; const e = paused ? elapsed : elapsed + (performance.now() - start); b.style.width = Math.min(100, e / dur * 100) + '%'; if (e < dur) raf = requestAnimationFrame(f); }; f(); }
  function pause(p) {
    if (p === paused) return; paused = p; $('#pp', v).textContent = p ? '▶' : '❚❚';
    if (p) { clearTimeout(timer); elapsed += performance.now() - start; hasMusic && player.pause(); }
    else { start = performance.now(); if (dur) timer = setTimeout(() => show(idx + 1), Math.max(300, dur - elapsed)); hasMusic && player.play().catch(() => {}); }
  }
  function finish() { clear(); go('summary'); }
  $('.tapzone.l', v).onclick = () => show(idx - 1);
  $('.tapzone.r', v).onclick = () => idx < slides.length - 1 ? show(idx + 1) : null;
  $('#sp', v).onclick = () => show(idx - 1);
  $('#sn', v).onclick = () => idx < slides.length - 1 ? show(idx + 1) : finish();
  $('#pp', v).onclick = () => pause(!paused);
  $('#x', v).onclick = finish;
  const mu = $('#mu', v); if (!hasMusic) mu.remove(); else mu.onclick = () => { player.muted = !player.muted; mu.style.opacity = player.muted ? .4 : 1; };
  let sx = 0, sy = 0; v.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  v.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && !e.target.closest('canvas')) { dx < 0 ? (idx < slides.length - 1 && show(idx + 1)) : show(idx - 1); } });
  const onKey = e => { if (S.step !== 'story') return removeEventListener('keydown', onKey); if (e.key === 'ArrowRight') $('#sn', v).click(); if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === ' ') pause(!paused); };
  addEventListener('keydown', onKey);
  show(0);
};
