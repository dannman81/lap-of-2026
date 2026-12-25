/* Lap of 2026 — 요약 카드, 저장(이미지·영상), 공유 */
'use strict';

/* ---------- 요약 카드 4장 (360×640 기준) ---------- */
const SUM_EDIT = [
  [[1, { ko: '응원 드라이버', en: 'Driver' }], [13, { ko: '한 단어·점수', en: 'Word & score' }], [6, { ko: '베스트 레이스', en: 'Best races' }], [7, { ko: '직관', en: 'Live' }], [12, { ko: 'TOP 5', en: 'TOP 5' }]],
  [[0, { ko: '응원 팀', en: 'Team' }], [1, { ko: '응원 드라이버', en: 'Driver' }], [2, { ko: '팬 성향', en: 'Fan style' }], [3, { ko: '시청 방식', en: 'Watching' }], [4, { ko: '본 경기 수', en: 'Races' }], [5, { ko: '새벽 경기', en: 'Late nights' }]],
  [[4, { ko: '본 경기 수', en: 'Races' }], [5, { ko: '새벽 경기', en: 'Late nights' }], [6, { ko: '베스트 레이스', en: 'Best races' }], [7, { ko: '직관', en: 'Live' }], [12, { ko: 'TOP 5', en: 'TOP 5' }]],
  [[8, { ko: '기쁜 순간', en: 'Happy' }], [9, { ko: '슬픈 순간', en: 'Sad' }], [10, { ko: '오버테이크', en: 'Overtake' }], [11, { ko: '팀 라디오', en: 'Radio' }], [13, { ko: '한 단어', en: 'One word' }], [14, { ko: '2027 무전', en: '2027 radio' }]]
];

function cardFoot(dark) {
  return `<div class="abs" style="left:20px;right:20px;bottom:18px;display:flex;justify-content:space-between;align-items:center;font:700 9px SM,PT;letter-spacing:.08em;opacity:.7;color:${dark ? '#111' : '#fff'}"><span>LAP OF 2026</span><span>${esc(nm().toUpperCase())}</span></div>`;
}

// 두 색 섞기 (a를 k만큼). 이미지 저장 때도 같은 색이 나오게 CSS color-mix 대신 직접 계산
const mixHex = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * k + parseInt(b.slice(i, i + 2), 16) * (1 - k)).toString(16).padStart(2, '0')).join('');
// 글자 폭 어림값(em): 한글 .9, 영문 대문자·숫자 .66, 소문자 .56, 띄어쓰기·점 .28
const emW = t => [...String(t)].reduce((n, c) => n + (/[ .,·'!:]/.test(c) ? .28 : /[A-Z0-9]/.test(c) ? .66 : c.charCodeAt(0) < 0x250 ? .56 : .9), 0);
const fitW = (t, max, w) => Math.min(max, Math.floor(w / Math.max(.1, emW(t)) * 10) / 10);

/* 대표 카드: 한 장만 공유해도 되는 카드. 위는 연한 팀 색 + 캐릭터, 아래는 어두운 팀 색 + 핵심 기록 */
function heroCard() {
  const D = DRIVERS[S.driver], P = pal(), ko = S.lang === 'ko', ik = inkOf(P), ft = fanType(), F = FAN_TYPES[ft] || FAN_TYPES.LRAN;
  const dk = mixHex(ik, '#0D0E13', .26), lt = mixHex(ik, '#FFFFFF', .2), tx = mixHex(dk, lt, .86); // tx: 아래쪽 색이 살짝 비치는 느낌의 글씨색(글자가 겹친 곳이 진해지지 않게 섞은 색)
  const w = wordText(), wd = w ? L(w) : ((S.word && S.word.text) || ''), ws = fitW(wd, 54, S.score ? 188 : 240);
  const live = S.live.slice().sort((a, b) => a - b), rn = n => ko ? R(n).ko : R(n).en.replace('-Catalunya', '');
  // 직관 경기는 3개까지 이름을 다 보여줌: 한 줄에 안 들어가면 두 줄로, 그래도 길면 글자를 줄임
  const LW = 142, lp = live.slice(0, 3).map(rn), more = live.length > 3 ? (ko ? ` 외 ${live.length - 3}` : ` +${live.length - 3}`) : '';
  const items = lp.map((x, i) => x + (i < lp.length - 1 ? ' ·' : more)), one = items.join(' ');
  const lines = px => items.reduce((n, x) => { const q = emW(x) * px * (ko ? 1 : .91); return n.w && n.w + q + px * .28 > LW ? { k: n.k + 1, w: q } : { k: n.k, w: n.w + (n.w ? px * .28 : 0) + q }; }, { k: 1, w: 0 }).k;
  let lpx = 13; while (lpx > 9.5 && lines(lpx) > 2) lpx -= .5;
  const lvHTML = !live.length ? null : emW(one) * 14 <= LW ? null : `<div style="font-size:${lpx}px;line-height:16px;font-weight:900;letter-spacing:-.04em;margin-top:3px">${items.map(x => `<span style="white-space:nowrap">${esc(x)}</span>`).join(' ')}</div>`;
  const lv = live.length ? one : (ko ? '내년엔 꼭 가자! 🛋' : 'Next year! 🛋');
  const cell = (a, b, two) => `<div style="min-width:0"><div style="font-size:11px;font-weight:700;opacity:.65;white-space:nowrap">${a}</div>${two || `<div style="font-size:${fitW(b, 18, 140)}px;line-height:22px;font-weight:900;letter-spacing:-.04em;margin-top:2px;white-space:nowrap">${esc(b)}</div>`}</div>`;
  const face = c => { const d = DRIVERS[c]; return `<div style="width:56px;text-align:center"><div style="width:50px;height:50px;margin:0 auto;border-radius:50%;overflow:hidden;position:relative;background:${(window.DRV_BG || {})[c] || '#eee'};box-shadow:0 0 0 2.5px ${ctOf(TEAMS[d.team])}"><img src="assets/chars-cut-w/${c}.webp?v=16" alt="" style="position:absolute;left:-7px;top:-4px;width:64px;height:64px;max-width:none"></div><div class="tw" style="font-weight:900;font-style:italic;font-size:${d.last.length > 8 ? 8 : 9.5}px;line-height:1.2;margin-top:6px;white-space:nowrap">${esc(d.last)}</div></div>`; };
  return `<div class="scard hero" style="background:${ik}"><div class="abs" style="left:14px;right:14px;top:14px;bottom:14px;border-radius:22px;overflow:hidden;background:${dk}">
    <div class="abs" style="left:0;right:0;top:0;height:354px;background:${lt};color:${tx};overflow:hidden">
      <div class="abs ab" style="left:0;right:-4px;top:102px;text-align:${D.n > 9 ? 'center' : 'right'};font-size:215px;line-height:.8;letter-spacing:-.05em;color:${ik};opacity:.22">${D.n}</div>
      <div class="heroch abs" style="left:33px;top:92px;width:266px;height:266px"><img src="assets/chars-left-w/${S.driver}.webp?v=16" alt="" style="width:100%;height:100%;display:block"></div>
      <div class="abs" style="left:20px;right:20px;top:18px;font-size:14px;font-weight:800;white-space:nowrap">${ko ? `${esc(nm())}의 2026은` : `${esc(nmPos())} 2026 was`}</div>
      <div class="abs" style="left:19px;top:36px;height:62px;display:flex;align-items:center;gap:7px;font-size:${ws}px;font-weight:900;letter-spacing:-.06em;white-space:nowrap">${esc(wd)}<span style="font-size:${Math.max(28, ws * .76)}px;letter-spacing:0">${wordEmoji()}</span>${S.score ? `<span class="ab" style="font-size:19px;line-height:1;letter-spacing:0;padding:7px 9px 6px;border-radius:9px;background:${ik};color:${ik === P.c1 ? 'var(--on)' : '#111'}">${S.score}<span style="font-size:11px;opacity:.75">/10</span></span>` : ''}</div></div>
    <div class="abs" style="left:18px;right:18px;top:370px">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:11px 12px">
        ${cell(`${ko ? '나의 팬 유형' : 'My fan type'} ${ft || ''}`, L(F))}${cell(ko ? '챙겨 본 경기' : 'Races watched', `${S.races} / 23${ko ? '경기' : ''}`)}
        ${cell(ko ? '베스트 레이스' : 'Best race', S.best.length ? raceName(R(S.best[0])) : '-')}${cell(`🎟 ${ko ? '직관' : 'Trackside'}${live.length ? (ko ? ` ${live.length}경기` : ` ${live.length}`) : ''}`, lv, lvHTML)}</div>
      <div style="font-size:11px;font-weight:700;opacity:.65;margin:14px 0 8px">${ko ? '올해의 드라이버 TOP 5' : 'My driver TOP 5'}</div>
      <div style="display:flex;justify-content:space-between">${S.top5.map(face).join('')}</div></div>
    <div class="abs" style="left:20px;right:20px;bottom:12px;display:flex;justify-content:space-between;font:700 9.5px SM,PT;letter-spacing:.08em;opacity:.6"><span>LAP OF 2026</span><span>${esc(D.last)} ${D.n}</span></div></div></div>`;
}

function buildCards() {
  const P = pal(), D = DRIVERS[S.driver], TM = TEAMS[S.team], ko = S.lang === 'ko';
  const ft = fanType(), F = FAN_TYPES[ft] || FAN_TYPES.LRAN, st = drvStats(S.driver);
  const cards = [heroCard()]; // 1 대표 카드
  const w = wordText(), wTxt = wordFull();

  // 2 나의 2026: 팀 · 드라이버 · 팬 유형(비율 포함)
  const lightLogo = ['mercedes', 'mclaren', 'rb'].includes(S.team);
  cards.push(`<div class="scard" style="background:var(--c3)">
    <div class="abs" style="left:0;right:0;top:0;height:190px;background:var(--c1)"></div>
    <div class="abs ab" style="right:-8px;top:82px;font-size:120px;line-height:.8;color:var(--c3)">${D.n}</div>
    <div class="abs clab" style="left:20px;top:22px;color:var(--on)">${ko ? `${esc(nm())}의 2026` : `${esc(nmPos().toUpperCase())} 2026`}</div>
    <div class="abs" style="left:20px;top:46px;width:180px;color:var(--on)">
      <img src="${logo(S.team)}" alt="" style="display:block;height:40px;max-width:120px;object-fit:contain;object-position:left center;${lightLogo ? 'filter:brightness(0)' : ''}">
      <div class="ab" style="font-size:22px;line-height:1;margin-top:8px">${esc(TM.en.toUpperCase())}</div>
      <div style="font-size:10.5px;font-weight:800;line-height:1.45;margin-top:6px">${ko ? `컨스트럭터 ${TM.pos}위 · ${TM.pts}점` : `Constructors P${TM.pos} · ${TM.pts} pts`}<br>${ko ? `팬 ${fmtFol(TM.fol)}명과 함께` : `with ${fmtFol(TM.fol)} fans`}</div></div>
    <div class="abs" style="left:20px;right:20px;top:204px;display:flex;align-items:flex-end;justify-content:space-between;gap:10px">
      <div class="tw" style="font-weight:900;font-style:italic;font-size:24px;line-height:.95;min-width:0">${esc(D.en.split(' ')[0].toUpperCase())}<br><span style="color:var(--ct)">${esc(D.last)}</span></div>${(t => t ? `<div style="flex:none;width:48%;font-size:${ko ? 10.5 : 9.5}px;font-weight:700;line-height:1.4;opacity:.85;word-break:keep-all;text-align:right;padding-bottom:1px">${esc(t)}</div>` : '')((ko ? window.DRV_SHORT : window.DRV_SHORT_EN)?.[S.driver])}</div>
    <div class="abs" style="left:20px;right:20px;top:262px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center">
      ${[['P' + st.pos, ko ? '최종 순위' : 'Final'], [st.pts, ko ? '포인트' : 'Points'], [st.w, ko ? '우승' : 'Wins'], [st.pod, ko ? '포디움' : 'Podiums']].map(([a, b]) => `<div style="background:rgba(255,255,255,.08);border-radius:10px;padding:7px 0"><div class="ab" style="font-size:17px;color:var(--ct)">${a}</div><div style="font-size:9px;font-weight:700;opacity:.7;margin-top:3px">${b}</div></div>`).join('')}</div>
    <div class="abs" style="left:14px;right:14px;top:318px;bottom:44px;border-radius:18px;background:#fff;color:#111;overflow:hidden">
      <div class="abs" style="left:10px;top:10px;width:108px;height:140px;border-radius:12px;background:#f0f0f3"><div class="abs" style="left:4px;top:6px;width:100px;height:128px">${charSVG(F.ch, inkOf(P))}</div></div>
      <div class="abs" style="left:132px;right:14px;top:14px">
        <div class="sm" style="font-size:9px;font-weight:700;color:#888">${ko ? '나의 팬 유형' : 'MY FAN TYPE'}</div>
        <div class="ab" style="font-size:26px;color:var(--ink);margin-top:4px;letter-spacing:.02em">${ft || ''}</div>
        <div style="font-size:19px;font-weight:900;letter-spacing:-.04em;line-height:1.15;margin-top:4px;word-break:keep-all">${esc(L(F))}</div>
        <div style="font-size:10.5px;font-weight:600;color:#666;margin-top:6px;line-height:1.4;word-break:keep-all">${esc(ko ? F.dko : F.den)}</div></div>
      <div class="abs" style="left:14px;right:14px;top:162px">${fanBarsHTML()}</div>
      <div class="abs" style="left:0;right:0;bottom:8px;text-align:center;font-size:8.5px;font-weight:600;color:#999">${ko ? '설문 답변 기준으로 계산했어요' : 'Calculated from your answers'}</div></div>
    ${cardFoot()}</div>`);

  // 3 나의 레이스: 본 경기 · 새벽 · 베스트 TOP3 · 직관 · 드라이버 TOP5
  const bestRow = (rn, i) => { const r = R(rn), ln = raceLine(rn); return `<div style="display:flex;gap:10px;align-items:center;padding:7px 0;border-top:1px solid rgba(0,0,0,.15)"><b class="ab" style="font-size:22px;width:20px">${i + 1}</b><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:900;letter-spacing:-.03em">${esc(raceName(r))}</div><div class="sm" style="font-size:8.5px;opacity:.7;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${ln.map(x => x.team ? `${esc(TM.en.toUpperCase())} +${x.pts}` : `${esc(x.who)} ${esc(x.p)}${x.pts ? ' +' + x.pts : ''}`).join(' · ')}</div></div></div>`; };
  const chip5 = (c, i) => { const d = DRIVERS[c], tm = TEAMS[d.team]; return `<div style="flex:1;min-width:0;border-radius:10px;background:${tm.c1};color:${tm.on};padding:7px 6px 8px;${i === 0 ? 'box-shadow:0 0 0 2.5px #111' : ''}"><div class="sm" style="font-size:8px;font-weight:700;opacity:.85">#${i + 1}</div><div class="ab" style="font-size:26px;line-height:1;margin-top:3px">${d.n}</div><div class="tw" style="font-weight:900;font-style:italic;font-size:${d.last.length > 8 ? 7.5 : 9.5}px;letter-spacing:-.02em;margin-top:5px;white-space:nowrap;overflow:hidden">${esc(d.last)}</div></div>`; };
  cards.push(`<div class="scard" style="background:var(--c2);color:#111">
    <div class="abs" style="right:-50px;top:-50px;width:200px;height:200px;border-radius:50%;overflow:hidden;background:${(window.DRV_BG || {})[(S.top5 && S.top5[0]) || S.driver] || '#eee'}"><img alt="" src="assets/chars-left-w/${(S.top5 && S.top5[0]) || S.driver}.webp?v=16" style="position:absolute;left:14px;top:60px;width:148px;height:148px;max-width:none"></div>
    <div class="abs clab" style="left:20px;top:24px;">${ko ? '나의 레이스' : 'MY RACES'}</div>
    <div class="abs" style="left:20px;top:50px"><div class="ab" style="font-size:80px;line-height:.85">${S.races}<span style="font-size:24px">/23</span></div><div style="font-size:12.5px;font-weight:800;margin-top:6px">${ko ? `경기를 챙겨 봤어요 · 새벽 ${S.dawn}/${DAWN.length}번 버팀 🌙` : `races watched · ${S.dawn} late nights 🌙`}</div></div>
    <div class="abs" style="left:20px;right:20px;top:164px"><div style="font:700 10px SM,PT;letter-spacing:.1em;margin-bottom:5px">${ko ? '베스트 레이스 TOP 3' : 'BEST RACES'}</div>${S.best.map(bestRow).join('')}</div>
    <div class="abs" style="left:14px;right:14px;top:${S.live.length > 1 ? 326 : 350}px;display:flex;flex-direction:column;gap:${S.live.length > 1 ? 10 : 14}px">
    <div style="border-radius:14px;background:var(--c3);color:#fff;padding:11px 14px">
      <div style="font:700 9.5px SM,PT;letter-spacing:.1em;opacity:.7">🎟 ${ko ? '직관' : 'TRACKSIDE'}</div>
      ${S.live.length ? S.live.slice(0, 3).map(rn => { const ln = raceLine(rn); return `<div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-top:6px"><b style="font-size:14px;font-weight:900;letter-spacing:-.03em;white-space:nowrap">${esc(raceName(R(rn)))}</b><span class="sm" style="font-size:8.5px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${ln.map(x => x.team ? `${esc(TM.en.toUpperCase())} +${x.pts}` : `${esc(x.who)} ${esc(x.p)}${x.pts ? ' +' + x.pts : ''}`).join(' · ')}</span></div>`; }).join('') + (S.live.length > 3 ? `<div style="font-size:11px;opacity:.6;margin-top:4px">+${S.live.length - 3}</div>` : '') : `<div style="font-size:14px;font-weight:900;margin-top:5px">${ko ? '올해는 소파에서 🛋 내년엔 직관 가자!' : 'From the sofa 🛋 Trackside next year!'}</div>`}</div>
    <div style="display:flex;align-items:center;gap:8px;border-radius:12px;background:rgba(255,255,255,.55);padding:7px 12px"><span style="font-size:15px">⏱</span><span style="font:700 9.5px SM,PT;letter-spacing:.06em;flex:1;min-width:0">${fanType() === 'FULL' ? (ko ? '총 시청' : 'WATCHED') : isHL() ? (ko ? '하이라이트 시청 (약)' : 'HIGHLIGHTS WATCHED (EST.)') : (ko ? '레이스 + 퀄리파잉 시청' : 'RACES + QUALI WATCHED')}</span><span class="sumhrs" style="white-space:nowrap">${hmHTML(watchMins())}</span>${fanType() === 'FULL' ? `<span style="font:700 9.5px SM,PT;white-space:nowrap">🔥 ${fmtHM(fullMins())}</span>` : ''}</div>
    <div><div style="font:700 10px SM,PT;letter-spacing:.1em;margin:0 6px 8px">${ko ? '올해의 드라이버 TOP 5' : 'MY DRIVER TOP 5'}</div><div style="display:flex;gap:6px">${S.top5.map(chip5).join('')}</div></div></div>
    ${cardFoot(true)}</div>`);

  // 4 나의 순간: 기쁜·슬픈 · 오버테이크 · 라디오 · 2027
  const hm = momentData('happy') || {}, sm = momentData('sad') || {};
  const ov = S.overtake && S.overtake.id ? OVERTAKES.find(o => o.id === S.overtake.id) : null;
  const rd = radioData() || {}, rdD = DRIVERS[rd.d] || D, q = rd.q || '', hq = /[가-힣]/.test(q);
  const mBox = (k, m, em, bg) => `<div style="flex:1;border-radius:14px;background:${bg};overflow:hidden;display:flex;flex-direction:column;min-width:0"><div data-photo="${k}" style="height:72px;display:grid;place-items:center;font-size:30px;background:rgba(0,0,0,.12)">${em}</div><div style="padding:8px 10px"><div class="sm" style="font-size:8px;opacity:.65;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(m.when || '')}</div><div style="font-size:11.5px;font-weight:800;line-height:1.35;margin-top:3px;word-break:keep-all;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${esc(m.what || '')}</div></div></div>`;
  cards.push(`<div class="scard" style="background:#141418">
    <div class="abs" style="inset:0;background:radial-gradient(circle at 90% 10%,${P.c1}55,transparent 45%),radial-gradient(circle at 0% 100%,${P.c2}44,transparent 50%)"></div>
    <div class="abs clab" style="left:20px;top:24px;">${ko ? '나의 순간들' : 'MY MOMENTS'}</div>
    <div class="abs" style="left:14px;right:14px;top:50px;height:164px;display:flex;gap:8px">${mBox('happy', hm, '😆', P.c1 + ';color:' + P.on)}${mBox('sad', sm, '💔', '#fff;color:#111')}</div>
    <div class="abs" style="left:14px;right:14px;top:222px;border-radius:14px;background:rgba(255,255,255,.08);padding:9px 14px">
      <div class="sm" style="font-size:8.5px;opacity:.6">🏎 ${ko ? '올해의 오버테이크' : 'OVERTAKE OF MY YEAR'}</div>
      <div style="font-size:13.5px;font-weight:900;margin-top:4px;line-height:1.3;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${ov ? `${esc(DRIVERS[ov.d].last)} · ${esc(ko ? ov.tko : ov.ten)}` : esc(S.overtake ? S.overtake.text : '')}</div>${ov ? `<div style="font-size:10.5px;font-weight:600;opacity:.6;margin-top:2px">${esc(L(ov))}</div>` : ''}</div>
    <div class="abs" style="left:14px;right:14px;top:296px;height:132px;background:rgba(10,10,12,.95);border-top:4px solid ${TEAMS[rdD.team].c1};padding:10px 14px;display:flex;flex-direction:column">
      <div style="display:flex;justify-content:space-between;font-family:TW;font-weight:900;font-style:italic;font-size:17px;line-height:.9"><span style="color:${ctOf(TEAMS[rdD.team])}">${rdD.n}</span><span><span style="color:${ctOf(TEAMS[rdD.team])}">${esc(rdD.last)}</span> RADIO</span></div>
      <div class="${hq ? '' : 'tw'}" style="font-size:${q.length > 110 ? 11 : q.length > 60 ? 12.5 : 15}px;font-weight:900;margin-top:8px;line-height:1.2;${hq ? '' : 'text-transform:uppercase;'}flex:1;overflow:hidden">"${esc(q)}"</div>
      ${ko && rd.ko ? `<div style="font-size:10.5px;font-weight:700;opacity:.8;margin:4px 0 3px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">"${esc(rd.ko)}"</div>` : ''}<div class="sm" style="font-size:8px;opacity:.55;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(L(rd.who))}</div></div>
    <div class="abs" style="left:14px;right:14px;top:436px;height:154px;border-radius:14px;background:#fff;color:#111;overflow:hidden;display:flex;flex-direction:column">
      <div style="display:flex;align-items:baseline;gap:8px;padding:9px 14px 8px;background:var(--c1);color:var(--on)"><span class="sm" style="font-size:8.5px;font-weight:700;opacity:.8;flex:none">${ko ? '2026 한 단어' : '2026 IN ONE WORD'}</span><b style="font-size:${wTxt.length > 10 ? 14 : 18}px;font-weight:900;letter-spacing:-.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0">${esc(wTxt)}</b>${S.score ? `<span style="flex:none;align-self:center;display:flex;align-items:center;gap:6px"><i style="display:block;width:54px;height:6px;border-radius:3px;background:rgba(127,127,127,.35);overflow:hidden"><b style="display:block;height:100%;width:${S.score * 10}%;background:currentColor;border-radius:3px"></b></i><b class="ab" style="font-size:15px">${S.score}<small style="font-size:9px;opacity:.7">/10</small></b></span>` : ''}</div>
      <div style="padding:9px 14px 10px;display:flex;flex-direction:column;flex:1;min-height:0">
      <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:11px;font-weight:900">📻 ${esc(nm())} → <span style="color:var(--ink)">2027</span></b>${wave(12, P.c1).replace('class="wave"', 'class="wave" style="max-width:46px;color:' + inkOf(P) + '"')}</div>
      <div style="font-size:${Math.min(15, fitPx(S.msg, 15))}px;font-weight:800;line-height:1.35;word-break:keep-all;margin-top:6px;flex:1;overflow:hidden">${esc(S.msg || '')}</div></div></div>
    ${cardFoot()}</div>`);
  return cards;
}
window.buildCards = buildCards;

/* ---------- 요약 화면 ---------- */
window.renderSummary = function () {
  const ko = S.lang === 'ko', cards = buildCards();
  const v = h(`<section class="view" id="summary">
    <div class="sumtop"><button id="replay">▶ ${ko ? '리캡 다시 보기' : 'Replay recap'}</button><b>${ko ? '나의 2026 카드' : 'My 2026 cards'}</b><button id="home" aria-label="home">⌂</button></div>
    <div class="cards">${cards.map(c => `<div class="cardwrap"><div class="cardbox">${c}</div></div>`).join('')}</div>
    <div class="cardnav"><button class="rbtn" id="cp" aria-label="previous">←</button><div class="dots">${cards.map(() => '<i></i>').join('')}</div><button class="rbtn" id="cn" aria-label="next">→</button></div>
    <div class="editbar"></div>
    <div class="qfoot" style="padding-top:6px"><button class="cta" id="toSave">${ko ? '저장하고 공유하기 ↓' : 'Save & share ↓'}</button></div></section>`);
  app.appendChild(v);
  const box = $('.cards', v), wraps = $$('.cardwrap', v), dots = $$('.dots i', v), eb = $('.editbar', v);
  fillPhotos(v);
  function fit() {
    const r = box.getBoundingClientRect(), s = Math.min((r.width - 28) / 360, (r.height - 12) / 640);
    $$('.cardbox', v).forEach(b => { b.style.width = 360 * s + 'px'; b.style.height = 640 * s + 'px'; b.firstElementChild.style.transform = `scale(${s})`; });
  }
  let cur = Math.min(S.card || 0, cards.length - 1);
  function mark(i) {
    cur = i; S.card = i; save();
    wraps.forEach((w, k) => w.classList.toggle('off', k !== i));
    dots.forEach((d, k) => d.classList.toggle('d', k === i));
    $('#cp', v).disabled = i === 0; $('#cn', v).disabled = i === cards.length - 1;
    eb.innerHTML = `<span>✎ ${ko ? '수정' : 'Edit'}</span>` + SUM_EDIT[i].map(([q, lb]) => `<button class="chip" data-q="${q}">${esc(L(lb))}</button>`).join('');
    $$('[data-q]', eb).forEach(b => b.onclick = () => window.editQ(+b.dataset.q));
  }
  const goCard = (i, smooth = true) => { i = Math.max(0, Math.min(cards.length - 1, i)); box.scrollTo({ left: i * box.clientWidth, behavior: smooth ? 'smooth' : 'auto' }); mark(i); };
  let tmo; box.onscroll = () => { clearTimeout(tmo); tmo = setTimeout(() => { const i = Math.round(box.scrollLeft / box.clientWidth); if (i !== cur) mark(i); }, 60); };
  $('#cp', v).onclick = () => goCard(cur - 1); $('#cn', v).onclick = () => goCard(cur + 1);
  $('#replay', v).onclick = () => { audioCtx(); sfx.rev(); go('story'); }; // 처음 시작할 때와 같은 소리
  $('#home', v).onclick = () => go('cover');
  $('#toSave', v).onclick = () => go('save');
  mark(cur); fit(); requestAnimationFrame(() => goCard(cur, false)); playHero(v);
  // 카드마다 수정 버튼 줄 수가 달라 남은 높이가 바뀜 → 그때마다 다시 맞춤
  if (window.ResizeObserver) new ResizeObserver(() => { if (v.isConnected) fit(); }).observe(box);
  const onR = () => { if (S.step !== 'summary') return removeEventListener('resize', onR); fit(); goCard(cur, false); };
  addEventListener('resize', onR);
};

/* ---------- 이미지 만들기 ---------- */
let fontCSS = null;
async function fontEmbed(node) {
  if (fontCSS == null) { try { fontCSS = await htmlToImage.getFontEmbedCSS(node); } catch (e) { fontCSS = ''; } }
  return fontCSS;
}
function stageHost() {
  let host = $('#render-host');
  if (!host) { host = h('<div id="render-host" style="position:fixed;left:-10000px;top:0;width:360px;height:640px;overflow:hidden;pointer-events:none"></div>'); app.appendChild(host); }
  host.innerHTML = ''; return host;
}
const waitImgs = el => Promise.all($$('img', el).map(i => i.complete && i.naturalWidth ? 0 : (i.decode ? i.decode().catch(() => 0) : new Promise(r => { i.onload = i.onerror = r; }))));
async function snap(node, ratio) {
  const opt = { pixelRatio: ratio, width: 360, height: 640, cacheBust: false, fontEmbedCSS: await fontEmbed(node), skipAutoScale: true };
  await htmlToImage.toCanvas(node, opt).catch(() => 0); // iOS Safari는 첫 번째 렌더에서 이미지가 빠지는 경우가 있어 한 번 더 그림
  return htmlToImage.toCanvas(node, opt);
}
async function cardCanvas(i, ratio = 3) {
  const host = stageHost(); host.innerHTML = buildCards()[i]; const el = host.firstElementChild;
  await fillPhotos(host); await waitImgs(host); await document.fonts.ready;
  return snap(el, ratio);
}
async function slideCanvas(sd, ratio = 2) {
  const host = stageHost(); const el = h(sd.html()); el.classList.add('play', 'still'); host.appendChild(el);
  if (sd.play) sd.play(el, true);
  if (sd.scratch) $$('.scratch', el).forEach(c => setupScratch(el, c, () => {}, true));
  const ts = $('#toSum', el); if (ts) ts.remove();
  $$('.hint', el).forEach(x => x.remove());
  await fillPhotos(el); await waitImgs(el); await document.fonts.ready;
  return snap(el, ratio);
}
const toBlob = (cv, type = 'image/png', q) => new Promise(r => cv.toBlob(r, type, q));

/* ---------- 저장·공유 도우미 ---------- */
const isTouch = () => matchMedia('(pointer:coarse)').matches;
const canShareFiles = files => { try { return isTouch() && !!navigator.canShare && navigator.canShare({ files }); } catch (e) { return false; } };
async function shareOrDownload(files, mode = 'save') {
  if (mode === 'share' && canShareFiles(files)) {
    try { await navigator.share({ files }); return true; } catch (e) { if (e.name === 'AbortError') return false; }
  }
  for (const f of files) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
    // 폰에서 '데이터로 다운로드할까요?' 창을 늦게 눌러도 파일이 깨지지 않게 주소를 바로 지우지 않음
    setTimeout(() => URL.revokeObjectURL(a.href), 600000); await new Promise(r => setTimeout(r, 350));
  }
  return true;
}
function overlay(html) { const o = h(`<div class="preview">${html}</div>`); app.appendChild(o); return o; }
function progressOverlay(title) {
  const o = overlay(`<p style="font-size:15px;font-weight:800;color:#fff">${esc(title)}</p><div class="prog"><i></i></div><p class="pmsg"></p>`);
  return { set(f, msg) { $('.prog i', o).style.width = Math.round(f * 100) + '%'; if (msg != null) $('.pmsg', o).textContent = msg; }, close() { o.remove(); }, el: o };
}
async function resultOverlay(files, kind) {
  const ko = S.lang === 'ko', multi = isTouch() && files.length > 1 && kind !== 'video';
  const urls = (IN_APP || multi) && kind !== 'video' ? await Promise.all(files.map(f => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(f); }))) : files.map(f => URL.createObjectURL(f));
  const media = kind === 'video' ? `<video src="${urls[0]}" controls playsinline autoplay loop style="max-height:62%"></video>`
    : `<div class="pvlist">${urls.map(u => `<img src="${u}" alt="">`).join('')}</div>`;
  const o = overlay(`${media}
    <p>${kind === 'video' ? (ko ? '영상이 준비됐어요' : 'Your video is ready') : (ko ? (files.length > 1 ? `카드 ${files.length}장이 준비됐어요` : '카드가 준비됐어요') : 'Your card is ready')}${multi ? `<br><b style="display:inline-block;margin-top:6px;font-size:14px">${ko ? '👆 이미지를 하나씩 길게 눌러 저장하세요' : '👆 Long-press each image to save'}</b>` : isTouch() && kind !== 'video' ? `<br><small style="opacity:.7">${ko ? (IN_APP ? '이미지를 길게 눌러 저장해 보세요' : '안 되면 이미지를 길게 눌러 저장하세요') : 'Or long-press an image to save'}</small>` : ''}</p>${inAppBanner()}
    <div style="display:flex;gap:8px;width:100%;max-width:340px"><button class="cta ghost" id="pvx" style="flex:none;width:96px">${ko ? '닫기' : 'Close'}</button><button class="cta" id="pvs"${multi ? ' hidden' : ''}>${ko ? '저장 ↓' : 'Save ↓'}</button>${canShareFiles(files) ? `<button class="cta ghost" id="pvsh" style="flex:none;width:96px">${ko ? '공유' : 'Share'}</button>` : ''}</div>`);
  $('#pvx', o).onclick = () => { urls.forEach(u => u.startsWith('blob:') && URL.revokeObjectURL(u)); o.remove(); };
  if (multi) $('#pvx', o).style.flex = '1';
  $('#pvs', o).onclick = async () => { await shareOrDownload(files, 'save'); if (isTouch()) { const t = $('p', o); if (t && !$('.dlnote', o)) t.insertAdjacentHTML('beforeend', `<br><small class="dlnote" style="opacity:.8">${ko ? '📥 다운로드 폴더에 저장돼요. 갤러리 앱에서도 볼 수 있어요' : '📥 Saved to Downloads'}</small>`); } };
  const sh = $('#pvsh', o); if (sh) sh.onclick = () => shareOrDownload(files, 'share');
  wireInApp(o);
  if (IN_APP) { $('#pvs', o).remove(); if (sh) sh.remove(); }
  sfx.chime();
}

/* ---------- 영상: 리캡 애니메이션을 그대로 한 장면씩 찍기 ---------- */
// 가상 시계로 타이머·CSS 애니메이션을 정확한 시점에 멈춰 세우고 찍어서, 폰 성능과 상관없이 매끄럽게 나옴
const VFPS = 15;
function slideVideoLen(sd) {
  if (sd.scratch) return 5.6;
  if (sd.radio) { const rd = radioData() || {}; return Math.min(15, 2.6 + 1.1 + ((rd.q || '').length + 2) * .045 + 4.0); }
  if (sd.pack) return 1.2 + .9 + 4 * (2.7 + .42) + 3.4 + .35 + 4.6;
  if (sd.outro) return 4.4;
  return Math.max(3.2, (sd.dur || 4000) / 1000 * .8);
}
async function captureStory(pr, onFrame) {
  const slides = buildSlides(), lens = slides.map(slideVideoLen), total = lens.reduce((a, b) => a + b, 0);
  const host = stageHost(); const fcss = (await fontEmbed(app)) + '\n*{animation:none!important;transition:none!important;caret-color:transparent}';
  const opt = { pixelRatio: 2, width: 360, height: 640, cacheBust: false, fontEmbedCSS: fcss, skipAutoScale: true,
    // 안 보이는(투명) 요소는 통째로 건너뛰어서 찍는 시간을 줄임
    filter: n => { if (n.nodeType !== 1) return true; const cs = getComputedStyle(n); return !(cs.opacity === '0' || cs.display === 'none' || cs.visibility === 'hidden'); } };
  const real = { st: window.setTimeout, ct: window.clearTimeout, si: window.setInterval, ci: window.clearInterval, raf: window.requestAnimationFrame, caf: window.cancelAnimationFrame };
  let vt = 0, tid = 1; const timers = new Map(); let fired = false;
  const fake = {
    setTimeout: (fn, ms = 0) => { const id = tid++; timers.set(id, { t: vt + Math.max(0, +ms || 0), fn }); return id; },
    clearTimeout: id => { timers.delete(id); },
    setInterval: (fn, ms = 0) => { const id = tid++; const iv = Math.max(10, +ms || 0); timers.set(id, { t: vt + iv, fn, iv }); return id; },
    clearInterval: id => { timers.delete(id); },
    requestAnimationFrame: fn => fake.setTimeout(() => fn(vt), 16),
    cancelAnimationFrame: id => { timers.delete(id); }
  };
  const install = () => Object.assign(window, fake);
  const restore = () => { window.setTimeout = real.st; window.clearTimeout = real.ct; window.setInterval = real.si; window.clearInterval = real.ci; window.requestAnimationFrame = real.raf; window.cancelAnimationFrame = real.caf; };
  const seen = new Map();
  const scan = () => { for (const a of host.getAnimations({ subtree: true })) if (!seen.has(a)) { seen.set(a, vt); a.pause(); } };
  const advance = to => {
    for (;;) {
      let best = null; for (const [id, x] of timers) if (x.t <= to && (!best || x.t < best[1].t)) best = [id, x];
      if (!best) break; const [id, x] = best; vt = x.t; if (x.iv) x.t += x.iv; else timers.delete(id);
      fired = true; try { x.fn(); } catch (e) { console.error(e); } scan();
    }
    vt = to; scan();
    let moving = 0;
    for (const [a, st] of seen) { if (!a.effect) continue; const tl = a.effect.getComputedTiming(); const local = Math.max(0, vt - st); a.currentTime = local; if (tl.endTime === Infinity) moving = moving || 1; else if (local < tl.endTime + 40) moving = 2; }
    return moving;
  };
  const wasMute = S.mute; S.mute = true; window.VIDEO_MODE = true;
  let base = 0, frameNo = 0, last = null;
  try {
    for (let k = 0; k < slides.length; k++) {
      const sd = slides[k], len = lens[k] * 1000;
      timers.clear(); seen.clear(); vt = 0; host.innerHTML = '';
      install();
      const el = h(sd.html()); host.appendChild(el);
      $$('.hint', el).forEach(x => x.remove()); const ts = $('#toSum', el); if (ts) ts.remove();
      getComputedStyle(el).opacity; el.classList.add('play');
      if (sd.play) sd.play(el, false);
      if (sd.scratch) {
        const cards = $$('.scratch', el);
        cards.forEach(c => { const cv = $('canvas', c); if (cv) cv.remove(); c.insertAdjacentHTML('beforeend', '<div class="vcover"><span>SCRATCH ★ SCRATCH</span></div>'); });
        setTimeout(() => $('.vcover', cards[0]).classList.add('off'), 1300);
        if (cards[1]) { setTimeout(() => cards[1].classList.add('in'), 2300); setTimeout(() => $('.vcover', cards[1]).classList.add('off'), 3500); }
      }
      restore();
      await fillPhotos(el); await waitImgs(el);
      install(); scan(); restore();
      const n = Math.round(len / 1000 * VFPS);
      for (let i = 0; i < n; i++) {
        fired = false; install(); const moving = advance(i * 1000 / VFPS); restore();
        if (!last || moving === 2 || fired || i === 0 || (moving === 1 && i % 3 === 0)) { window.H2I_SLIM = true; window.H2I_SLIM_ROOT = el; try { last = await htmlToImage.toCanvas(el, opt); } finally { window.H2I_SLIM = false; } }
        await onFrame(last, frameNo++, k, slides.length, base + i / VFPS, total);
      }
      base += len / 1000;
    }
  } finally { restore(); S.mute = wasMute; window.VIDEO_MODE = false; host.innerHTML = ''; }
  return { total: base, slides, lens };
}

/* ---------- 영상: WebCodecs로 표준 MP4(H.264 + AAC) 직접 만들기 ---------- */
// 갤럭시 갤러리·아이폰 사진·X 업로드에서 모두 열리는 일반 MP4. 실시간 녹화가 아니라 빠름.
async function canWebCodecs(withAudio) {
  try {
    if (!window.VideoEncoder || !window.VideoFrame || !window.Mp4Muxer) return false;
    const v = await VideoEncoder.isConfigSupported({ codec: 'avc1.42002a', width: 720, height: 1280, bitrate: 5e6, framerate: 30 });
    if (!v.supported) return false;
    if (withAudio) { if (!window.AudioEncoder) return false; for (const [codec, mux, sr] of [['mp4a.40.2', 'aac', 44100], ['opus', 'opus', 48000]]) { const a = await AudioEncoder.isConfigSupported({ codec, sampleRate: sr, numberOfChannels: 2, bitrate: 128000 }); if (a.supported) return { codec, mux, sr }; } return false; }
    return true;
  } catch (e) { return false; }
}
async function renderAudio(total, radioAt, sr = 44100) {
  const oc = new OfflineAudioContext(2, Math.ceil(sr * total), sr);
  const blob = await idb.get('music');
  if (blob) {
    try {
      const buf = await oc.decodeAudioData(await blob.arrayBuffer());
      const src = oc.createBufferSource(), g = oc.createGain(); src.buffer = buf; src.loop = true;
      g.gain.setValueAtTime(.9, 0); g.gain.setValueAtTime(.9, Math.max(0, total - 1.6)); g.gain.linearRampToValueAtTime(0, total);
      src.connect(g).connect(oc.destination); src.start(0);
    } catch (e) { toast(S.lang === 'ko' ? '음악 파일을 읽지 못해 효과음만 넣을게요' : 'Could not read the music file'); }
  }
  const mix = oc.createGain(); mix.connect(oc.destination);
  radioAt.forEach(t => radioSfx(mix, t));
  return oc.startRendering();
}
async function makeVideoWC(withMusic, pr, ac) {
  const ko = S.lang === 'ko', W = 720, H = 1280;
  const target = new Mp4Muxer.ArrayBufferTarget();
  const muxer = new Mp4Muxer.Muxer({ target, video: { codec: 'avc', width: W, height: H, frameRate: VFPS }, audio: withMusic ? { codec: ac.mux, numberOfChannels: 2, sampleRate: ac.sr } : undefined, fastStart: 'in-memory', firstTimestampBehavior: 'offset' });
  let err = null;
  const ve = new VideoEncoder({ output: (c, m) => muxer.addVideoChunk(c, m), error: e => { err = e; } });
  ve.configure({ codec: 'avc1.42002a', width: W, height: H, bitrate: 5e6, framerate: VFPS, avc: { format: 'avc' } });
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  const radioAt = [];
  const res = await captureStory(pr, async (src, i, k, nSlides, t, total) => {
    if (err) throw err;
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.drawImage(src, 0, 0, W, H);
    const fr = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / VFPS), duration: Math.round(1e6 / VFPS) });
    ve.encode(fr, { keyFrame: i % (VFPS * 2) === 0 }); fr.close();
    if (ve.encodeQueueSize > 6) await new Promise(r => setTimeout(r, 0));
    if (i % 5 === 0) pr.set(Math.min(.9, t / total * .9), ko ? `리캡 장면 찍는 중 ${k + 1}/${nSlides} · 화면을 켜 두세요` : `Capturing scene ${k + 1}/${nSlides} · keep the screen on`);
  });
  await ve.flush(); ve.close();
  if (withMusic) {
    pr.set(.93, ko ? '소리 넣는 중…' : 'Adding sound…');
    let acc = 0; res.slides.forEach((sd, k) => { if (sd.radio) radioAt.push(acc + 2.6 + .05); acc += res.lens[k]; });
    const ab = await renderAudio(res.total, radioAt, ac.sr);
    const ae = new AudioEncoder({ output: (c, m) => muxer.addAudioChunk(c, m), error: e => { err = e; } });
    ae.configure({ codec: ac.codec, sampleRate: ac.sr, numberOfChannels: 2, bitrate: 128000 });
    const L0 = ab.getChannelData(0), R0 = ab.numberOfChannels > 1 ? ab.getChannelData(1) : L0, CH = 1024;
    for (let i = 0; i < ab.length; i += CH) {
      const len = Math.min(CH, ab.length - i), data = new Float32Array(len * 2);
      data.set(L0.subarray(i, i + len), 0); data.set(R0.subarray(i, i + len), len);
      const ad = new AudioData({ format: 'f32-planar', sampleRate: ac.sr, numberOfFrames: len, numberOfChannels: 2, timestamp: Math.round(i / ac.sr * 1e6), data });
      ae.encode(ad); ad.close();
    }
    await ae.flush(); ae.close();
  }
  if (err) throw err;
  muxer.finalize();
  return new File([target.buffer], `lap-of-2026${withMusic ? '' : '-nomusic'}.mp4`, { type: 'video/mp4' });
}
function videoDrawer(frames, starts, g, W, H) {
  const fade = .35;
  return tt => {
    let i = starts.findIndex((s, k) => tt >= s && tt < s + frames[k].len); if (i < 0) i = frames.length - 1;
    const f = frames[i], lt = tt - starts[i], z = 1;
    g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    const dr = (c, a, zz) => { g.globalAlpha = a; const w = W * zz, hh = H * zz; g.drawImage(c, (W - w) / 2, (H - hh) / 2, w, hh); };
    dr(f.cv, 1, z);
    if (lt < fade && i > 0) dr(frames[i - 1].cv, 1 - lt / fade, 1);
    g.globalAlpha = 1;
    const segW = (W - 40 - (frames.length - 1) * 4) / frames.length;
    frames.forEach((_, k) => { g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(20 + k * (segW + 4), 18, segW, 4); g.fillStyle = '#fff'; const fr = k < i ? 1 : k === i ? lt / f.len : 0; if (fr) g.fillRect(20 + k * (segW + 4), 18, segW * fr, 4); });
  };
}

/* ---------- 영상 만들기 ---------- */
function pickMime(withAudio) {
  const list = withAudio ? ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
    : ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
  return list.find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) || '';
}
async function makeVideo(withMusic) {
  const ko = S.lang === 'ko';
  if (!window.VideoEncoder && (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream)) { toast(ko ? '이 브라우저는 영상 저장을 지원하지 않아요' : 'Video export not supported here'); return; }
  const pr = progressOverlay(ko ? '영상 만드는 중… 🎬' : 'Making your video… 🎬');
  try {
    if (hasMusic) player.pause();
    const wc = await canWebCodecs(withMusic);
    if (wc) { const file = await makeVideoWC(withMusic, pr, wc); pr.close(); resultOverlay([file], 'video'); return; }
    const slides = buildSlides();
    const frames = [];
    for (let i = 0; i < slides.length; i++) { pr.set(i / slides.length * .4, ko ? `장면 준비 ${i + 1}/${slides.length}` : `Preparing ${i + 1}/${slides.length}`); frames.push({ cv: await slideCanvas(slides[i], 2), radio: !!slides[i].radio, len: slides[i].radio || slides[i].pack ? 3.4 : 2.6 }); }
    $('#render-host') && ($('#render-host').innerHTML = '');
    const W = 720, H = 1280, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
    const vstream = cv.captureStream(30);
    let ctx = null, dest = null, music = null, mg = null;
    if (withMusic) {
      ctx = audioCtx(); dest = ctx.createMediaStreamDestination();
      const blob = await idb.get('music');
      if (blob) { try { const buf = await ctx.decodeAudioData(await blob.arrayBuffer()); music = ctx.createBufferSource(); music.buffer = buf; music.loop = true; mg = ctx.createGain(); mg.gain.value = .9; music.connect(mg).connect(dest); } catch (e) { toast(ko ? '음악 파일을 읽지 못해 효과음만 넣을게요' : 'Could not read the music file'); } }
      dest.stream.getAudioTracks().forEach(t => vstream.addTrack(t));
    }
    const mime = pickMime(withMusic);
    const rec = new MediaRecorder(vstream, mime ? { mimeType: mime, videoBitsPerSecond: 6e6 } : undefined);
    const chunks = []; rec.ondataavailable = e => e.data.size && chunks.push(e.data);
    const stopped = new Promise(r => rec.onstop = r);
    const total = frames.reduce((a, f) => a + f.len, 0), fade = .35;
    const starts = []; frames.reduce((a, f) => (starts.push(a), a + f.len), 0);
    const drawAt = tt => {
      let i = starts.findIndex((s, k) => tt >= s && tt < s + frames[k].len); if (i < 0) i = frames.length - 1;
      const f = frames[i], lt = tt - starts[i], z = 1;
      g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      const dr = (c, a, zz) => { g.globalAlpha = a; const w = W * zz, hh = H * zz; g.drawImage(c, (W - w) / 2, (H - hh) / 2, w, hh); };
      dr(f.cv, 1, z);
      if (lt < fade && i > 0) dr(frames[i - 1].cv, 1 - lt / fade, 1);
      g.globalAlpha = 1;
      // 진행 바
      g.fillStyle = 'rgba(255,255,255,.3)'; const segW = (W - 40 - (frames.length - 1) * 4) / frames.length;
      frames.forEach((_, k) => { g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(20 + k * (segW + 4), 18, segW, 4); g.fillStyle = '#fff'; const fr = k < i ? 1 : k === i ? lt / f.len : 0; if (fr) g.fillRect(20 + k * (segW + 4), 18, segW * fr, 4); });
    };
    drawAt(0);
    rec.start(250);
    const t0 = performance.now() / 1000;
    if (music) { music.start(ctx.currentTime); mg.gain.setValueAtTime(.9, ctx.currentTime + total - 1.6); mg.gain.linearRampToValueAtTime(0, ctx.currentTime + total); }
    if (withMusic && ctx) frames.forEach((f, k) => { if (f.radio) radioSfx(dest, starts[k] + .2); });
    await new Promise(res => {
      const loop = () => {
        const tt = performance.now() / 1000 - t0; drawAt(Math.min(tt, total - .001)); pr.set(.4 + .6 * Math.min(1, tt / total), ko ? `녹화 중 ${Math.min(total, tt).toFixed(0)}초 / ${total.toFixed(0)}초 · 화면을 켜 두세요` : `Recording ${Math.min(total, tt).toFixed(0)}s / ${total.toFixed(0)}s · keep this screen on`);
        if (tt >= total) return res(); requestAnimationFrame(loop);
      }; loop();
    });
    rec.stop(); await stopped; if (music) try { music.stop(); } catch (e) {}
    vstream.getTracks().forEach(t => t.stop());
    const type = (rec.mimeType || mime || 'video/webm').split(';')[0], ext = type.includes('mp4') ? 'mp4' : 'webm';
    const file = new File([new Blob(chunks, { type })], `lap-of-2026${withMusic ? '' : '-nomusic'}.${ext}`, { type });
    pr.close(); resultOverlay([file], 'video');
    if (ext === 'webm') toast(ko ? 'webm 형식이에요. X에 올리려면 mp4로 바꿔야 할 수 있어요' : 'Saved as webm; X may need mp4');
  } catch (e) { console.error(e); pr.close(); toast(ko ? '영상 만들기에 실패했어요. 다시 시도해 주세요' : 'Video failed, please retry'); }
}

/* ---------- 저장 화면 ---------- */
// 리캡 장면 사진: 챕터 표지(tz)와 마지막 인사(outro)는 빼고 내용 있는 장면만
const storyScenes = () => buildSlides().filter(sd => !sd.tz && !sd.outro);
window.renderSave = function () {
  const ko = S.lang === 'ko', url = location.href.split('#')[0].split('?')[0];
  const v = h(`<section class="view" id="save">
    <div class="qtop"><button class="rbtn" id="back" aria-label="back">←</button><div style="flex:1;color:#fff;font:700 12px SM,PT;letter-spacing:.08em">SAVE &amp; SHARE</div></div>
    <div class="qhead"><h2>${ko ? '나의 2026,\n어떻게 남길까요?' : 'How do you want\nto keep your 2026?'}</h2></div>
    <div class="qbody">
      ${inAppBanner()}
      <div class="savecard" style="background:var(--c1);color:var(--on)"><h4>🖼 ${ko ? `요약 카드 ${SUM_EDIT.length}장` : 'Summary cards'}</h4><p>${ko ? '1080×1920 PNG · 스토리에 바로 올리기 좋아요' : '1080×1920 PNG, story-ready'}</p>
        <div style="display:flex;gap:8px;margin-top:12px"><button class="cta" id="imgOne" style="background:#fff;color:#111;height:44px;font-size:14px">${ko ? `지금 카드 (${Math.min(S.card || 0, SUM_EDIT.length - 1) + 1}번)` : `Current card (#${Math.min(S.card || 0, SUM_EDIT.length - 1) + 1})`}</button><button class="cta" id="imgAll" style="background:var(--c3);color:#fff;height:44px;font-size:14px">${ko ? `${SUM_EDIT.length}장 전부` : `All ${SUM_EDIT.length}`}</button></div></div>
      <div class="savecard" style="background:var(--c2);color:#111"><h4>🎞 ${ko ? '리캡 장면 사진' : 'Recap scenes'}</h4><p>${ko ? `리캡 장면마다 한 장씩 · ${storyScenes().length}장 · 1080×1920 PNG` : `One image per recap scene · ${storyScenes().length} images · 1080×1920 PNG`}</p>
        <button class="cta" id="scenes" style="width:100%;flex:none;margin-top:12px;background:#111;color:#fff;height:46px;font-size:14px">${ko ? '장면 사진 만들기' : 'Make scene images'}</button></div>
      <div class="savecard" style="background:rgba(255,255,255,.08);color:#fff"><h4>🔗 ${ko ? '친구에게 사이트 공유' : 'Share the site'}</h4><p>${ko ? '친구도 자기만의 리캡을 만들 수 있어요' : 'Friends can make their own recap'}</p>
        <div class="field" style="margin-top:12px;height:auto;padding:10px 12px;font:400 11px SM,PT;word-break:break-all;opacity:.85">${esc(url)}</div>
        <div style="display:flex;gap:8px;margin-top:10px"><button class="cta" id="copy" style="height:44px;font-size:14px">${ko ? '링크 복사' : 'Copy link'}</button><button class="cta" id="xpost" style="height:44px;font-size:14px;background:#000;color:#fff;border:1px solid #444">${ko ? 'X에 올리기' : 'Post on X'}</button></div></div>
      <p class="sm" style="text-align:center;font-size:9px;color:var(--dim);margin:6px 0 4px;line-height:1.6">${ko ? '사진은 이 기기 안에서만 쓰이고 업로드되지 않아요.' : 'Photos never leave this device.'}</p>
    </div></section>`);
  app.appendChild(v); wireInApp(v);
  $('#back', v).onclick = () => go('summary');
  let busy = false;
  const guard = fn => async () => { if (busy) return; busy = true; try { await fn(); } finally { busy = false; } };
  $('#imgOne', v).onclick = guard(async () => {
    const pr = progressOverlay(ko ? '카드 만드는 중…' : 'Rendering…'); pr.set(.3);
    try { const i = Math.min(S.card || 0, SUM_EDIT.length - 1), cv = await cardCanvas(i, 3); const b = await toBlob(cv); pr.close(); resultOverlay([new File([b], `lap-of-2026-card${i + 1}.png`, { type: 'image/png' })], 'img'); }
    catch (e) { console.error(e); pr.close(); toast(ko ? '이미지 만들기에 실패했어요' : 'Image failed'); }
  });
  $('#imgAll', v).onclick = guard(async () => {
    const pr = progressOverlay(ko ? `카드 ${SUM_EDIT.length}장 만드는 중…` : `Rendering ${SUM_EDIT.length} cards…`), files = [], n = SUM_EDIT.length;
    try { for (let i = 0; i < n; i++) { pr.set(i / n, `${i + 1} / ${n}`); const b = await toBlob(await cardCanvas(i, 3)); files.push(new File([b], `lap-of-2026-card${i + 1}.png`, { type: 'image/png' })); } pr.close(); resultOverlay(files, 'img'); }
    catch (e) { console.error(e); pr.close(); toast(ko ? '이미지 만들기에 실패했어요' : 'Image failed'); }
  });
  $('#scenes', v).onclick = guard(async () => {
    const sc = storyScenes(), pr = progressOverlay(ko ? '장면 사진 만드는 중…' : 'Rendering scenes…'), files = [];
    try { for (let i = 0; i < sc.length; i++) { pr.set(i / sc.length, `${i + 1} / ${sc.length}`); const b = await toBlob(await slideCanvas(sc[i], 3)); files.push(new File([b], `lap-of-2026-scene${String(i + 1).padStart(2, '0')}.png`, { type: 'image/png' })); } pr.close(); resultOverlay(files, 'img'); }
    catch (e) { console.error(e); pr.close(); toast(ko ? '이미지 만들기에 실패했어요' : 'Image failed'); }
  });
  $('#copy', v).onclick = async () => { try { await navigator.clipboard.writeText(url); toast(ko ? '링크를 복사했어요 🔗' : 'Link copied 🔗'); } catch (e) { prompt(ko ? '이 링크를 복사하세요' : 'Copy this link', url); } };
  $('#xpost', v).onclick = () => {
    const txt = ko ? `나의 2026 F1 시즌 리캡 🏁 ${S.team ? L(TEAMS[S.team]) + ' · ' : ''}#LapOf2026` : `My 2026 F1 season recap 🏁 #LapOf2026`;
    open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(txt)}&url=${encodeURIComponent(url)}`, '_blank', 'noopener');
  };
};
