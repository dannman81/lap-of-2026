/* Lap of 2026 — 요약 카드, 저장(이미지·영상), 공유 */
'use strict';

/* ---------- 대표 카드 (360×640 기준) ---------- */
// 수정 버튼: 카드에 보이는 답 먼저, 리캡에만 나오는 답은 뒤에
const SUM_EDIT = [
  [1, { ko: '응원 드라이버', en: 'Driver' }], [13, { ko: '한 단어·점수', en: 'Word & score' }], [6, { ko: '베스트 레이스', en: 'Best races' }], [7, { ko: '직관', en: 'Live' }], [12, { ko: 'TOP 5', en: 'TOP 5' }],
  [4, { ko: '본 경기 수', en: 'Races' }], [0, { ko: '응원 팀', en: 'Team' }], [2, { ko: '팬 성향', en: 'Fan style' }], [3, { ko: '시청 방식', en: 'Watching' }], [5, { ko: '새벽 경기', en: 'Late nights' }],
  [8, { ko: '기쁜 순간', en: 'Happy' }], [9, { ko: '슬픈 순간', en: 'Sad' }], [10, { ko: '오버테이크', en: 'Overtake' }], [11, { ko: '팀 라디오', en: 'Radio' }], [14, { ko: '2027 무전', en: '2027 radio' }]
];

// 두 색 섞기 (a를 k만큼). 이미지 저장 때도 같은 색이 나오게 CSS color-mix 대신 직접 계산
const mixHex = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * k + parseInt(b.slice(i, i + 2), 16) * (1 - k)).toString(16).padStart(2, '0')).join('');
// 글자 폭 어림값(em): 한글 .9, 영문 대문자·숫자 .66, 소문자 .56, 띄어쓰기·점 .28
const emW = t => [...String(t)].reduce((n, c) => n + (/[ .,·'!:]/.test(c) ? .28 : /[A-Z0-9]/.test(c) ? .66 : c.charCodeAt(0) < 0x250 ? .56 : .9), 0);
const fitW = (t, max, w) => Math.min(max, Math.floor(w / Math.max(.1, emW(t)) * 10) / 10);

/* 위는 연한 팀 색 + 캐릭터, 아래는 어두운 팀 색 + 핵심 기록 */
function heroCard() {
  const H = 398, cs = 300; // 위 칸 높이, 캐릭터 크기
  const D = DRIVERS[S.driver], P = pal(), ko = S.lang === 'ko', ik = inkOf(P), mt = myTitle();
  const dk = mixHex(ik, '#0D0E13', .26), lt = mixHex(ik, '#FFFFFF', .2), tx = mixHex(dk, lt, .86); // tx: 아래쪽 색이 살짝 비치는 느낌의 글씨색(글자가 겹친 곳이 진해지지 않게 섞은 색)
  const w = wordText(), wd = w ? L(w) : ((S.word && S.word.text) || ''), ws = fitW(wd, 44, S.score ? 188 : 240);
  const live = S.live.slice().sort((a, b) => a - b), rn = n => ko ? R(n).ko : R(n).en.replace('-Catalunya', '');
  // 직관 경기는 3개까지 이름을 다 보여줌: 한 줄에 안 들어가면 두 줄로, 그래도 길면 글자를 줄임
  const LW = 142, lp = live.slice(0, 3).map(rn), more = live.length > 3 ? (ko ? ` 외 ${live.length - 3}` : ` +${live.length - 3}`) : '';
  const items = lp.map((x, i) => x + (i < lp.length - 1 ? ' ·' : more)), one = items.join(' ');
  const lines = px => items.reduce((n, x) => { const q = emW(x) * px * (ko ? 1 : .91); return n.w && n.w + q + px * .28 > LW ? { k: n.k + 1, w: q } : { k: n.k, w: n.w + (n.w ? px * .28 : 0) + q }; }, { k: 1, w: 0 }).k;
  let lpx = 13; while (lpx > 9.5 && lines(lpx) > 2) lpx -= .5;
  const lvHTML = !live.length ? null : emW(one) * 14 <= LW ? null : `<div style="font-size:${lpx}px;line-height:16px;font-weight:900;letter-spacing:${ko ? 0 : '-.04em'};margin-top:3px">${items.map(x => `<span style="white-space:nowrap">${esc(x)}</span>`).join(' ')}</div>`;
  const cell = (a, b, two) => `<div style="min-width:0"><div style="font-size:11px;font-weight:700;opacity:.65;white-space:nowrap">${a}</div>${two || `<div style="font-size:${fitW(b, 18, 140)}px;line-height:22px;font-weight:900;letter-spacing:-.01em;margin-top:2px;white-space:nowrap">${esc(b)}</div>`}</div>`;
  // 테두리는 box-shadow로 그리지 말 것: 아이폰(사파리)에서 이미지로 저장하면 그림자가 엉뚱한 자리에 찍힘
  const face = c => { const d = DRIVERS[c]; return `<div style="width:56px;text-align:center"><div style="width:55px;height:55px;margin:-2.5px auto;padding:2.5px;box-sizing:border-box;border-radius:50%;background:${ctOf(TEAMS[d.team])}"><div style="width:50px;height:50px;border-radius:50%;overflow:hidden;position:relative;background:${(window.DRV_BG || {})[c] || '#eee'}"><img src="assets/chars-cut-w/${c}.webp?v=16" alt="" style="position:absolute;left:-7px;top:-4px;width:64px;height:64px;max-width:none"></div></div><div class="tw" style="font-weight:900;font-style:italic;font-size:${d.last.length > 8 ? 8 : 9.5}px;line-height:1.2;margin-top:6px;white-space:nowrap">${esc(d.last)}</div></div>`; };
  return `<div class="scard hero" style="background:${ik}"><div class="abs" style="left:14px;right:14px;top:14px;bottom:14px;border-radius:22px;overflow:hidden;background:${dk}">
    <div class="abs" style="left:0;right:0;top:0;height:${H}px;background:${lt};color:${tx};overflow:hidden">
      <div class="abs ab" style="left:0;right:-4px;top:108px;text-align:${D.n > 9 ? 'center' : 'right'};font-size:225px;line-height:.8;letter-spacing:-.05em;color:${ik};opacity:.22">${D.n}</div>
      <div class="heroch abs" style="left:${166 - cs / 2}px;top:${H + 4 - cs}px;width:${cs}px;height:${cs}px"><img src="assets/chars-left-w/${S.driver}.webp?v=16" alt="" style="width:100%;height:100%;display:block"></div>
      <div class="abs" style="left:20px;right:20px;top:18px;font-size:14px;font-weight:800;white-space:nowrap">${ko ? `${esc(nm())}의 2026은` : `${esc(nmPos())} 2026 was`}</div>
      <div class="abs" style="left:19px;top:37px;height:54px;display:flex;align-items:center;gap:7px;font-size:${ws}px;font-weight:900;letter-spacing:-.06em;white-space:nowrap">${esc(wd)}<span style="font-size:${Math.max(28, ws * .76)}px;letter-spacing:0">${wordEmoji()}</span>${S.score ? `<span class="ab" style="font-size:19px;line-height:1;letter-spacing:0;padding:7px 9px 6px;border-radius:9px;background:${ik};color:${ik === P.c1 ? 'var(--on)' : '#111'}">${S.score}<span style="font-size:11px;opacity:.75">/10</span></span>` : ''}</div></div>
    <div class="abs" style="left:18px;right:18px;top:${H + 15}px">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:13px">
        ${cell(`${mt.e} ${ko ? '올해의 나는' : 'My fan type'}`, titleName(mt))}${live.length ? cell(`🎟 ${ko ? `직관 ${live.length}경기` : `Trackside ${live.length}`}`, one, lvHTML) : cell(ko ? '🏆 베스트 레이스' : '🏆 Best race', S.best.length ? raceName(R(S.best[0])).replace('-Catalunya', '') : '-')}</div>
      <div style="font-size:11px;font-weight:700;opacity:.65;margin-bottom:8px">${ko ? '올해의 드라이버 TOP 5' : 'My driver TOP 5'}</div>
      <div style="display:flex;justify-content:space-between">${S.top5.map(face).join('')}</div></div>
    <div class="abs" style="left:20px;right:20px;bottom:12px;display:flex;justify-content:space-between;font:700 9.5px SM,PT;letter-spacing:.08em;opacity:.6"><span>LAP OF 2026</span><span>${esc(D.last)} ${D.n}</span></div></div></div>`;
}

/* 뒷면: 앞면에 없는 나머지 기록(본 경기·시청 시간·새벽·베스트 3·순간·오버테이크·라디오·2027 무전) */
function heroBack() {
  const D = DRIVERS[S.driver], P = pal(), TM = TEAMS[S.team], ko = S.lang === 'ko', ik = inkOf(P), ft = fanType();
  const dk = mixHex(ik, '#0D0E13', .26);
  const box = 'rgba(255,255,255,.09)', on = ik === P.c1 ? P.on : '#111';
  // 시청 시간: 가장 가까운 반 시간으로. 하이라이트는 어림값이라 '약'
  const mins = ft === 'FULL' ? fullMins() : watchMins(), hrs = Math.round(mins / 30) / 2, hl = isHL();
  const hm = momentData('happy') || {}, sm = momentData('sad') || {}, ov = S.overtake && S.overtake.id ? OVERTAKES.find(o => o.id === S.overtake.id) : null;
  const rd = radioData() || {}, q = rd.q || '', ml = (S.msg || '').length, tight = ml > 28; // 2027 한마디가 길면 라디오를 줄여 자리를 만듦
  const clamp = n => `display:-webkit-box;-webkit-line-clamp:${n};-webkit-box-orient:vertical;overflow:hidden`;
  const lab = t => `<div style="font-size:10.5px;font-weight:700;opacity:.65;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t}</div>`;
  const pan = (inner, st = '') => `<div style="border-radius:13px;background:${box};padding:9px 12px 10px;min-width:0;${st}">${inner}</div>`;
  const stat = (t, n, u) => pan(`${lab(t)}<div style="font-size:18px;line-height:22px;font-weight:900;letter-spacing:-.03em;margin-top:2px;white-space:nowrap">${n}<span style="font-size:11px;margin-left:1px;opacity:.8">${u}</span></div>`, 'flex:1;padding-left:10px;padding-right:4px');
  const best = S.best.map((n, i) => { const ln = raceLine(n).map(x => x.team ? `${esc(TM.en.toUpperCase())} +${x.pts}` : `${esc(x.who)} ${esc(x.p)}`).join(' · '); return `<div style="display:flex;align-items:baseline;gap:8px;margin-top:5px;white-space:nowrap"><b class="ab" style="font-size:14px;width:12px">${i + 1}</b><b style="font-size:14px;font-weight:900;letter-spacing:-.01em">${esc(raceName(R(n)).replace('-Catalunya', ''))}</b><span class="sm" style="margin-left:auto;font-size:9px;opacity:.7">${ln}</span></div>`; }).join('');
  const mom = (t, m) => pan(`${lab(`${t} ${esc(m.when || '')}`)}<div style="font-size:12px;font-weight:800;line-height:16px;margin-top:3px;word-break:keep-all;${clamp(3)}">${esc(m.what || '')}</div>`, 'flex:1');
  return `<div class="scard hero" style="background:${ik}"><div class="abs" style="left:14px;right:14px;top:14px;bottom:14px;border-radius:22px;overflow:hidden;background:${dk};color:#fff">
    <div class="abs ab" style="right:-6px;top:-8px;font-size:120px;line-height:.8;letter-spacing:-.05em;color:${ik};opacity:.32">${D.n}</div>
    <div class="abs" style="left:18px;right:18px;top:18px;bottom:36px;display:flex;flex-direction:column;gap:8px">
      <div style="margin:0 2px 4px"><div style="font-size:12px;font-weight:800;opacity:.75;white-space:nowrap">${ko ? `${esc(nm())}의` : esc(nmPos())}</div><div style="font-size:24px;font-weight:900;letter-spacing:-.03em;line-height:1.15">${ko ? '시즌 기록' : 'Season log'}</div></div>
      <div style="display:flex;gap:8px">${stat(ko ? '🏁 본 경기' : '🏁 Races', `${S.races}<span style="opacity:.55">/23</span>`, '')}${stat(ko ? '⏱ 시청 시간' : '⏱ Watched', `${hl ? (ko ? '약 ' : '~') : ''}${hrs}`, ko ? '시간' : 'hrs')}${stat(ko ? '🌙 새벽 경기' : '🌙 Late nights', `${S.dawn}<span style="opacity:.55">/${DAWN.length}</span>`, '')}</div>
      ${pan(lab(ko ? '🏆 베스트 레이스 TOP 3' : '🏆 Best races') + best)}
      <div style="display:flex;gap:8px">${mom('😆', hm)}${mom('💔', sm)}</div>
      ${pan(`${lab(`🏎 ${ko ? '올해의 오버테이크' : 'Overtake of the year'}`)}<div style="font-size:13px;font-weight:900;line-height:17px;margin-top:3px;letter-spacing:-.01em;${clamp(ov ? 1 : 2)}">${ov ? `${esc(DRIVERS[ov.d].last)} · ${esc(ko ? ov.tko : ov.ten)}` : esc(S.overtake ? S.overtake.text : '')}</div>`)}
      ${pan(`${lab(`📻 ${esc(L(rd.who || { ko: '', en: '' }))}`)}<div style="font-size:${q.length > 90 ? 11 : 13}px;font-weight:900;line-height:1.3;margin-top:3px;${clamp(tight ? 2 : 3)}">"${esc(q)}"</div>${ko && rd.ko ? `<div style="font-size:10.5px;font-weight:700;opacity:.75;line-height:1.35;margin-top:3px;${clamp(tight ? 1 : 2)}">${esc(rd.ko)}</div>` : ''}`)}
      <div style="flex:1;min-height:0;border-radius:13px;background:${ik};color:${on};padding:${tight ? "7px 12px" : "9px 12px 10px"};display:flex;flex-direction:column"><div style="font-size:10.5px;font-weight:800;opacity:.85">${ko ? '2027 시즌에게' : 'To the 2027 season'}</div><div style="flex:1;min-height:0;display:flex;align-items:center;font-size:${ml > 90 ? 10 : ml > 60 ? 11.5 : ml > 28 ? 13.5 : 17}px;font-weight:900;line-height:${ml > 60 ? 1.22 : 1.3};word-break:keep-all;overflow:hidden">${esc(S.msg || '')}</div></div>
    </div>
    <div class="abs" style="left:20px;right:20px;bottom:12px;display:flex;justify-content:space-between;font:700 9.5px SM,PT;letter-spacing:.08em;opacity:.6"><span>LAP OF 2026</span><span>${esc(D.last)} ${D.n}</span></div></div></div>`;
}

/* ---------- 요약 화면 ---------- */
window.renderSummary = function () {
  const ko = S.lang === 'ko';
  const v = h(`<section class="view" id="summary">
    <div class="sumtop"><button id="replay">▶ ${ko ? '리캡 다시 보기' : 'Replay'}</button><div class="sumhd"><b>${ko ? '나의 2026 최종 정리' : 'My 2026 wrap-up'}</b><small>${ko ? '리캡을 카드 한 장에 담았어요' : 'Your whole recap on one card'}</small></div><button id="home" aria-label="home">⌂</button></div>
    <div class="cards"><div class="cardbox">${heroCard()}${heroBack()}<div class="cgl"><i></i><b></b></div></div></div>
    <button class="flipb" id="flip"></button>
    <div class="editbar"><span>✎ ${ko ? '수정' : 'Edit'}</span>${SUM_EDIT.map(([q, lb]) => `<button class="chip" data-q="${q}">${esc(L(lb))}</button>`).join('')}</div>
    <div class="qfoot" style="padding-top:10px"><button class="cta" id="toSave">${ko ? '저장하고 공유하기 ↓' : 'Save & share ↓'}</button></div></section>`);
  app.appendChild(v);
  const box = $('.cards', v), cb = $('.cardbox', v), eb = $('.editbar', v);
  const fb = $('#flip', v), label = () => fb.textContent = cb.classList.contains('bk') ? (ko ? '↻ 앞면 보기' : '↻ See front') : (ko ? '↻ 뒷면 보기' : '↻ See back');
  // 한 번에 한 면만 보이게 반 바퀴씩 나눠 돌림(앱 안 브라우저에서 뒷면이 비쳐 보이는 문제 없음)
  // 휙: 살짝 들리며 빠르게 넘어가 조금 더 돌았다가 제자리로. 옆으로 섰을 때 유광 면이 번쩍하고, 돌아온 면 위로 빛이 한 번 지나감
  const gl = $('.cgl', v), shine = delay => gl.animate && $('b', gl).animate([{ transform: 'translateX(-130%) skewX(-18deg)' }, { transform: 'translateX(330%) skewX(-18deg)' }], { duration: 850, delay, easing: 'cubic-bezier(.3,.1,.3,1)' });
  let turning = false;
  const flip = async () => {
    if (turning) return; turning = true; audioCtx(); sfx.whoosh(.09);
    const P = (y, s, z) => ({ transform: `perspective(1000px) scale(${s}) rotateY(${y}deg) rotateZ(${z}deg)` });
    const turn = (kf, duration, easing) => cb.animate ? cb.animate(kf, { duration, easing }).finished.catch(() => 0) : 0;
    const flash = (x, y, duration) => gl.animate && $('i', gl).animate([{ opacity: x }, { opacity: y }], { duration, easing: 'ease-in' });
    flash(0, .5, 150); await turn([P(0, 1, 0), P(90, 1.05, -2)], 150, 'cubic-bezier(.5,0,.9,.6)');
    cb.classList.toggle('bk'); label(); flash(.5, 0, 230); shine(60);
    await turn([{ ...P(-90, 1.05, 2), easing: 'cubic-bezier(.1,.6,.3,1)' }, { ...P(14, 1.03, -.8), offset: .52, easing: 'ease-in-out' }, { ...P(-4, 1, 0), offset: .78, easing: 'ease-in-out' }, P(0, 1, 0)], 520, 'linear'); turning = false;
  };
  label(); fb.onclick = flip; $$('.scard', cb).forEach(c => c.onclick = flip); // 카드를 눌러도 뒤집힘(머리는 쓰다듬기)
  function fit() {
    const r = box.getBoundingClientRect(), s = Math.min((r.width - 28) / 360, (r.height - 12) / 640);
    cb.style.width = 360 * s + 'px'; cb.style.height = 640 * s + 'px'; $$('.scard', cb).forEach(c => c.style.transform = `scale(${s})`);
  }
  $$('[data-q]', eb).forEach(b => b.onclick = () => window.editQ(+b.dataset.q));
  eb.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { eb.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false }); // 컴퓨터에서는 휠로 옆으로 밀기
  $('#replay', v).onclick = () => { audioCtx(); sfx.rev(); go('story'); }; // 처음 시작할 때와 같은 소리
  $('#home', v).onclick = () => go('cover');
  $('#toSave', v).onclick = () => go('save');
  fit(); playHero(v); shine(700);
  if (window.ResizeObserver) new ResizeObserver(() => { if (v.isConnected) fit(); }).observe(box);
  const onR = () => { if (S.step !== 'summary') return removeEventListener('resize', onR); fit(); };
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
// 아이폰 브라우저(사파리 엔진)는 이미지로 만들 때 box-shadow 위치가 틀어져서, 저장할 때만 그림자를 뺌
const SAFARI = /AppleWebKit/.test(navigator.userAgent) && !/Chrome\//.test(navigator.userAgent);
async function snap(node, ratio) {
  if (SAFARI) node.classList.add('noshadow');
  const opt = { pixelRatio: ratio, width: 360, height: 640, cacheBust: false, fontEmbedCSS: await fontEmbed(node), skipAutoScale: true };
  await htmlToImage.toCanvas(node, opt).catch(() => 0); // iOS Safari는 첫 번째 렌더에서 이미지가 빠지는 경우가 있어 한 번 더 그림
  return htmlToImage.toCanvas(node, opt);
}
async function cardCanvas(back, ratio = 3) {
  const host = stageHost(); host.innerHTML = back ? heroBack() : heroCard(); const el = host.firstElementChild;
  await waitImgs(host); await document.fonts.ready;
  return snap(el, ratio);
}
async function slideCanvas(sd, ratio = 2) {
  const host = stageHost(); const el = h(sd.html()); el.classList.add('play', 'still'); host.appendChild(el);
  if (sd.play) sd.play(el, true);
  if (sd.scratch) $$('.scratch', el).forEach(c => setupScratch(el, c, () => {}, true));
  const ts = $('#toSum', el); if (ts) ts.remove();
  $$('.hint', el).forEach(x => x.remove());
  await fillPhotos(el); await waitImgs(el); await document.fonts.ready;
  // 저장 사진은 늘 360×640이라, 큰 폰 화면 기준으로 만든 배치를 작은 화면용으로 맞춤
  if (el.matches('.rcs')) { el.classList.remove('rcsm'); el.classList.add('rcxs'); }
  const bl = $('.blist', el);
  if (bl) { el.classList.add('bsel', 'bopened'); for (const px of [15, 14, 13, 12, 11]) { el.style.setProperty('--bpf', px + 'px'); if (bl.scrollHeight <= bl.clientHeight + 1) break; } }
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
      <div class="savecard" style="background:var(--c1);color:var(--on)"><h4>🖼 ${ko ? '나의 2026 카드' : 'My 2026 card'}</h4><p>${ko ? '1080×1920 PNG · 스토리에 바로 올리기 좋아요' : '1080×1920 PNG, story-ready'}</p>
        <div style="display:flex;gap:8px;margin-top:12px"><button class="cta" id="imgOne" style="background:#fff;color:#111;height:46px;font-size:14px">${ko ? '앞면만' : 'Front only'}</button><button class="cta" id="imgTwo" style="background:var(--c3);color:#fff;height:46px;font-size:14px">${ko ? '앞면 + 뒷면' : 'Front + back'}</button></div></div>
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
  const saveCard = sides => guard(async () => {
    const pr = progressOverlay(ko ? '카드 만드는 중…' : 'Rendering…'), files = []; pr.set(.2);
    try { for (const k of sides) { const b = await toBlob(await cardCanvas(k === 'back')); files.push(new File([b], `lap-of-2026-card-${k}.png`, { type: 'image/png' })); pr.set(files.length / sides.length); } pr.close(); resultOverlay(files, 'img'); }
    catch (e) { console.error(e); pr.close(); toast(ko ? '이미지 만들기에 실패했어요' : 'Image failed'); }
  });
  $('#imgOne', v).onclick = saveCard(['front']);
  $('#imgTwo', v).onclick = saveCard(['front', 'back']);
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
