/* Lap of 2026 — 핵심: 상태, 언어, 테마, 질문 화면 */
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $('#app');
const KEY = 'lap2026-v1';

/* ---------- 상태 ---------- */
const blank = () => ({
  lang: 'ko', name: '', team: null, driver: null, status: null, watch: null, races: null, dawn: null,
  best: [], live: [], liveNone: false,
  happy: null, sad: null, overtake: null, radio: null, top5: [], word: null, msg: '',
  step: 'cover', q: 0, done: false
});
let S = blank();
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- 앱 안 브라우저(카톡·인스타 등): 파일 저장이 막혀 있어 외부 브라우저로 넘김 ---------- */
const UA = navigator.userAgent || '';
const IS_KAKAO = /KAKAOTALK/i.test(UA);
const IN_APP = IS_KAKAO || /Instagram|FBAN|FBAV|FB_IAB|Line\/|NAVER\(|everytimeApp|DaumApps|Twitter|; wv\)/i.test(UA);
if (IN_APP) document.documentElement.classList.add('iab');
if (/Twitter/i.test(UA)) document.documentElement.classList.add('xiab');
// 다른 브라우저로 넘어올 때 답변을 주소에 담아 옮김 (사진·음악은 기기 안 저장소라 옮겨지지 않음)
(function importFromLink() {
  const m = location.search.match(/[?&]import=([^&]+)/); if (!m) return;
  try { const d = JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(m[1]).replace(/-/g, '+').replace(/_/g, '/'))))); if (d && typeof d === 'object') { Object.assign(S, d); save(); } } catch (e) {}
  history.replaceState(null, '', location.pathname);
})();
function exportLink() {
  const b = btoa(unescape(encodeURIComponent(JSON.stringify(S)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return location.origin + location.pathname + '?import=' + b;
}
// 성공하면 true, 링크 복사로 대신했으면 'copied'
async function openExternal() {
  const u = exportLink();
  if (IS_KAKAO) { location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(u); return true; }
  if (/Android/i.test(UA)) { location.href = 'intent://' + u.replace(/^https?:\/\//, '') + '#Intent;scheme=https;end'; return true; }
  try { await navigator.clipboard.writeText(u); } catch (e) { const t = document.createElement('textarea'); t.value = u; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e2) {} t.remove(); }
  return 'copied';
}
function inAppBanner() {
  if (!IN_APP) return '';
  const ko = S.lang === 'ko', ios = /iPhone|iPad|iPod/i.test(UA), can = IS_KAKAO || !ios;
  const app = IS_KAKAO ? (ko ? '카카오톡' : 'KakaoTalk') : (ko ? '앱 안 브라우저' : 'this in-app browser');
  return `<div class="iabwarn"><b>⚠️ ${ko ? `${app}에서는 파일 저장이 막혀 있어요` : `Saving files is blocked in ${app}`}</b>
    <p>${ko ? `${ios ? 'Safari' : '크롬이나 삼성 인터넷'}에서 열면 답변 그대로 이어서 저장할 수 있어요. 첨부한 사진과 음악은 다시 넣어야 해요.` : `Open it in ${ios ? 'Safari' : 'Chrome'} and your answers come with you. Photos and music need to be added again.`}</p>
    <button class="cta" data-ext>${can ? (ko ? `${ios ? 'Safari' : '다른 브라우저'}로 열기 ↗` : `Open in ${ios ? 'Safari' : 'browser'} ↗`) : (ko ? '링크 복사하기' : 'Copy link')}</button>
    <small>${ko ? `안 열리면 오른쪽 위 메뉴(⋮ 또는 ···)에서 '다른 브라우저로 열기'를 눌러 주세요` : `If nothing happens, use the ⋮ / ··· menu → "Open in browser"`}</small></div>`;
}
function wireInApp(root) {
  $$('[data-ext]', root).forEach(b => b.onclick = async () => {
    const r = await openExternal();
    if (r === 'copied') b.textContent = S.lang === 'ko' ? '복사했어요! Safari 주소창에 붙여넣어 주세요' : 'Copied! Paste it into Safari';
  });
}

/* ---------- 사진·음악 저장 (IndexedDB) ---------- */
const idb = (() => {
  let dbp;
  const open = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open('lap2026', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('files');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction('files', mode); const q = fn(t.objectStore('files')); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }); };
  return {
    get: k => tx('readonly', s => s.get(k)).catch(() => null),
    set: (k, v) => tx('readwrite', s => s.put(v, k)).catch(() => null),
    del: k => tx('readwrite', s => s.delete(k)).catch(() => null)
  };
})();
const blobs = {}; // 캐시된 objectURL
async function fileURL(k) {
  if (blobs[k]) return blobs[k];
  const b = await idb.get(k); if (!b) return null;
  return (blobs[k] = URL.createObjectURL(b));
}
async function setFile(k, blob) {
  if (blobs[k]) { URL.revokeObjectURL(blobs[k]); delete blobs[k]; }
  if (blob) { await idb.set(k, blob); blobs[k] = URL.createObjectURL(blob); } else await idb.del(k);
}

/* ---------- 언어 ---------- */
const L = o => (o == null ? '' : typeof o === 'string' ? o : (o[S.lang] ?? o.ko));
const T = {
  sub: { ko: '나의 2026 F1 시즌, 한 바퀴 돌아보기', en: 'Your 2026 F1 season, one lap at a time' },
  yourName: { ko: '닉네임', en: 'YOUR NAME' },
  namePh: { ko: '닉네임을 입력하세요', en: 'Enter a nickname' },
  start: { ko: 'START ENGINE', en: 'START ENGINE' },
  resume: { ko: '이어서 하기', en: 'Continue' },
  restart: { ko: '처음부터 다시', en: 'Start over' },
  music: { ko: '내 음악 불러오기', en: 'Load my music' },
  musicOn: { ko: '음악 준비됨', en: 'Music ready' },
  optional: { ko: '선택', en: 'optional' },
  local: { ko: '기록·사진·음악은 이 기기에서만 쓰여요 · 업로드 없음', en: 'Everything stays on this device · nothing is uploaded' },
  away: { ko: n => `AND AWAY WE GO, ${n}!`, en: n => `AND AWAY WE GO, ${n}!` },
  next: { ko: '다음', en: 'Next' },
  done: { ko: '완료', en: 'Done' },
  skip: { ko: '건너뛰기', en: 'Skip' },
  toRecap: { ko: '내 리캡 보기 🏁', en: 'Watch my recap 🏁' },
  custom: { ko: '직접 입력하기', en: 'Write my own' },
  customPh: { ko: '나만의 순간을 적어 주세요', en: 'Describe your moment' },
  addPhoto: { ko: '📷 사진 첨부', en: '📷 Add photo' },
  changePhoto: { ko: '사진 바꾸기', en: 'Change photo' },
  removePhoto: { ko: '삭제', en: 'Remove' },
  team: { ko: '팀', en: 'Team' },
  rounds: { ko: 'ROUNDS', en: 'ROUNDS' }
};
const t = (k, ...a) => { const v = L(T[k]); return typeof v === 'function' ? v(...a) : v; };
const nm = () => S.name || (S.lang === 'ko' ? '나' : 'You');
// 닉네임이 비면 '나' → '내가', 영어는 'Your'·'you'로 자연스럽게
const nmPos = () => S.name ? S.name + "'s" : 'Your', nmIn = () => S.name || 'you';
const josa = (w, a, b) => { if (w === '나' && b === '가') return '내가'; const c = (w || '').charCodeAt(w.length - 1); if (c < 0xAC00 || c > 0xD7A3) return w + b; return w + ((c - 0xAC00) % 28 ? a : b); };

/* ---------- 테마 ---------- */
function theme(k) {
  const p = (k && TEAMS[k]) || NEUTRAL;
  const st = app.style;
  st.setProperty('--c1', p.c1); st.setProperty('--ink', inkOf(p)); st.setProperty('--ct', ctOf(p)); st.setProperty('--c2', p.c2); st.setProperty('--c3', p.c3); st.setProperty('--on', p.on);
  $('meta[name=theme-color]').setAttribute('content', p.c3);
}
const pal = () => TEAMS[S.team] || NEUTRAL;
// 흰 바탕 위에 쓸 팀 색: c1이 너무 밝으면(캐딜락) c2로
function inkOf(p) { const h = (p.c1 || '#888').replace('#', ''), n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255; return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > .72 ? p.c2 : p.c1; }
window.inkOf = inkOf;
// 어두운 바탕 위에 쓸 팀 색 글자: c1이 배경에 묻히는 팀(레드불)은 data.js의 ct로
const ctOf = p => p.ct || p.c1;

/* ---------- 도우미 ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const h = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
const logo = k => `assets/logos/${TEAMS[k].logo}.png`;
const logoColor = k => `assets/logos/${k}.png`;
const fmtFol = n => {
  if (!n) return '';
  if (S.lang === 'ko') { const m = Math.round(n / 10000); return m.toLocaleString('ko-KR') + '만'; }
  return n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : Math.round(n / 1000) + 'K';
};
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const wave = (n, c) => { let s = ''; for (let i = 0; i < n; i++) s += `<b style="height:${15 + rnd() * 85}%"></b>`; return `<div class="wave" style="color:${c}">${s}</div>`; };
const raceName = r => S.lang === 'ko' ? `${r.ko} GP` : `${r.en} GP`;
const R = n => RACES[n - 1];
function toast(msg) { const el = h(`<div class="toast">${esc(msg)}</div>`); app.appendChild(el); setTimeout(() => el.remove(), 2200); }
const drvTeamAt = (code, r) => (R(r).res[code] || [])[2];

// 선택한 팀·드라이버의 그 경기 결과
function raceLine(r) {
  const race = R(r), out = [];
  if (S.driver && race.res[S.driver]) {
    const [p, pts] = race.res[S.driver];
    out.push({ who: DRIVERS[S.driver].last.slice(0, 3), p: p === 'NC' ? (S.lang === 'ko' ? '완주 못함' : 'DNF') : 'P' + p, pts });
  }
  if (S.team) {
    let tp = 0; for (const c in race.res) if (race.res[c][2] === S.team) tp += race.res[c][1];
    out.push({ team: true, pts: tp });
  }
  return out;
}
// 영어 모드면 '순간' 문장과 시점을 영어로
function whenEn(w) {
  if (!w) return w; if (WHEN_EN[w]) return WHEN_EN[w];
  const wk = / 주간$/.test(w); let b = w.replace(/ 주간$/, '').replace(/ GP$/, '');
  const parts = b.split('·').map(x => { const r = RACES.find(r => r.ko === x.trim()); return r ? r.en : x; });
  return parts.join(' & ') + ' GP' + (wk ? ' week' : '');
}
function locM(m) { if (!m || S.lang === 'ko' || m.custom) return m; return Object.assign({}, m, { when: whenEn(m.when), what: MOMENT_EN[m.what] || m.what }); }
// 베스트 레이스·직관 설명: 내 드라이버·팀의 '순간' 기록이 있으면 그 문장, 없으면 결과로 만든 문장
function raceDesc(rn) {
  const race = R(rn), ko = S.lang === 'ko';
  const pick = key => { const m = MOMENTS[key]; if (!m) return null; for (const k of ['happy', 'sad']) for (const x of (m[k] || [])) if (x.when && x.when.startsWith(race.ko)) return ko ? x.what : (MOMENT_EN[x.what] || null); return null; };
  const fromMoments = pick('D:' + S.driver) || pick('T:' + S.team);
  if (fromMoments) return fromMoments;
  const nmOf = c => ko ? DRIVERS[c].ko.split(' ').slice(-1)[0] : DRIVERS[c].last.charAt(0) + DRIVERS[c].last.slice(1).toLowerCase();
  const posTxt = p => p === 'NC' ? (ko ? '완주 못함' : 'DNF') : (ko ? `${p}위` : `P${p}`);
  const team = Object.keys(race.res).filter(c => race.res[c][2] === S.team).sort((a, b) => (+race.res[a][0] || 99) - (+race.res[b][0] || 99));
  if (S.driver && race.res[S.driver] && DRIVERS[S.driver].team !== S.team) team.unshift(S.driver);
  if (!team.length) return '';
  const parts = team.slice(0, 3).map(c => `${nmOf(c)} ${posTxt(race.res[c][0])}`);
  const pods = team.filter(c => ['1', '2', '3'].includes(race.res[c][0]) && race.res[c][2] === S.team);
  let tail = '';
  if (pods.length >= 2) tail = race.res[pods[0]][0] === '1' && race.res[pods[1]][0] === '2' ? (ko ? ' · 원투 피니시' : ' · one-two finish') : (ko ? ' · 더블 포디움' : ' · double podium');
  else if (pods.length === 1) tail = race.res[pods[0]][0] === '1' ? (ko ? ' · 우승' : ' · victory') : (ko ? ' · 포디움' : ' · podium');
  return parts.join(', ') + tail;
}
// 드라이버 시즌 기록 (본선 기준 우승·포디움)
function drvStats(code) {
  let w = 0, pod = 0;
  RACES.forEach(r => { const x = r.res[code]; if (x) { if (x[0] === '1') w++; if (['1', '2', '3'].includes(x[0])) pod++; } });
  return { w, pod, pos: DRIVERS[code].pos, pts: DRIVERS[code].pts };
}
function baseFanType() {
  if (!S.status || !S.watch || S.races == null || S.dawn == null) return null;
  return S.status + S.watch + (S.races >= 17 ? 'A' : 'P') + (S.dawn >= 4 ? 'N' : 'S');
}
// 히든 유형: 23경기 전부 + 새벽 6경기 전부 + 스프린트·연습주행까지 다 봤다
const fullEligible = () => S.races === 23 && S.dawn === DAWN.length;
// 시청 시간: 2026 그랑프리 23경기 우승자 기록 평균(F1 공식 결과, 약 98.6분) × 본 경기 수
// FULL은 연습주행(일반 17주말 × 3세션 + 스프린트 6주말 × 1세션, 세션당 60분)과 스프린트 6번(약 30분씩)을 더함
const RACE_AVG_MIN = 98.6 + 60, PRACTICE_MIN = (17 * 3 + 6) * 60, SPRINT_MIN = 6 * (30 + 45); // 퀄리 60분 포함, 스프린트는 스프린트 퀄리 약 45분 포함
// 하이라이트로 본 사람은 주말당 약 15분(레이스 약 8분 + 퀄리 약 7분)으로 어림. 전부 챙겨 본 히든 유형(FULL)은 원래대로
const HL_MIN = 15, isHL = () => S.watch === 'H' && fanType() !== 'FULL';
function watchMins() { return Math.round((S.races || 0) * (isHL() ? HL_MIN : RACE_AVG_MIN)); }
function fullMins() { return watchMins() + PRACTICE_MIN + SPRINT_MIN; }
const fmtHM = m => { const ko = S.lang === 'ko', h0 = Math.floor(m / 60), mm = m % 60; return ko ? `${h0}시간${mm ? ` ${mm}분` : ''}` : `${h0}h${mm ? ` ${mm}m` : ''}`; };
const hmHTML = m => { const ko = S.lang === 'ko', h0 = Math.floor(m / 60), mm = m % 60; return `<b class="ab">${h0}</b><i>${ko ? '시간' : 'h'}</i>${mm ? ` <b class="ab">${mm}</b><i>${ko ? '분' : 'm'}</i>` : ''}`; };
function fanType() {
  const b = baseFanType(); if (!b) return null;
  return fullEligible() && S.extra === 'all' ? 'FULL' : b;
}

// 팔로워 숫자: '만'은 같은 굵기 한글 글꼴로 따로
const folHTML = n => { const s = fmtFol(n), m = s.match(/^([\d,.]+)(.*)$/); return m ? `${m[1]}<span class="unit">${m[2]}</span>` : s; };

/* ---------- 라디오 효과음 (Web Audio로 직접 생성) ---------- */
let actx;
function audioCtx() { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state !== 'running' && !document.hidden) actx.resume(); return actx; }
// 새로고침 뒤 요약 화면에서 바로 다시 볼 때도 첫 장면부터 소리가 나게, 무엇이든 누르는 순간 준비
document.addEventListener('click', () => audioCtx(), true);
function radioSfx(dest, when = 0) {
  if ((S.mute || document.hidden) && !dest) return;
  const ctx = (dest && dest.context) || audioCtx(); const out = dest || ctx.destination; const t0 = ctx.currentTime + when;
  // 잡음
  const len = ctx.sampleRate * 0.45, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin(i / 300));
  const n = ctx.createBufferSource(); n.buffer = buf;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = 0.9;
  const g = ctx.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.35, t0 + 0.02); g.gain.setValueAtTime(0.35, t0 + 0.3); g.gain.linearRampToValueAtTime(0, t0 + 0.45);
  n.connect(bp).connect(g).connect(out); n.start(t0); n.stop(t0 + 0.46);
  // 삑 두 번
  [0.5, 0.64].forEach((o, i) => {
    const os = ctx.createOscillator(); os.type = 'square'; os.frequency.value = i ? 1250 : 1000;
    const og = ctx.createGain(); og.gain.setValueAtTime(0, t0 + o); og.gain.linearRampToValueAtTime(0.08, t0 + o + 0.01); og.gain.setValueAtTime(0.08, t0 + o + 0.09); og.gain.linearRampToValueAtTime(0, t0 + o + 0.11);
    os.connect(og).connect(out); os.start(t0 + o); os.stop(t0 + o + 0.12);
  });
}
function beep(freq = 880, dur = 0.12, vol = 0.12, dest) {
  if ((S.mute || document.hidden) && !dest) return;
  const ctx = audioCtx(), t0 = ctx.currentTime, os = ctx.createOscillator(), g = ctx.createGain();
  os.type = 'sine'; os.frequency.value = freq; g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  os.connect(g).connect(dest || ctx.destination); os.start(t0); os.stop(t0 + dur);
}

/* ---------- 효과음 (전부 코드로 생성, 파일 없음) ---------- */
const shineKit = (ctx, dest, t0) => {
  // 방 울림을 직접 만들어 소리 끝이 뚝 끊기지 않고 부드럽게 퍼지게
  const out = ctx.createGain(), wet = ctx.createGain(), cv = ctx.createConvolver(), len = ctx.sampleRate * 1.6 | 0, ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let y = 0; for (let i = 0; i < len; i++) { y += .35 * (Math.random() * 2 - 1 - y); d[i] = y * Math.pow(1 - i / len, 3.2); } }
  cv.buffer = ir; wet.gain.value = .5; out.connect(dest); out.connect(cv).connect(wet).connect(dest);
  // 종: 배음이 먼저 사라지는 둥근 종소리
  const bell = (t, f, v, d) => { const o = ctx.createOscillator(), m = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain(), s = t0 + t; o.frequency.value = f; m.frequency.value = f * 2; mg.gain.setValueAtTime(f * 1.1, s); mg.gain.exponentialRampToValueAtTime(f * .02, s + d * .4); m.connect(mg).connect(o.frequency); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .005); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(out); [o, m].forEach(x => { x.start(s); x.stop(s + d + .02); }); };
  const synth = (t, f, v, a, d, type, c0, c1) => { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain(), s = t0 + t; o.type = o2.type = type; o.frequency.value = f; o2.frequency.value = f; o2.detune.value = 9; lp.type = 'lowpass'; lp.frequency.setValueAtTime(c0, s); lp.frequency.exponentialRampToValueAtTime(c1, s + a); lp.frequency.exponentialRampToValueAtTime(c0, s + a + d); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + a); g.gain.exponentialRampToValueAtTime(.0001, s + a + d); o.connect(lp); o2.connect(lp); lp.connect(g).connect(out); [o, o2].forEach(x => { x.start(s); x.stop(s + a + d + .02); }); };
  return { bell, synth, out };
};
const sfx = (() => {
  const ok = () => actx && !S.mute && !document.hidden;
  const noise = (len) => { const ctx = audioCtx(), b = ctx.createBuffer(1, Math.max(1, ctx.sampleRate * len | 0), ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const n = ctx.createBufferSource(); n.buffer = b; return n; };
  const env = (g, t0, a, peak, hold, rel) => { g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(peak, t0 + a); g.gain.setValueAtTime(peak, t0 + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + hold + rel); };
  let lastTap = 0, lastScrape = 0;
  return {
    tap() { if (!ok()) return; const now = performance.now(); if (now - lastTap < 40) return; lastTap = now; const ctx = audioCtx(), t0 = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(1500, t0); o.frequency.exponentialRampToValueAtTime(900, t0 + .05); env(g, t0, .004, .06, 0, .06); o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + .08); },
    whoosh(vol = .07) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, n = noise(.45), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(400, t0); f.frequency.exponentialRampToValueAtTime(3200, t0 + .3); env(g, t0, .08, vol, .05, .3); n.connect(f).connect(g).connect(ctx.destination); n.start(t0); n.stop(t0 + .46); },
    rip(len = .62) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, out = ctx.createGain(); out.gain.value = .38; out.connect(ctx.destination);
      let t = 0; while (t < len) { const step = .006 + Math.random() * .012 * (1 - t / len * .6); const n = noise(.03), bp = ctx.createBiquadFilter(), g = ctx.createGain(); bp.type = 'bandpass'; bp.frequency.value = 1800 + Math.random() * 2600 + t * 1500; bp.Q.value = .9 + Math.random(); const pk = (.12 + Math.random() * .22) * (t < .05 ? t / .05 : 1) * (t > len - .08 ? (len - t) / .08 : 1) + .01; g.gain.setValueAtTime(pk, t0 + t); g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + .012 + Math.random() * .01); n.connect(bp).connect(g).connect(out); n.start(t0 + t); n.stop(t0 + t + .03); t += step; }
      const n2 = noise(len + .05), hp = ctx.createBiquadFilter(), g2 = ctx.createGain(); hp.type = 'highpass'; hp.frequency.setValueAtTime(1200, t0); hp.frequency.linearRampToValueAtTime(3200, t0 + len); env(g2, t0, .03, .05, len - .1, .07); n2.connect(hp).connect(g2).connect(out); n2.start(t0); n2.stop(t0 + len + .05); },
    key() { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, out = ctx.createGain(); out.gain.value = .9; out.connect(ctx.destination);
      const hit = (t, f, q, peak, len) => { const n = noise(len + .01), bp = ctx.createBiquadFilter(), g = ctx.createGain(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q; g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); n.connect(bp).connect(g).connect(out); n.start(t); n.stop(t + len + .01); };
      const v = .85 + Math.random() * .3;
      hit(t0, 3800 + Math.random() * 1200, 1.2, .55 * v, .012);
      hit(t0 + .002, 1500 + Math.random() * 400, 3, .35 * v, .025);
      const o = ctx.createOscillator(), g2 = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(160 + Math.random() * 30, t0); o.frequency.exponentialRampToValueAtTime(70, t0 + .04); g2.gain.setValueAtTime(.28 * v, t0); g2.gain.exponentialRampToValueAtTime(0.0001, t0 + .05); o.connect(g2).connect(out); o.start(t0); o.stop(t0 + .06);
      hit(t0 + .016 + Math.random() * .006, 2600, 4, .18 * v, .01); },
    pop() { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(900, t0); o.frequency.exponentialRampToValueAtTime(220, t0 + .18); env(g, t0, .005, .12, 0, .2); o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + .22); },
    ticks(total = 2.2, n = 22) { if (!ok()) return; const ctx = audioCtx(); let t = ctx.currentTime; for (let i = 0; i < n; i++) { const gap = .04 + Math.pow(i / n, 2.2) * (total / n) * 2.2; t += gap; const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'square'; o.frequency.value = 2200; env(g, t, .002, .025, 0, .02); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .03); } },
    scrape() { if (!ok()) return; const now = performance.now(); if (now - lastScrape < 70) return; lastScrape = now; const ctx = audioCtx(), t0 = ctx.currentTime, n = noise(.09), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'highpass'; f.frequency.value = 2500 + Math.random() * 1500; env(g, t0, .01, .05, .02, .05); n.connect(f).connect(g).connect(ctx.destination); n.start(t0); n.stop(t0 + .1); },
    rev() { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, o = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o2.type = 'square'; [o, o2].forEach((x, k) => { x.frequency.setValueAtTime(70 * (k ? 1.01 : 1), t0); x.frequency.exponentialRampToValueAtTime(260 * (k ? 1.01 : 1), t0 + .55); x.frequency.exponentialRampToValueAtTime(150, t0 + 1.1); }); f.type = 'lowpass'; f.frequency.setValueAtTime(600, t0); f.frequency.linearRampToValueAtTime(2200, t0 + .55); f.frequency.linearRampToValueAtTime(900, t0 + 1.1); env(g, t0, .08, .07, .7, .45); o.connect(f); o2.connect(f); f.connect(g).connect(ctx.destination); o.start(t0); o2.start(t0); o.stop(t0 + 1.4); o2.stop(t0 + 1.4); },
    cheer(dur = 2.6) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, n = noise(dur), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = .6; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(.09, t0 + .4); g.gain.setValueAtTime(.09, t0 + dur - .9); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); n.connect(f).connect(g).connect(ctx.destination); n.start(t0); n.stop(t0 + dur);
      for (let i = 0; i < 4; i++) { const t = t0 + .2 + Math.random() * (dur - .8), o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(1800 + Math.random() * 600, t); o.frequency.exponentialRampToValueAtTime(2600 + Math.random() * 600, t + .25); env(og, t, .03, .03, .15, .1); o.connect(og).connect(ctx.destination); o.start(t); o.stop(t + .35); } },
    // 꿀꺽: 목 넘어가는 소리 한 번
    gulp(vol = .17) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, j = .94 + Math.random() * .12;
      const blip = (t, f1, f2, len, pk) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f1 * j, t); o.frequency.exponentialRampToValueAtTime(f2 * j, t + len); env(g, t, .012, pk, len * .3, len * .7); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len + .05); };
      blip(t0, 620, 260, .07, vol); blip(t0 + .095, 300, 820, .1, vol * .8);
      const n = noise(.05), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 2; env(g, t0, .005, vol * .5, 0, .04); n.connect(f).connect(g).connect(ctx.destination); n.start(t0); n.stop(t0 + .05); },
    // F1 차가 왼쪽에서 오른쪽으로 슝: at초에 바로 앞을 지나며 음이 뚝 떨어짐
    flyby(at = .45, vol = .128) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, len = at + 1.1, N = 96, cv = fn => Float32Array.from({ length: N }, (_, i) => fn(i / (N - 1) * len - at));
      const out = ctx.createGain(); out.gain.setValueCurveAtTime(cv(x => vol * (x < 0 ? 1 / (1 + Math.pow(x / .16, 2)) : 1 / (1 + Math.pow(x / .24, 2))) * Math.min(1, (x + at) / .06) * Math.min(1, (1.1 - x) / .25)), t0, len);
      if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.setValueCurveAtTime(cv(x => .8 * Math.tanh(x / .2)), t0, len); out.connect(p).connect(ctx.destination); } else out.connect(ctx.destination);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = .7; lp.frequency.setValueCurveAtTime(cv(x => x < 0 ? 4200 : 1300 + 2900 * Math.exp(-x / .18)), t0, len); lp.connect(out);
      [[1, 'sawtooth', .5], [1.007, 'sawtooth', .4], [.5, 'square', .22]].forEach(([m, ty, a]) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = ty; g.gain.value = a; o.frequency.setValueCurveAtTime(cv(x => m * (455 - 125 * Math.tanh(x / .1) + 40 * Math.min(0, x))), t0, len); o.connect(g).connect(lp); o.start(t0); o.stop(t0 + len); });
      const n = noise(len), bp = ctx.createBiquadFilter(), ng = ctx.createGain(); bp.type = 'bandpass'; bp.Q.value = .6; bp.frequency.setValueCurveAtTime(cv(x => 1500 - 700 * Math.tanh(x / .15)), t0, len); ng.gain.value = 1.1; n.connect(bp).connect(ng).connect(out); n.start(t0); n.stop(t0 + len); },
    // 마음속 1번 캐릭터 소품 소리. 시각은 움직임(9.4초 반복)의 ms, story.js의 onAnim이 맞춰 부름
    prop: (() => {
      const LOUD = { PIA: 2, BEA: 2, BOR: 2.2, LAW: 2.2, STR: 1.8, BOT: 2, OCO: 2, LIN: 1.7, GAS: 1.3, ALB: 1.4 }; let G = 1; // 바스락 계열은 작게 들려서 키움
      const P = {}, at = () => audioCtx().currentTime, rnd = (a, b) => a + Math.random() * (b - a);
      const hiss = (t, len, f1, f2, q, pk, a = .008, type = 'bandpass') => { const ctx = audioCtx(), n = noise(len + .02), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + len); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(pk * G, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + len); n.connect(f).connect(g).connect(ctx.destination); n.start(t); n.stop(t + len + .02); };
      const tone = (t, len, f1, f2, pk, type = 'sine', lp) => { const ctx = audioCtx(), o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + len); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(pk * G, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); if (lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; o.connect(f).connect(g); } else o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + len + .02); };
      // 냠: 입을 오물거리는 말랑한 소리. 입이 열렸다 닫히듯 필터가 부드럽게 오르내리고, 딱딱한 잡음은 없음
      const yum = (f0, pk = .08, len = .18) => () => { const ctx = audioCtx(), t = at(), o = ctx.createOscillator(), o2 = ctx.createOscillator(), g2 = ctx.createGain(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        o.type = 'triangle'; o2.type = 'sawtooth'; g2.gain.value = .22; [o, o2].forEach(x => { x.frequency.setValueAtTime(f0 * .86, t); x.frequency.linearRampToValueAtTime(f0 * 1.12, t + len * .4); x.frequency.linearRampToValueAtTime(f0 * .8, t + len); x.start(t); x.stop(t + len + .03); });
        f.type = 'lowpass'; f.Q.value = 1.5; f.frequency.setValueAtTime(350, t); f.frequency.linearRampToValueAtTime(1250, t + len * .45); f.frequency.linearRampToValueAtTime(320, t + len);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + len * .35); g.gain.linearRampToValueAtTime(0, t + len); o.connect(f); o2.connect(g2).connect(f); f.connect(g).connect(ctx.destination); };
      const gulp = () => sfx.gulp();
      const soft = (lo, hi) => { const t = at(); hiss(t, .1, lo, hi, .6, .05, .04); hiss(t + .07, .11, hi, lo, .6, .04, .04); };
      P.NOR = P.COL = [[1080, 1450], gulp]; // 나연: 모션보다 길지 않게 전부 2~3번에서 끝냄
      P.PER = [[750, 1220], yum(330)]; // 타코 냠냠
      P.SAI = [[750, 1220], yum(300)]; // 고추 냠냠
      P.HIR = [[750, 1220], yum(270)]; // 주먹밥 냠냠
      P.TSU = [[800, 1180], yum(430, .07, .13)]; // 해바라기씨 옴뇸
      P.ANT = [[850], () => [784, 1046].forEach((f, k) => tone(at() + k * .1, k ? .26 : .1, f, f, .1, 'triangle'))]; // 트로피 짜잔
      P.GAS = [[660, 940], () => tone(at(), .07, 880, 880, .05, 'square', 3000)]; // 게임기 뿅뿅 (높낮이 없이)
      P.ALO = P.HUL = [[850, 1320], () => { tone(at(), .07, 620, 380, .2, 'triangle'); hiss(at(), .02, 1800, 1200, 1.5, .16, .002); }]; // 지팡이 톡톡
      P.OCO = [[620, 1560], () => hiss(at(), .16, 900, 3000, 1.4, .13, .07)]; // 인형 휙휙
      P.LEC = [[940, 1240], k => { const j = k ? 1.08 : 1, t = at(); tone(t, .05, 520 * j, 980 * j, .13, 'sawtooth', 2200); tone(t + .045, .1, 980 * j, 430 * j, .15, 'sawtooth', 2000); hiss(t, .06, 1500, 900, 1, .06); }]; // 강아지 멍멍
      P.ALB = [[620], () => { for (let i = 0; i < 3; i++) tone(at() + i * .075, .05, 600 - i * 50, 440, .08, 'triangle'); }]; // 털실 도르르
      P.HAD = [[940, 1500], () => { tone(at(), .11, 420, 170, .24); hiss(at(), .025, 1200, 700, 1, .12, .002); }]; // 축구공 통통
      P.VER = [[940], () => { const t = at(); hiss(t, .025, 3000, 2200, 3, .3, .002); tone(t, .04, 1700, 1100, .08, 'triangle'); hiss(t + .07, .22, 5200, 7000, .7, .09, .02); }]; // 캔 딸깍 칙
      P.BEA = [[660, 1220], () => soft(1100, 1900)]; // 봉지 사락 (부드럽게)
      P.PIA = [[900, 1500], () => soft(1400, 2300)]; // 과자 껍질 사락 (부드럽게)
      P.BOT = [[660, 1220], () => hiss(at(), .13, 1800, 4200, 1, .12, .05)]; // 달력 사락
      P.BOR = P.LAW = [[750, 1130], () => { hiss(at(), .09, 500, 1100, 1, .2, .03); hiss(at() + .08, .06, 1000, 600, 1, .14, .01); }]; // 깃발 펄럭
      P.CAM = [[660], () => { const t = at(); tone(t, .13, 130, 260, .13, 'sawtooth', 1300); tone(t + .12, .2, 260, 160, .13, 'sawtooth', 1100); }]; // 장난감 차 부릉
      P.LIN = [[600, 1130], k => hiss(at(), .18, k ? 1700 : 900, k ? 900 : 1700, .8, .13, .07)]; // 보드 슥슥
      P.HAM = [[1130], () => [2093, 3136].forEach((f, k) => tone(at() + k * .08, .24, f, f, .06))]; // 선글라스 띠링
      P.STR = [[560, 1130], () => hiss(at(), .15, 1400, 2600, .8, .09, .07)]; // 단풍잎 살랑
      P.RUS = [[1180, 1470], k => { if (!k) tone(at(), .26, 440, 660, .05, 'triangle'); else [784, 1175].forEach(f => tone(at(), .28, f, f, .08)); }, 1]; // T자 슥 띵 (한 번만)
      return code => P[code] && { times: P[code][0], once: P[code][2], play: k => { if (ok()) { G = LOUD[code] || 1; P[code][1](k); } } };
    })(),
    // 뽁: 뽁뽁이를 살살 터뜨리는 작은 소리. 이모지 비가 바닥에 닿을 때 (나연이 후보 6개 중 고름)
    ppok(w = Math.random(), pan = 0) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); if (p.pan) p.pan.value = pan * .5; p.connect(ctx.destination);
      const env2 = (g, a, v, d) => { g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + a); g.gain.exponentialRampToValueAtTime(.0001, t0 + a + d); };
      const f = 430 + Math.random() * 210 - w * 120, o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(f * 1.7, t0 + .032); env2(g, .003, .152, .032); o.connect(g).connect(p); o.start(t0); o.stop(t0 + .052);
      const n = noise(.042), bp = ctx.createBiquadFilter(), g2 = ctx.createGain(); bp.type = 'bandpass'; bp.Q.value = 1; bp.frequency.setValueAtTime(1300, t0); bp.frequency.exponentialRampToValueAtTime(900, t0 + .022); env2(g2, .002, .095, .02); n.connect(bp).connect(g2).connect(p); n.start(t0); n.stop(t0 + .042); },
    // 슥: 캐릭터 털을 쓰다듬는 소리. 음정 없이 아주 부드럽게
    rub(vol = .05) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, n = noise(.2), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'bandpass'; f.Q.value = .6; f.frequency.setValueAtTime(700, t0); f.frequency.linearRampToValueAtTime(1300, t0 + .09); f.frequency.linearRampToValueAtTime(650, t0 + .19); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .07); g.gain.linearRampToValueAtTime(0, t0 + .19); n.connect(f).connect(g).connect(ctx.destination); n.start(t0); n.stop(t0 + .2); },
    // 톡: 한눈에 칸이 뜰 때 (짧고 음정이 거의 안 느껴지게) / clear: 다 뜬 뒤 맑은 화음 한 번
    tick(vol = .11) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(760, t0); o.frequency.exponentialRampToValueAtTime(420, t0 + .04); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .003); g.gain.exponentialRampToValueAtTime(.0001, t0 + .055); o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + .06); },
    clear(vol = .06) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime; [[392, 1], [587.3, .8], [784, .45]].forEach(([f, v], k) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = t0 + k * .03; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * v, t + .025); g.gain.exponentialRampToValueAtTime(.0001, t + 1.5); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 1.55); }); },
    // 또롱: 한눈에 칸이 뜰 때. 나무 건반처럼 둥글고 여운이 남음
    mallet(f, vol = .05, pan = 0) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); if (p.pan) p.pan.value = pan * .4; p.connect(ctx.destination);
      [[1, vol, .5], [2, vol * .12, .22]].forEach(([m, v, len]) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = f * m; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .018); g.gain.exponentialRampToValueAtTime(.0001, t0 + len); o.connect(g).connect(p); o.start(t0); o.stop(t0 + len + .02); }); },
    // 샤라랑: 카드팩 표면이 반짝일 때
    shimmer(vol = .035) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime; [1568, 1976, 2349, 2637, 3136, 3951].forEach((fq, k) => { const t = t0 + k * .065, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = fq; env(g, t, .006, vol * (1 - k * .09), 0, .42); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .45); }); },
    // 뿅: 게임기 느낌의 짧은 소리 (칭호 슬롯머신). 높은 쪽은 깎아서 귀에 튀지 않게
    blip(f0, f1 = f0, len = .06, vol = .05, wait = 0) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime + wait, o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'square'; lp.type = 'lowpass'; lp.frequency.value = 2600; o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f1, t0 + len * .8); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .004); g.gain.setValueAtTime(vol, t0 + len * .5); g.gain.exponentialRampToValueAtTime(.0001, t0 + len); o.connect(lp).connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + len + .01); },
    // 쾅: 세 칸이 맞는 순간
    bang(vol = .3) { if (!ok()) return; const ctx = audioCtx(), t0 = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), n = noise(.22), lp = ctx.createBiquadFilter(), g2 = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(210, t0); o.frequency.exponentialRampToValueAtTime(58, t0 + .16); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + .34); o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + .35); lp.type = 'lowpass'; lp.frequency.setValueAtTime(1800, t0); lp.frequency.exponentialRampToValueAtTime(300, t0 + .18); g2.gain.setValueAtTime(vol * .5, t0); g2.gain.exponentialRampToValueAtTime(.0001, t0 + .2); n.connect(lp).connect(g2).connect(ctx.destination); n.start(t0); n.stop(t0 + .22); },
    // 띠리리링: 한눈에 칸 전체를 빛이 훑을 때. 종 네 음이 짧게 올라가고 화음 한 번으로 은은하게 퍼짐
    gala() { if (!ok()) return; const ctx = audioCtx(), k = shineKit(ctx, ctx.destination, ctx.currentTime + .01); [392, 523, 659, 784].forEach((f, i) => k.bell(i * .075, f, .075, .9)); [[262, .07], [392, .05], [523, .06], [659, .05], [1047, .03]].forEach(([f, v]) => k.bell(.32, f, v, 2)); setTimeout(() => k.out.disconnect(), 4500); },
    chime() { if (!ok()) return; [784, 1046, 1318].forEach((fq, k) => setTimeout(() => beep(fq, .25, .07), k * 90)); }
  };
})();
// 버튼을 누를 때 짧은 클릭음
document.addEventListener('pointerdown', e => { if (e.target.closest('button, .tcard, .dcard, .opt, .chip, .radio, .word')) { if (actx) sfx.tap(); } }, true);

/* ---------- 화면을 나가면 멈춤 ---------- */
// 다른 앱이나 탭으로 나가면 노래·효과음·장면이 그 자리에서 멈추고, 돌아오면 이어짐
// 타이머는 남은 시간을 기억했다가 돌아왔을 때 다시 검 (요약·저장 화면의 이미지 만들기는 멈추지 않음)
const away = { on: false, music: false, anims: [] };
const awayTimers = (() => {
  const st = window.setTimeout.bind(window), ct = window.clearTimeout.bind(window), si = window.setInterval.bind(window), ci = window.clearInterval.bind(window);
  const live = new Map(), now = () => performance.now();
  const arm = t => { t.at = now(); t.cur = st(() => { if (t.every == null) live.delete(t.id); else { t.left = t.every; arm(t); } t.fn(...t.args); }, t.left); return t.cur; };
  const make = (native, fn, ms, args, every) => {
    if (typeof fn !== 'function' || S.step === 'summary' || S.step === 'save') return native(fn, ms, ...args);
    const t = { fn, args, left: Math.max(0, +ms || 0), every: every ? Math.max(4, +ms || 0) : null };
    if (away.on) { t.id = st(() => {}, 0); t.at = now(); } else t.id = arm(t);
    live.set(t.id, t); return t.id;
  };
  const drop = native => id => { const t = live.get(id); if (t) { live.delete(id); ct(t.cur); } else native(id); };
  window.setTimeout = (fn, ms, ...a) => make(st, fn, ms, a, false);
  window.setInterval = (fn, ms, ...a) => make(si, fn, ms, a, true);
  window.clearTimeout = drop(ct); window.clearInterval = drop(ci);
  return {
    freeze() { live.forEach(t => { ct(t.cur); t.left = Math.max(0, t.left - (now() - t.at)); }); },
    thaw() { live.forEach(arm); },
  };
})();
function leaveScreen() {
  if (away.on) return;
  away.music = !player.paused && !musicFade;
  clearInterval(musicFade); musicFade = 0; player.pause(); player.volume = 1;
  if (actx) actx.suspend();
  if (S.step === 'summary' || S.step === 'save') return;
  away.on = true; awayTimers.freeze();
  away.anims = document.getAnimations().filter(a => a.playState === 'running').map(a => [a, a.currentTime]);
  if (window.storyAway && S.step === 'story') window.storyAway(true);
}
function backToScreen() {
  if (actx) actx.resume();
  if (away.on) {
    away.on = false; awayTimers.thaw();
    away.anims.forEach(([a, t]) => { try { a.currentTime = t; } catch (e) { } }); away.anims = [];
    if (window.storyAway && S.step === 'story') window.storyAway(false);
  }
  if (away.music && S.step === 'story') musicPlay(); away.music = false;
}
document.addEventListener('visibilitychange', () => document.hidden ? leaveScreen() : backToScreen());
addEventListener('pagehide', leaveScreen);
addEventListener('pageshow', e => { if (e.persisted && !document.hidden) backToScreen(); });

/* ---------- 음악 ---------- */
const player = new Audio(); player.loop = true;
let hasMusic = false;
// 노래: 리캡이 시작되면 처음부터, 마지막 페이지에 오거나 리캡을 나가면 짧게 줄이며 멈춤
let musicFade = 0;
function musicPlay(fromStart) { if (!hasMusic) return; clearInterval(musicFade); musicFade = 0; player.volume = 1; if (fromStart) player.currentTime = 0; if (document.hidden) { away.music = true; return; } player.play().catch(() => {}); }
function musicStop() { if (!hasMusic || player.paused) return; clearInterval(musicFade); let k = 10; musicFade = setInterval(() => { if (--k > 0) player.volume = k / 10; else { clearInterval(musicFade); musicFade = 0; player.pause(); player.volume = 1; } }, 50); }
(async () => { const u = await fileURL('music'); if (u) { player.src = u; hasMusic = true; S.musicName = S.musicName || 'music'; } })();
function pickMusic(after) {
  const inp = $('#musicInput'); inp.value = '';
  inp.onchange = async () => {
    const f = inp.files[0]; if (!f) return;
    await setFile('music', f); player.src = blobs.music; hasMusic = true; S.musicName = f.name; save();
    toast(S.lang === 'ko' ? `🎵 ${f.name}` : `🎵 ${f.name}`); after && after();
  };
  inp.click();
}
function pickPhoto(cb) {
  const inp = $('#photoInput'); inp.value = '';
  inp.onchange = async () => { const f = inp.files[0]; if (!f) return; cb(await shrink(f)); };
  inp.click();
}
function shrink(file, max = 1280) {
  return new Promise(res => {
    const img = new Image(); img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(b => { URL.revokeObjectURL(img.src); res(b); }, 'image/jpeg', 0.86);
    }; img.src = URL.createObjectURL(file);
  });
}

/* ---------- 화면 전환 ---------- */
let editReturn = false; // 요약 카드에서 수정하러 왔을 때
function go(step, q) { if (step !== 'story') musicStop();
  S.step = step; if (q != null) S.q = q; save();
  app.innerHTML = '';
  if (step === 'cover') { theme(null); renderCover(); }
  else if (step === 'lights') { theme(null); renderLights(); }
  else if (step === 'q') { theme(S.q === 0 ? null : S.team); renderQ(); }
  else if (step === 'ready') { theme(S.team); renderReady(); }
  else if (step === 'story') { theme(S.team); window.renderStory(); }
  else if (step === 'summary') { theme(S.team); window.renderSummary(); }
  else if (step === 'save') { theme(S.team); window.renderSave(); }
}

/* ---------- 표지 ---------- */
function renderCover() {
  const started = S.team && S.step !== 'cover';
  const v = h(`<section class="view cover">
    <div class="abs" style="right:-70px;top:-60px;width:220px;height:220px;border-radius:50%;background:var(--c2)"></div>
    <div class="abs checker" style="right:0;top:130px;width:96px;height:32px;transform:skewX(-20deg)"></div>
    <svg class="abs" style="left:110px;top:200px;width:300px;height:196px" viewBox="0 0 460 300"><path d="M30,170 C30,90 120,60 190,90 S300,20 360,80 S420,220 330,240 S210,200 150,250 S30,250 30,170Z" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round" opacity=".95"/><path d="M30,170 C30,90 120,60 190,90 S300,20 360,80 S420,220 330,240 S210,200 150,250 S30,250 30,170Z" fill="none" stroke="#121214" stroke-width="1.5" stroke-dasharray="6 8"/></svg>
    <div class="lang" style="position:relative;z-index:3"><button class="chip ${S.lang === 'ko' ? 'on' : ''}" data-l="ko">KO</button><button class="chip ${S.lang === 'en' ? 'on' : ''}" data-l="en">EN</button></div>
    <div class="lights on" style="margin-top:22px"></div>
    <div class="ab" style="font-size:clamp(64px,20vw,84px);margin-top:20px;position:relative;z-index:2">LAP<br>OF<br>2026</div>
    <div style="flex:1"></div>
    <div style="font-weight:800;font-size:15px;letter-spacing:-.02em;margin-bottom:14px;position:relative">${t('sub')}</div>
    <div class="sm" style="font-size:10px;letter-spacing:.1em;color:var(--dim);margin-bottom:6px">${t('yourName')}</div>
    <input class="field" id="name" maxlength="12" placeholder="${t('namePh')}" value="${esc(S.name)}" autocomplete="off">
    <button class="cta ghost" id="music" style="flex:none;height:42px;margin-top:10px;font-size:13px">♪ ${hasMusic ? t('musicOn') + ' ✓' : t('music')} <span style="opacity:.55;font-weight:600;font-size:11px">${t('optional')}</span></button>
    <div class="musichint" style="font-size:11px;font-weight:600;color:rgba(255,255,255,.55);text-align:center;margin-top:6px;line-height:1.45;word-break:keep-all">${L({ ko: '🎧 불러온 노래는 리캡이 재생될 때 배경음악으로 같이 나와요.<br>좋아하는 노래를 넣어 보세요!', en: '🎧 Your song plays in the background while your recap runs.<br>Add a favorite!' })}</div>
    <button class="cta" id="go" style="flex:none;margin-top:10px">${started ? t('resume') : t('start')} <span style="font-size:18px">→</span></button>
    ${started ? `<button id="reset" style="margin-top:8px;font-size:12px;color:var(--dim);font-weight:700;padding:6px">${t('restart')}</button>` : ''}
    <div class="sm" style="text-align:center;font-size:8.5px;color:rgba(255,255,255,.4);margin-top:8px">${t('local')}</div>
  </section>`);
  const lg = $('.lights', v); for (let i = 0; i < 5; i++) lg.insertAdjacentHTML('beforeend', '<div><i></i><i></i></div>');
  app.appendChild(v);
  $$('[data-l]', v).forEach(b => b.onclick = () => { S.lang = b.dataset.l; document.documentElement.lang = S.lang; save(); go('cover'); });
  const inp = $('#name', v); inp.oninput = () => { S.name = inp.value.trim(); save(); };
  $('#music', v).onclick = () => pickMusic(() => go('cover'));
  $('#go', v).onclick = () => {
    S.name = inp.value.trim(); save(); audioCtx();
    if (started) { S.done ? go('summary') : go('q'); } else { S.q = 0; go('lights'); }
  };
  const rs = $('#reset', v); if (rs) rs.onclick = () => {
    if (!confirm(S.lang === 'ko' ? '기록을 지우고 처음부터 할까요?' : 'Erase everything and start over?')) return;
    const lang = S.lang, name = S.name; S = blank(); S.lang = lang; S.name = name; setFile('happy', null); setFile('sad', null); save(); go('cover');
  };
}

/* ---------- LIGHTS OUT ---------- */
function renderLights() {
  const v = h(`<section class="view" style="background:#050505;align-items:center;justify-content:center">
    <div class="abs" style="inset:0;background:repeating-linear-gradient(90deg,transparent 0 22px,rgba(255,255,255,.04) 22px 24px)"></div>
    <div class="abs speed" style="inset:0;opacity:0;transition:opacity .3s"></div>
    <div class="lights" style="position:relative"></div>
    <div class="ab" id="lo" style="font-size:clamp(52px,17vw,64px);text-align:center;margin-top:60px;opacity:0;transition:opacity .2s;position:relative">LIGHTS<br>OUT</div>
    <div id="aw" style="font-size:17px;font-weight:800;color:#fff;margin-top:20px;opacity:0;transition:opacity .4s .3s;position:relative">${esc(S.name ? t('away', nm().toUpperCase()) : 'AND AWAY WE GO!')}</div>
  </section>`);
  const lg = $('.lights', v); for (let i = 0; i < 5; i++) lg.insertAdjacentHTML('beforeend', '<div><i></i><i></i></div>');
  const sp = $('.speed', v); for (let i = 0; i < 40; i++) sp.insertAdjacentHTML('beforeend', `<i style="position:absolute;display:block;left:${rnd() * 360 - 60}px;top:${rnd() * 100}%;width:${60 + rnd() * 220}px;height:${1 + rnd() * 2}px;background:#fff;opacity:${.1 + rnd() * .4}"></i>`);
  app.appendChild(v);
  const pods = $$('.lights > div', v);
  let k = 0;
  const tick = setInterval(() => {
    if (k < 5) { $$('i', pods[k]).forEach(i => i.classList.add('lit')); beep(660, .15, .1); k++; }
    else {
      clearInterval(tick);
      setTimeout(() => {
        $$('.lit', v).forEach(i => i.classList.remove('lit')); beep(1320, .3, .14); sfx.rev();
        $('#lo', v).style.opacity = 1; $('#aw', v).style.opacity = 1; sp.style.opacity = 1;
        setTimeout(() => { if (S.step === 'lights') go('q', 0); }, 1050);
      }, 220 + Math.random() * 200);
    }
  }, 620);
  v.onclick = () => { clearInterval(tick); go('q', 0); };
}

/* ---------- 질문 ---------- */
const CH = { ko: ['나는 누구 팬?', '나의 팬 생활', '레이스', '순간', '하이라이트', '마무리'], en: ['Who I cheer for', 'My fan life', 'Races', 'Moments', 'Highlights', 'Finish'] };
const chap = i => `CHAPTER ${i + 1} · ${L({ ko: CH.ko[i], en: CH.en[i] })}`;
const Q = []; // {ch, title, sub, render(body), ok(), opt}

Q.push({ ch: 0, title: { ko: '올해 응원한 팀은?', en: 'Which team did you cheer for?' },
  ok: () => !!S.team,
  render(b) {
    const g = h('<div class="teamgrid"></div>');
    TEAM_ORDER.forEach(k => {
      const tm = TEAMS[k], col = ['ferrari', 'redbull', 'cadillac'].includes(k);
      const c = h(`<button class="tcard ${S.team === k ? 'on' : ''}" style="background:${tm.c1};color:${tm.on}"><img src="assets/logos/${col ? k : tm.logo}.png" alt="" ${k === 'mercedes' || k === 'cadillac' ? '' : ''}><span>${L(tm)}</span>${S.team === k ? '<i class="check">✓</i>' : ''}</button>`);
      if (k === 'mercedes') $('img', c).style.filter = 'brightness(0)';
      const LOGO_FIX = { mercedes: 'max-height:54px', ferrari: 'max-height:58px', redbull: 'margin-top:14px', haas: 'max-height:50px', audi: 'margin-top:16px', aston: 'margin-top:16px;max-width:86%', cadillac: 'margin-top:8px' };
      if (LOGO_FIX[k]) $('img', c).style.cssText += ';' + LOGO_FIX[k];
      if (k === 'cadillac') { c.style.border = '1px solid #444'; }
      c.onclick = () => { if (S.team !== k) { S.team = k; if (S.driver && DRIVERS[S.driver].team !== k) { /* 유지 */ } save(); } rerenderQ(); };
      g.appendChild(c);
    });
    b.appendChild(g);
  },
  cta: () => S.team ? (S.lang === 'ko' ? `${josa(L(TEAMS[S.team]), '으로', '로')} 할게요` : `Go with ${L(TEAMS[S.team])}`) : null
});

function driverCard(code, opts = {}) {
  const d = DRIVERS[code], on = opts.on, tm = TEAMS[d.team];
  const c = h(`<button class="dcard ${opts.big ? 'big' : ''} ${on ? 'on' : ''} ${opts.taken ? 'taken' : ''}" style="${on ? '' : `border-left:4px solid ${tm.c1}`}">
    <div class="tw" style="position:static;font-size:10px;opacity:.7">${esc(tm.en.toUpperCase())}</div>
    <div class="ab" style="${on ? '' : `color:${opts.big ? 'var(--ct)' : '#fff'}`}">${d.n}</div>
    <div class="tw">${esc(d.last)}</div>${d.note ? `<small>${esc(L(d.note))}</small>` : ''}
    ${opts.rank ? `<i class="rank">#${opts.rank}</i>` : on && !opts.rank ? '<i class="check">✓</i>' : ''}</button>`);
  return c;
}
Q.push({ ch: 0, title: { ko: '올해 응원한 드라이버는?', en: 'Your driver of choice?' }, sub: { ko: '고른 팀 드라이버가 먼저 나와요', en: 'Your team comes first' },
  ok: () => !!S.driver,
  render(b) {
    const order = [S.team, ...TEAM_ORDER.filter(k => k !== S.team)];
    order.forEach((k, i) => {
      b.insertAdjacentHTML('beforeend', `<div class="dgroup"><img src="${logo(k)}" alt="" style="${k === 'mercedes' ? '' : ''}">${esc(L(TEAMS[k]))}</div>`);
      const g = h('<div class="dgrid"></div>');
      Object.keys(DRIVERS).filter(c => DRIVERS[c].team === k).forEach(c => {
        const el = driverCard(c, { on: S.driver === c, big: i === 0 });
        el.onclick = () => { S.driver = c; if (!S.top5.length || S.top5[0] !== c) { S.top5 = [c, ...S.top5.filter(x => x !== c)].slice(0, 5); } save(); rerenderQ(); };
        g.appendChild(el);
      });
      b.appendChild(g);
    });
  },
  cta: () => S.driver ? (S.lang === 'ko' ? `${DRIVERS[S.driver].last} 선택 완료` : `${DRIVERS[S.driver].last} it is`) : null
});

function binary(key, a, b2) {
  return (b) => {
    [a, b2].forEach(o => {
      const c = h(`<button class="choice ${S[key] === o.v ? 'on' : ''}"><div class="emo">${o.e}</div><b>${esc(L(o.t))}</b><span>${esc(L(o.d))}</span></button>`);
      c.onclick = () => { S[key] = o.v; save(); rerenderQ(); };
      b.appendChild(c);
    });
    b.insertAdjacentHTML('beforeend', `<p class="sm" style="font-size:10px;color:var(--dim);margin-top:6px">${L({ ko: '고른 답으로 올해의 팬 유형을 찾아드려요', en: 'Your answers decide your 2026 fan type' })}</p>`);
  };
}
Q.push({ ch: 1, title: { ko: '올해 나는\n어떤 팬이었나요?', en: 'What kind of fan\nwere you this year?' }, ok: () => !!S.status,
  render: binary('status', { v: 'L', e: '🧡', t: { ko: '일편단심', en: 'One team only' }, d: { ko: '한 팀만 바라봤어요', en: 'Eyes on one team' } }, { v: 'F', e: '🌈', t: { ko: '여러 팀 응원', en: 'Many teams' }, d: { ko: '이 팀도 좋고 저 팀도 좋았어요', en: 'Love a bit of everyone' } }) });
Q.push({ ch: 1, title: { ko: '주로 어떻게 봤나요?', en: 'How did you mostly watch?' }, ok: () => !!S.watch,
  render: binary('watch', { v: 'R', e: '📺', t: { ko: '생중계', en: 'Live' }, d: { ko: '라이트 아웃을 실시간으로', en: 'Lights out, in real time' } }, { v: 'H', e: '⏩', t: { ko: '하이라이트', en: 'Highlights' }, d: { ko: '요약 영상으로 챙겨 봤어요', en: 'Caught up on highlights' } }) });

function numberQ(key, max, def, unit, onSet) {
  return (b) => {
    if (S[key] == null) { S[key] = def; save(); } if (S[key] > max) { S[key] = max; save(); }
    const v = h(`<div class="numpick"><div class="ab" id="nv">${S[key]}</div><div class="sm">${unit()}</div>
      <div class="ruler"><div class="track"></div></div><div class="rulermark"></div>
      <div class="stepper"><button data-d="-1">−</button><button data-d="1">＋</button></div></div>`);
    const tr = $('.track', v);
    for (let i = 0; i <= max; i++) { const big = max <= 10 || i % 5 === 0; tr.insertAdjacentHTML('beforeend', `<div class="tick ${big ? 'big' : ''}"><i></i>${big ? `<span>${i}</span>` : ''}</div>`); }
    b.appendChild(v);
    const ru = $('.ruler', v), nv = $('#nv', v);
    const set = (n, scroll) => { n = Math.max(0, Math.min(max, n)); if (S[key] !== n) { S[key] = n; save(); } nv.textContent = n; if (onSet) onSet(n); if (scroll) ru.scrollTo({ left: n * 16, behavior: 'smooth' }); };
    requestAnimationFrame(() => { ru.scrollLeft = S[key] * 16; });
    let tmo; ru.onscroll = () => { clearTimeout(tmo); const n = Math.round(ru.scrollLeft / 16); nv.textContent = Math.max(0, Math.min(max, n)); tmo = setTimeout(() => set(n), 80); };
    $$('.stepper button', v).forEach(x => x.onclick = () => set(S[key] + +x.dataset.d, true));
  };
}
Q.push({ ch: 1, title: { ko: '올해 레이스와 퀄리파잉,\n몇 경기나 봤나요?', en: 'How many races & qualifyings\ndid you watch?' }, sub: { ko: '그랑프리 주말 기준이에요. 생중계, 하이라이트 다 포함해서요', en: 'Per Grand Prix weekend. Live or highlights, all count' }, ok: () => S.races != null,
  render: numberQ('races', 23, 12, () => `/ 23 ${t('rounds')}`, () => updateFoot()) });
Q.push({ ch: 1, title: { ko: '새벽 경기,\n몇 번이나 버텼나요?', en: 'How many late-night races\ndid you stay up for?' },
  sub: () => L({ ko: `올해 한국 시간 자정 넘어 시작한 경기는 ${DAWN.length}번이에요:\n${DAWN.map(n => R(n).ko).join('·')}`, en: `${DAWN.length} races started after midnight in Korea: ${DAWN.map(n => R(n).en).join(', ')}` }), ok: () => S.dawn != null,
  render: b => {
    let box;
    const upd = () => {
      if (!box) return;
      if (!fullEligible()) { box.innerHTML = ''; box.classList.remove('on'); return; }
      const ko = S.lang === 'ko', opts = [['all', '🔥', ko ? '다 챙겨 봤어요' : 'Watched them all'], ['some', '👀', ko ? '가끔 봤어요' : 'Some of them'], ['main', '🏁', ko ? '본 경기만 봤어요' : 'Just the races']];
      if (box.classList.contains('on')) { $$('.hqc', box).forEach(x => x.classList.toggle('on', S.extra === x.dataset.v)); return; }
      box.innerHTML = `<b>${ko ? '23경기에 새벽 6경기까지 전부…?<br>스프린트랑 연습주행까지 챙겨 봤어요?' : 'All 23 races and every late night…?<br>Did you watch sprints and practice too?'}</b>
        <div class="hqo">${opts.map(([v, e, tx]) => `<button class="hqc ${S.extra === v ? 'on' : ''}" data-v="${v}"><span>${e}</span>${tx}</button>`).join('')}</div>`;
      box.classList.add('on');
      $$('.hqc', box).forEach(x => x.onclick = () => { S.extra = x.dataset.v; save(); upd(); sfx.pop && sfx.pop(); });
      setTimeout(() => box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    };
    numberQ('dawn', DAWN.length, 2, () => L({ ko: `번 버텼어요 🌙 (새벽 경기 총 ${DAWN.length}번)`, en: `of ${DAWN.length} late-night races 🌙` }), upd)(b);
    box = h('<div class="hiddenq"></div>'); b.appendChild(box); upd();
  } });

/* 지구본 */
// 육지 판별: 처음 한 번만 정방형 지도로 그려서 마스크로 저장 (매 프레임 geoContains 대신)
const MW = 1440, MH = 720; let LANDMASK = null;
function landMask() {
  if (LANDMASK) return LANDMASK;
  const c = document.createElement('canvas'); c.width = MW; c.height = MH; const g = c.getContext('2d');
  const pr = d3.geoEquirectangular().scale(MW / (2 * Math.PI)).translate([MW / 2, MH / 2]);
  g.beginPath(); d3.geoPath(pr, g)(topojson.feature(LAND, LAND.objects.land)); g.fill();
  const d = g.getImageData(0, 0, MW, MH).data; LANDMASK = new Uint8Array(MW * MH);
  for (let i = 0; i < LANDMASK.length; i++) LANDMASK[i] = d[i * 4 + 3] > 100 ? 1 : 0;
  return LANDMASK;
}
const isLand = (lon, lat) => { const m = landMask(); let x = Math.floor((lon + 180) / 360 * MW) % MW; if (x < 0) x += MW; const y = Math.min(MH - 1, Math.max(0, Math.floor((90 - lat) / 180 * MH))); return m[y * MW + x] === 1; };
// 글자가 길어지면 글씨 크기를 줄여서 카드 안에 다 들어가게
function fitPx(txt, base) { const n = (txt || '').length; return n <= 30 ? base : n <= 60 ? base - 2 : n <= 90 ? base - 4 : base - 5; }
function autoGrow(ta) { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 2 + 'px'; }
// 지구본 타일: 화면이 아니라 지구 표면에 붙은 칸이라 돌리면 같이 돌고, 가장자리로 갈수록 납작해짐. 칸마다 가운데와 네 모서리의 단위 벡터를 저장
const TILES = {};
function globeTiles(step) {
  if (TILES[step]) return TILES[step];
  const land = [], sea = [], rad = Math.PI / 180, vec = (lon, lat) => { const c = Math.cos(lat * rad); return [c * Math.cos(lon * rad), c * Math.sin(lon * rad), Math.sin(lat * rad)]; };
  const rows = Math.round(180 / step), dy = 180 / rows;
  for (let r = 0; r < rows; r++) {
    const lat = -90 + (r + .5) * dy, n = Math.max(3, Math.round(360 * Math.cos(lat * rad) / dy)), dx = 360 / n;
    for (let k = 0; k < n; k++) {
      const lon = -180 + (k + .5) * dx; let hit = 0;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (isLand(lon + a * dx * .33, lat + b * dy * .33)) hit++;
      if (hit >= 4) { const x = dx * .43, y = dy * .43; land.push([...vec(lon, lat), ...vec(lon - x, lat - y), ...vec(lon + x, lat - y), ...vec(lon + x, lat + y), ...vec(lon - x, lat + y)]); }
      else if (!hit && r % 2 && k % 2) sea.push(vec(lon, lat));
    }
  }
  return TILES[step] = { land, sea };
}
// 공처럼 보이게: 빛은 왼쪽 위에서 오고, 반대쪽과 가장자리는 어두워지며, 육지는 살짝 솟아 있음
const SUN = [-.46, .5, .734], BANDS = 12;
// 공의 몸통과 테두리 빛은 돌려도 그대로라 크기와 색이 바뀔 때만 다시 그림
let BALL = { key: '' };
function ballLayers(W, R0, rgb) {
  const key = [W, R0, rgb].join(); if (BALL.key === key) return BALL.cv;
  const m = W / 2, H = 1.018, cv = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = c.height = W; return c; }); let g = cv[0].getContext('2d');
  const disc = (fill, r = R0) => { g.fillStyle = fill; g.beginPath(); g.arc(m, m, r, 0, 7); g.fill(); };
  const radial = (x, y, r0, r1, stops) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
  const lx = m + SUN[0] * R0 * .8, ly = m - SUN[1] * R0 * .8, tint = a => `rgba(${rgb.join()},${a})`;
  disc(radial(m, m, R0 * .97, R0 * 1.1, [[0, tint(.34)], [1, tint(0)]]), R0 * 1.1); // 바깥으로 번지는 빛
  disc('#17171c'); disc(tint(.13));
  disc(radial(lx, ly, 0, R0 * 1.75, [[0, 'rgba(255,255,255,.2)'], [.4, 'rgba(255,255,255,.07)'], [.68, 'rgba(0,0,0,.12)'], [1, 'rgba(0,0,0,.5)']]));
  g = cv[1].getContext('2d');
  // 가장자리 테두리 빛: 해 쪽만 밝게
  g.beginPath(); g.arc(m, m, R0 * H, 0, 7); g.clip();
  g.fillStyle = radial(m - SUN[0] * R0 * .16, m + SUN[1] * R0 * .16, R0 * .98, R0 * 1.14, [[0, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,.34)']]); g.fillRect(0, 0, W, W);
  BALL = { key, cv }; return cv;
}
function paintBall(g, W, R0, rot, c1, zoom) {
  const { land, sea } = globeTiles(zoom < 1.5 ? 2.4 : zoom < 2.3 ? 1.6 : 1.2), m = W / 2, rad = Math.PI / 180, l = -rot[0] * rad, p = -rot[1] * rad;
  const sl = Math.sin(l), cl = Math.cos(l), sp = Math.sin(p), cp = Math.cos(p);
  const X = (v, i) => cl * v[i + 1] - sl * v[i], Y = (v, i) => cp * v[i + 2] - sp * (cl * v[i] + sl * v[i + 1]), Z = (v, i) => sp * v[i + 2] + cp * (cl * v[i] + sl * v[i + 1]);
  const num = parseInt(c1.slice(1), 16), rgb = [num >> 16, num >> 8 & 255, num & 255], mix = (to, k) => `rgb(${rgb.map(v => Math.round(v + (to - v) * k)).join()})`;
  const [ball, rim] = ballLayers(W, R0, rgb), H = 1.018;
  g.globalAlpha = 1; g.drawImage(ball, 0, 0);
  const u = Math.max(1, W / 620);
  g.fillStyle = '#fff';
  for (const v of sea) { const z = Z(v, 0); if (z < .06) continue; const x = m + X(v, 0) * R0, y = m - Y(v, 0) * R0; if (x < 0 || y < 0 || x > W || y > W) continue; g.globalAlpha = .05 + .2 * z; g.fillRect(x - u, y - u * z, 2 * u, 2 * u * z); }
  g.globalAlpha = 1;
  // 칸을 하나씩 그리는 편이 큰 경로 하나로 묶는 것보다 폰에서 가벼움. 같은 밝기끼리 모아 색 바꾸는 횟수를 줄임
  const top = Array.from({ length: BANDS }, () => []), pad = R0 * .05;
  const quad = (v, r) => { g.beginPath(); g.moveTo(m + X(v, 3) * r, m - Y(v, 3) * r); for (let i = 6; i < 15; i += 3) g.lineTo(m + X(v, i) * r, m - Y(v, i) * r); g.closePath(); g.fill(); };
  g.fillStyle = mix(0, .72);
  for (const v of land) {
    const z = Z(v, 0); if (z < .02) continue; const x = X(v, 0), y = Y(v, 0), px = m + x * R0, py = m - y * R0; if (px < -pad || py < -pad || px > W + pad || py > W + pad) continue;
    const lit = Math.max(0, x * SUN[0] + y * SUN[1] + z * SUN[2]) * .82 + Math.min(1, z * 1.6) * .18;
    quad(v, R0); top[Math.min(BANDS - 1, Math.floor(lit * BANDS))].push(v);
  }
  top.forEach((list, i) => { const k = i / (BANDS - 1); g.fillStyle = k < .72 ? mix(0, .62 * Math.pow(1 - k / .72, 1.15)) : mix(255, (k - .72) / .28 * .24); for (const v of list) quad(v, R0 * H); });
  g.drawImage(rim, 0, 0);
}
function globe(container, { selected, onTap, label, still, over }) {
  const wrap = h('<div class="globewrap"><canvas></canvas>' + (still ? '' : '<div class="gzoom"><button data-z="1" aria-label="zoom in">+</button><button data-z="-1" aria-label="zoom out">−</button></div>') + '</div>'); container.appendChild(wrap);
  if (still) wrap.classList.add('still');
  const cv = $('canvas', wrap), g = cv.getContext('2d');
  let rot = [-10, -25], W = 0, P, tip = null, zoom = 1;
  const ZMAX = 3;
  const size = () => { W = Math.min(1200, Math.round(wrap.offsetWidth * (devicePixelRatio || 1))); cv.width = cv.height = W; };
  const proj = () => d3.geoOrthographic().rotate(rot).scale(W * 0.45 * zoom).translate([W / 2, W / 2]).clipAngle(90);
  function draw() {
    if (!W) size(); P = proj();
    g.clearRect(0, 0, W, W); paintBall(g, W, W * 0.45 * zoom, rot, getComputedStyle(app).getPropertyValue('--c1').trim(), zoom);
    const sel = selected();
    if (!over) RACES.forEach(r => {
      if (d3.geoDistance([r.lon, r.lat], [-rot[0], -rot[1]]) > Math.PI / 2 - 0.05) return;
      const p = P([r.lon, r.lat]), k = sel.indexOf(r.r), u = W / 360;
      if (k >= 0) {
        g.fillStyle = '#fff'; g.beginPath(); g.arc(p[0], p[1] - 14 * u, 11 * u, 0, 7); g.fill();
        g.beginPath(); g.moveTo(p[0] - 6 * u, p[1] - 9 * u); g.lineTo(p[0], p[1]); g.lineTo(p[0] + 6 * u, p[1] - 9 * u); g.fill();
        g.fillStyle = '#111'; g.font = `${13 * u}px AB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label(k), p[0], p[1] - 13.5 * u);
      } else {
        g.fillStyle = '#fff'; g.fillRect(p[0] - 4 * u, p[1] - 4 * u, 8 * u, 8 * u); g.fillStyle = '#111'; g.fillRect(p[0] - 1.8 * u, p[1] - 1.8 * u, 3.6 * u, 3.6 * u);
      }
    });
    if (over) over(g, P, W);
  }
  if (still) return stillApi();
  // 드래그로 돌리기 + 두 손가락 벌리기/휠/버튼으로 확대 (유럽처럼 핀이 몰린 곳을 고르기 쉽게)
  let drag = null, moved = 0; const pts = new Map(); let pinch = null;
  // 손가락(또는 마우스) 아래 있는 곳 쪽으로 다가가며 확대
  const setZoom = (z, cx, cy) => {
    const z0 = zoom; zoom = Math.max(1, Math.min(ZMAX, z)); if (zoom === z0) return;
    if (cx != null && P && zoom > z0) { const rc = cv.getBoundingClientRect(), k = W / rc.width; const ll = P.invert([(cx - rc.left) * k, (cy - rc.top) * k]);
      if (ll && d3.geoDistance(ll, [-rot[0], -rot[1]]) < Math.PI / 2) { const f = 1 - z0 / zoom; let dl = ll[0] + rot[0]; dl = ((dl + 540) % 360) - 180; rot = [rot[0] - dl * f, Math.max(-70, Math.min(70, rot[1] - (ll[1] + rot[1]) * f))]; } }
    wrap.classList.toggle('zoomed', zoom > 1.05); tip && tip.remove(); schedule(); };
  cv.addEventListener('pointerdown', e => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); cv.setPointerCapture(e.pointerId);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: zoom }; drag = null; moved = 99; return; }
    drag = { x: e.clientX, y: e.clientY, r: rot.slice() }; moved = 0;
  });
  cv.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pts.size >= 2) { const [a, b] = [...pts.values()]; setZoom(pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / Math.max(10, pinch.d), (a.x + b.x) / 2, (a.y + b.y) / 2); return; }
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
    const sp = 0.45 / zoom; rot = [drag.r[0] + dx * sp, Math.max(-70, Math.min(70, drag.r[1] - dy * sp))]; schedule();
  });
  const lift = e => { pts.delete(e.pointerId); if (pts.size < 2 && pinch) { pinch = null; const o = [...pts.values()][0]; drag = o ? { x: o.x, y: o.y, r: rot.slice() } : null; return true; } return false; };
  cv.addEventListener('pointercancel', e => { lift(e); drag = null; });
  cv.addEventListener('pointerup', e => {
    if (lift(e)) return;
    const was = drag; drag = null; if (!was || moved > 8) return;
    const rc = cv.getBoundingClientRect(), k = W / rc.width, x = (e.clientX - rc.left) * k, y = (e.clientY - rc.top) * k;
    let best = null, bd = 26 * k;
    RACES.forEach(r => { if (d3.geoDistance([r.lon, r.lat], [-rot[0], -rot[1]]) > Math.PI / 2 - 0.05) return; const p = P([r.lon, r.lat]); const d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = r; } });
    if (best) { onTap(best.r); showTip(best); draw(); }
  });
  cv.addEventListener('wheel', e => { e.preventDefault(); setZoom(zoom * Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY); }, { passive: false });
  $$('.gzoom button', wrap).forEach(b => b.onclick = () => setZoom(zoom * (+b.dataset.z > 0 ? 1.6 : 1 / 1.6)));
  function showTip(r) {
    tip && tip.remove(); const p = P([r.lon, r.lat]), k = wrap.getBoundingClientRect().width / W;
    if (p[0] < 0 || p[1] < 0 || p[0] > W || p[1] > W) return;
    tip = h(`<div class="gptip" style="left:${p[0] * k}px;top:${p[1] * k}px">${esc(raceName(r))}<small>R${String(r.r).padStart(2, '0')} · ${esc(r.venue)}</small></div>`);
    wrap.appendChild(tip); if (!still) setTimeout(() => tip && tip.remove(), 1600);
  }
  let raf; const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
  // 리캡용: 손으로는 못 돌리고, 직관 경기 쪽으로 천천히 돌아가서 멈춤
  function stillApi() {
    let spinId = 0; // 도는 중에 다른 곳으로 넘기면 앞의 회전은 그만둠
    return { draw, set(lon, lat) { spinId++; rot = [-lon, -lat]; draw(); }, spinTo(rn, ms = 1800, cont, noTip) { const id = ++spinId;
      const r = R(rn), to = [-r.lon, -r.lat], from = cont ? rot.slice() : [to[0] + 150, to[1] + 14]; if (cont) { while (to[0] - from[0] > 180) to[0] -= 360; while (to[0] - from[0] < -180) to[0] += 360; } rot = from.slice(); let t0 = null; tip && tip.remove();
      const step = t => { if (id !== spinId) return; if (t0 == null) t0 = t; const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
        rot = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e]; draw(); if (k < 1) requestAnimationFrame(step); else if (!noTip) showTip(r); };
      document.fonts.load('13px AB').then(() => requestAnimationFrame(step), () => requestAnimationFrame(step));
    }, show(rn) { const r = R(rn); rot = [-r.lon, -r.lat]; draw(); showTip(r); } };
  }
  const api = { draw, focus(rn) { const r = R(rn); rot = [-r.lon, -r.lat]; draw(); showTip(r); } };
  document.fonts.load('13px AB').then(() => requestAnimationFrame(draw));
  return api;
}
function gpChips(b, onPick, isOn) {
  const row = h('<div class="gplist"></div>');
  RACES.forEach(r => { const c = h(`<button class="chip ${isOn(r.r) ? 'on' : ''}">R${r.r} ${esc(S.lang === 'ko' ? r.ko : r.en)}</button>`); c.onclick = () => onPick(r.r); row.appendChild(c); });
  b.appendChild(row);
}
Q.push({ ch: 2, title: { ko: '베스트 레이스 TOP 3', en: 'Your best races, TOP 3' }, sub: { ko: '지구본을 돌려서 GP 핀을 탭하세요 (순서대로 1·2·3위)', en: 'Spin the globe and tap a GP pin (1st, 2nd, 3rd)' },
  ok: () => S.best.length === 3,
  render(b) {
    const tog = n => { const i = S.best.indexOf(n); if (i >= 0) S.best.splice(i, 1); else if (S.best.length < 3) S.best.push(n); else toast(L({ ko: '3개까지 고를 수 있어요. 뺄 경기를 먼저 탭하세요', en: 'Max 3 — tap one to remove it first' })); save(); slots(); updateFoot(); };
    const gl = globe(b, { selected: () => S.best, onTap: tog, label: k => String(k + 1) });
    const sl = h('<div class="slots"></div>'); b.appendChild(sl);
    function slots() {
      sl.innerHTML = ''; for (let i = 0; i < 3; i++) { const n = S.best[i]; const el = h(`<button class="slot ${n ? 'on' : ''}"><span class="ab">${i + 1}</span><div>${n ? esc(raceName(R(n))) : L({ ko: '비어 있음', en: 'Empty' })}</div></button>`); if (n) el.onclick = () => tog(n); sl.appendChild(el); }
      gl.draw(); $$('.gplist .chip', b).forEach((c, i) => c.classList.toggle('on', S.best.includes(i + 1)));
    }
    gpChips(b, n => { gl.focus(n); tog(n); }, n => S.best.includes(n));
    slots();
  }
});
Q.push({ ch: 2, title: { ko: '직관 간 경기가 있나요?', en: 'Did you go to a race?' }, sub: { ko: '여러 개 골라도 돼요', en: 'Pick as many as you went to' },
  ok: () => S.live.length > 0 || S.liveNone,
  render(b) {
    const tog = n => { const i = S.live.indexOf(n); i >= 0 ? S.live.splice(i, 1) : S.live.push(n); S.liveNone = false; save(); refresh(); };
    const gl = globe(b, { selected: () => S.live, onTap: tog, label: () => '★' });
    const none = h(`<button class="chip gnone ${S.liveNone ? 'on' : ''}">🛋 ${L({ ko: '올해는 직관 안 갔어요', en: "Didn't go this year" })}</button>`);
    none.onclick = () => { S.liveNone = !S.liveNone; if (S.liveNone) S.live = []; save(); refresh(); };
    b.appendChild(none);
    gpChips(b, n => { gl.focus(n); tog(n); }, n => S.live.includes(n));
    function refresh() { none.classList.toggle('on', S.liveNone); gl.draw(); $$('.gplist .chip', b).forEach((c, i) => c.classList.toggle('on', S.live.includes(i + 1))); updateFoot(); }
  }
});

function momentQ(key, emoji) {
  return (b) => {
    const cur = S[key] || {};
    let tab = cur.src === 'T' ? 'T' : 'D'; // 직접 입력('C')은 탭이 아니라 아래 칸
    const chips = h(`<div class="chips"><button class="chip" data-s="T">${esc(L(TEAMS[S.team]))}</button><button class="chip" data-s="D">${DRIVERS[S.driver].n} ${esc(DRIVERS[S.driver].last)}</button></div>`);
    b.appendChild(chips);
    const list = h('<div></div>'); b.appendChild(list);
    const cu = h(`<div class="custom ${cur.src === 'C' ? 'on' : ''}"><h4>✎ ${t('custom')}</h4>
      <textarea class="field" rows="2" maxlength="60" placeholder="${t('customPh')}">${esc(cur.text || '')}</textarea>
      <div class="photo"><label>${t('addPhoto')}</label><img class="hide" alt=""><button class="chip hide" data-x>${t('removePhoto')}</button></div><p class="phint">${L({ ko: '💡 가로로 긴 사진이 잘 어울려요. 가운데를 기준으로 잘려요', en: '💡 Landscape photos work best. They are cropped from the center' })}</p></div>`);
    b.appendChild(cu);
    const ta = $('textarea', cu), img = $('img', cu), rm = $('[data-x]', cu);
    fileURL(key).then(u => { if (u) { img.src = u; img.classList.remove('hide'); rm.classList.remove('hide'); } });
    ta.oninput = () => { S[key] = { src: 'C', text: ta.value.trim() }; save(); cu.classList.add('on'); draw(); updateFoot(); };
    $('label', cu).onclick = () => pickPhoto(async bl => { await setFile(key, bl); img.src = blobs[key]; img.classList.remove('hide'); rm.classList.remove('hide'); });
    rm.onclick = async () => { await setFile(key, null); img.classList.add('hide'); rm.classList.add('hide'); };
    function draw() {
      $$('.chip', chips).forEach(c => c.classList.toggle('on', c.dataset.s === tab));
      list.innerHTML = '';
      const src = tab === 'T' ? MOMENTS['T:' + S.team] : MOMENTS['D:' + S.driver];
      const arr = (src && src[key === 'happy' ? 'happy' : 'sad']) || [];
      if (!arr.length) list.innerHTML = `<p class="empty">${L({ ko: '예시가 없어요. 직접 입력해 주세요', en: 'No examples here — write your own' })}</p>`;
      if (arr.length) list.insertAdjacentHTML('beforeend', `<p class="ainote">${L({ ko: '✨ AI가 기사들을 확인해서 추천한 예시예요.<br>나만의 순간이 있다면 아래에 직접 적고 사진도 첨부할 수 있어요', en: '✨ These examples were suggested by AI from news reports.<br>Got your own moment? Write it below and add a photo too' })}</p>`);
      // off = 목록에서만 숨김(전에 고른 답과 경기 설명은 유지), ord = 보여줄 순서. 저장되는 번호 i는 원래 자리 그대로
      arr.map((m0, i) => ({ m0, i, o: m0.ord ?? i })).filter(x => !x.m0.off).sort((a, b) => a.o - b.o).forEach(({ m0, i }, no) => { const m = locM(m0);
        const on = S[key] && S[key].src === tab && S[key].i === i;
        const el = h(`<button class="opt ${on ? 'on' : ''}"><span class="ab">${no + 1}</span><span class="t"><small>${esc(m.when)}</small><b>${esc(m.what)} ${m.hot ? '<span class="hot">🔥</span>' : ''}</b></span>${on ? '<i class="check" style="position:static">✓</i>' : ''}</button>`);
        el.onclick = () => { S[key] = { src: tab, i, text: '' }; ta.value = ''; cu.classList.remove('on'); save(); draw(); updateFoot(); };
        list.appendChild(el);
      });
    }
    $$('.chip', chips).forEach(c => c.onclick = () => { tab = c.dataset.s; draw(); });
    draw();
  };
}
function customHint(b) {
  const el = h(`<button class="chint">${L({ ko: '👇 원하는 게 없다면 맨 아래에서 직접 입력할 수 있어요', en: "👇 Can't find yours? Write your own at the bottom" })}</button>`);
  el.onclick = () => { const c = $('.custom', b); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  b.appendChild(el);
}
const momentOk = k => () => !!S[k] && (S[k].src !== 'C' || !!S[k].text);
Q.push({ ch: 3, title: { ko: '소리 질렀던 순간은? 😆', en: 'The moment you screamed 😆' }, ok: momentOk('happy'), render: momentQ('happy') });
Q.push({ ch: 3, title: { ko: '가장 마음 아팠던 순간은? 💔', en: 'The moment that hurt most 💔' }, ok: momentOk('sad'), render: momentQ('sad') });

Q.push({ ch: 3, title: { ko: '올해의 오버테이크 🏎', en: 'Overtake of your year 🏎' }, sub: { ko: 'F1 공식 팬 투표 \'이달의 오버테이크\' 수상작 6개와, 시즌 최고 추월로 뽑힌 \'올해의 오버테이크\' 우승작을 모았어요', en: "F1's fan-voted Overtake of the Month winners, plus the Overtake of the Season" },
  ok: () => !!S.overtake && (S.overtake.id || S.overtake.text),
  render(b) {
    customHint(b);
    OVERTAKES.forEach((o, i) => {
      const d = DRIVERS[o.d], on = S.overtake && S.overtake.id === o.id;
      const el = h(`<button class="opt ${on ? 'on' : ''}"><span class="ab" style="opacity:1;width:auto;font-size:20px;color:${on ? 'inherit' : ctOf(TEAMS[d.team])}">${d.n}</span><span class="t"><small>${esc(L(o))}${o.winner ? ' 🏆' : ''}</small><b>${esc(d.last)} · ${esc(S.lang === 'ko' ? o.tko : o.ten)}</b><em class="od">${esc(S.lang === 'ko' ? o.dko : o.den)}</em></span></button>`);
      el.onclick = () => { S.overtake = { id: o.id }; save(); rerenderQ(); };
      b.appendChild(el);
    });
    const cu = h(`<div class="custom ${S.overtake && S.overtake.text ? 'on' : ''}"><h4>✎ ${t('custom')}</h4><textarea class="field" rows="2" maxlength="50" placeholder="${L({ ko: '예) 몬자 1랩, 내 최애가 3대 추월', en: 'e.g. Lap 1 at Monza, 3 cars at once' })}">${esc((S.overtake && S.overtake.text) || '')}</textarea><p class="empty" style="padding:6px 0 0;font-size:11px">${L({ ko: '직접 입력하면 레이싱 그래픽 카드로 만들어줘요', en: 'We turn it into a racing graphic card' })}</p></div>`);
    $('textarea', cu).oninput = e => { S.overtake = { text: e.target.value.trim() }; save(); cu.classList.add('on'); $$('.opt', b).forEach(o => o.classList.remove('on')); updateFoot(); };
    b.appendChild(cu);
  }
});

function radioCard(r, opts = {}) {
  const d = DRIVERS[r.d], tm = TEAMS[d.team], col = ['ferrari', 'redbull', 'cadillac'].includes(d.team);
  return h(`<button class="radio ${opts.on ? 'on' : ''}"><div class="rhead"><span class="rname"><span style="color:${ctOf(tm)}">${esc(d.last)}</span> RADIO</span>${wave(30, ctOf(tm))}<span class="rnum" style="color:${ctOf(tm)}">${d.n}</span><img src="assets/logos/${col ? d.team : tm.logo}.png" alt=""${d.team === 'ferrari' ? ' class="lgsm"' : ''}></div>
    <div class="rline" style="background:${tm.c1}"></div><div class="rq"><b>"${esc(r.q)}"</b><span>${S.lang === 'ko' ? `"${esc(r.ko)}" · ` : ''}${esc(L(r.who))}</span></div></button>`);
}
Q.push({ ch: 3, title: { ko: '올해의 팀 라디오 📻', en: 'Team radio of the year 📻' }, sub: { ko: '올해 팬들 사이에서 가장 화제가 됐던 팀 라디오를 모아봤어요', en: 'The team radio messages fans talked about most this year' },
  ok: () => !!S.radio && (S.radio.id ? RADIOS.some(r => r.id === S.radio.id) : !!(S.radio.text && S.radio.d && S.radio.gp)),
  render(b) {
    let cat = 'all';
    customHint(b);
    const chips = h(`<div class="chips">${[['all', { ko: `전체 ${RADIOS.length}`, en: `All ${RADIOS.length}` }], ['joy', { ko: '감동', en: 'Joy' }], ['fun', { ko: '웃김', en: 'Funny' }], ['rage', { ko: '분노', en: 'Rage' }]].map(([k, l]) => `<button class="chip" data-c="${k}">${L(l)}</button>`).join('')}</div>`);
    b.appendChild(chips); const list = h('<div></div>'); b.appendChild(list);
    const cr = S.radio && !S.radio.id ? S.radio : {};
    const cu = h(`<div class="custom ${cr.text || cr.d ? 'on' : ''}"><h4>✎ ${t('custom')}</h4><p style="font-size:11.5px;color:var(--dim);margin-top:4px;font-weight:600">${L({ ko: '세 가지를 다 채우면 라디오 카드로 만들어줘요', en: 'Fill all three to make your radio card' })}</p>
      <div class="rcustom"><label>${L({ ko: '① 누구의 무전인가요?', en: '① Whose radio?' })}</label><div class="rdrv"></div>
      <label>${L({ ko: '② 라디오 멘트', en: '② What was said' })}</label><textarea class="field" data-k="text" rows="2" maxlength="150" placeholder="${L({ ko: '기억나는 무전을 적어 주세요', en: 'Type the radio message' })}">${esc(cr.text || '')}</textarea>
      <label>${L({ ko: '③ 어느 그랑프리였나요?', en: '③ Which Grand Prix?' })}</label><div class="rgp"></div>
      ${S.lang === 'ko' ? `<label>④ 한국어 해석 <span style="opacity:.6;font-weight:600">(선택 · 영어로 적었다면 리캡에서 아래에 같이 보여줘요)</span></label><textarea class="field" data-k="ko" rows="1" maxlength="150" placeholder="예) 타이어가 다 끝났어!">${esc(cr.ko || '')}</textarea>` : ''}</div></div>`);
    let selD = cr.d || '', selG = cr.gp || null;
    const upd = () => { const kt = $('[data-k="ko"]', cu); S.radio = { text: $('[data-k="text"]', cu).value.trim(), d: selD, gp: selG, ko: kt ? kt.value.trim() : (cr.ko || '') }; save(); cu.classList.add('on'); $$('.radio', list).forEach(o => o.classList.remove('on')); updateFoot(); };
    const rdrv = $('.rdrv', cu), rgp = $('.rgp', cu);
    function drawPick() {
      rdrv.innerHTML = Object.keys(DRIVERS).sort((a, b2) => TEAM_ORDER.indexOf(DRIVERS[a].team) - TEAM_ORDER.indexOf(DRIVERS[b2].team)).map(c => { const d = DRIVERS[c], tm = TEAMS[d.team]; return `<button data-d="${c}" class="${selD === c ? 'on' : ''}" style="--tc:${tm.c1};--to:${tm.on}"><b>${d.n}</b><span>${esc(d.last)}</span></button>`; }).join('');
      rgp.innerHTML = RACES.map(r => `<button data-g="${r.r}" class="chip ${selG === r.r ? 'on' : ''}">R${r.r} ${esc(S.lang === 'ko' ? r.ko : r.en)}</button>`).join('');
      $$('[data-d]', rdrv).forEach(x => x.onclick = () => { selD = x.dataset.d; drawPick(); upd(); });
      $$('[data-g]', rgp).forEach(x => x.onclick = () => { selG = +x.dataset.g; drawPick(); upd(); });
    }
    drawPick();
    $$('textarea', cu).forEach(ta => { ta.oninput = () => { autoGrow(ta); upd(); }; requestAnimationFrame(() => autoGrow(ta)); });
    b.appendChild(cu);
    function draw() {
      $$('.chip', chips).forEach(c => c.classList.toggle('on', c.dataset.c === cat)); list.innerHTML = '';
      RADIOS.filter(r => cat === 'all' || r.cat === cat).forEach(r => { const el = radioCard(r, { on: S.radio && S.radio.id === r.id }); el.onclick = () => { S.radio = { id: r.id }; save(); cu.classList.remove('on'); $$('textarea', cu).forEach(x => x.value = ''); selD = ''; selG = null; drawPick(); draw(); updateFoot(); }; list.appendChild(el); });
    }
    $$('.chip', chips).forEach(c => c.onclick = () => { cat = c.dataset.c; draw(); }); draw();
  }
});

Q.push({ ch: 4, title: { ko: '올해의 드라이버 TOP 5', en: 'Your driver TOP 5' }, sub: { ko: '1번은 내 드라이버예요. 탭해서 2~5위를 채우세요', en: 'Your driver is #1. Tap to fill 2–5' },
  ok: () => S.top5.length === 5,
  render(b) {
    if (S.driver && S.top5[0] !== S.driver) { S.top5 = [S.driver, ...S.top5.filter(x => x !== S.driver)].slice(0, 5); save(); }
    const sl = h('<div class="t5slots"></div>'); b.appendChild(sl);
    const grid = h('<div class="dgrid" style="grid-template-columns:repeat(4,minmax(0,1fr))"></div>'); b.appendChild(grid);
    function draw() {
      sl.innerHTML = '';
      for (let i = 0; i < 5; i++) {
        const c = S.top5[i];
        if (c) { const d = DRIVERS[c], tm = TEAMS[d.team]; const el = h(`<button class="t5slot f" style="background:${tm.c1};color:${tm.on}"><div class="sm">#${i + 1}${i === 0 ? ' 🔒' : ''}</div><div class="ab">${d.n}</div><div class="tw">${esc(d.last)}</div></button>`); if (i) el.onclick = () => { S.top5.splice(i, 1); save(); draw(); updateFoot(); }; sl.appendChild(el); }
        else sl.appendChild(h(`<div class="t5slot"><div class="sm" style="color:var(--ct)">#${i + 1}</div><div class="plus">＋</div></div>`));
      }
      grid.innerHTML = '';
      Object.keys(DRIVERS).sort((a, b2) => DRIVERS[a].pos - DRIVERS[b2].pos).forEach(c => {
        const k = S.top5.indexOf(c); const el = driverCard(c, { taken: k === 0, rank: k > 0 ? k + 1 : 0 });
        el.style.height = '84px'; el.classList.add('mini'); const sm = $('small', el); sm && sm.remove();
        el.onclick = () => { if (k === 0) return; if (k > 0) S.top5.splice(k, 1); else if (S.top5.length < 5) S.top5.push(c); else return toast(L({ ko: '5명이 다 찼어요. 위에서 빼고 다시 골라요', en: 'Full — remove one above first' })); save(); draw(); updateFoot(); };
        grid.appendChild(el);
      });
    }
    draw();
  },
  cta: () => S.top5.length === 5 ? L({ ko: '카드팩 만들기 🎴', en: 'Make my card pack 🎴' }) : null
});

Q.push({ ch: 5, title: { ko: '나의 2026,\n점수와 한 단어로!', en: 'Your 2026:\na score and one word' },
  ok: () => !!S.word && (S.word.i != null || S.word.text),
  render(b) {
    b.appendChild(h(`<h4 class="wordh">💬 ${L({ ko: '② 한 단어로 하면?', en: '② In one word?' })}</h4>`));
    const w = h('<div class="words"></div>'); b.appendChild(w);
    WORDS.forEach((x, i) => { const el = h(`<button class="word ${S.word && S.word.i === i ? 'on' : ''}">${esc(L(x))} ${x.e}</button>`); el.onclick = () => { S.word = { i }; save(); rerenderQ(); }; w.appendChild(el); });
    const cu = h(`<div class="custom ${S.word && S.word.text ? 'on' : ''}" style="margin-top:16px"><h4>✎ ${t('custom')}</h4><input class="field" maxlength="10" placeholder="${L({ ko: '한 단어', en: 'One word' })}" value="${esc((S.word && S.word.text) || '')}" style="margin-top:10px;height:46px;font-size:16px"></div>`);
    const EMO = ['🏁', '🔥', '😭', '🎉', '💪', '😱', '🤯', '❤️', '🍀', '⭐', '🏆', '😤'];
    const curE = (S.word && S.word.e) || '🏁';
    cu.insertAdjacentHTML('beforeend', `<div class="emopick"><small>${L({ ko: '리캡에서 쏟아질 이모지', en: 'Emoji for your recap' })}</small><div>${EMO.map(x => `<button class="${S.word && S.word.text && x === curE ? 'on' : ''}" data-e="${x}">${x}</button>`).join('')}</div></div>`);
    const setE = x => { $$('[data-e]', cu).forEach(o => o.classList.toggle('on', o.dataset.e === x)); };
    $$('[data-e]', cu).forEach(btn => btn.onclick = () => { const txt = $('input', cu).value.trim(); S.word = { text: txt, e: btn.dataset.e }; save(); setE(btn.dataset.e); cu.classList.add('on'); $$('.word', w).forEach(o => o.classList.remove('on')); updateFoot(); });
    $('input', cu).oninput = e => { const em = (S.word && S.word.e) || '🏁'; S.word = { text: e.target.value.trim(), e: em }; save(); setE(em); cu.classList.add('on'); $$('.word', w).forEach(o => o.classList.remove('on')); updateFoot(); };
    b.appendChild(cu);
    if (!S.score) { S.score = 7; save(); }
    const sc = h(`<div class="score" style="margin:0 0 18px"><h4>🏁 ${L({ ko: '① 2026 시즌 점수는?', en: '① Rate your 2026 season' })}</h4>
      <div class="sctop"><b class="ab">${S.score}</b><span>/ 10</span></div>
      <input type="range" min="1" max="10" step="1" value="${S.score}" style="--p:${(S.score - 1) / 9 * 100}%">
      <div class="scticks">${Array.from({ length: 10 }, (_, i) => `<span>${i + 1}</span>`).join('')}</div></div>`);
    $('input', sc).oninput = e => { const v = +e.target.value; S.score = v; save(); $('.sctop b', sc).textContent = v; e.target.style.setProperty('--p', (v - 1) / 9 * 100 + '%'); };
    b.insertBefore(sc, b.firstChild);
  }
});
Q.push({ ch: 5, title: { ko: '2027 시즌에게\n무전 한 줄 보내기 📻', en: 'Send one radio message\nto the 2027 season 📻' }, sub: { ko: '리캡 마지막에 팀 라디오 카드로 나와요', en: 'It closes your recap as a radio card' },
  ok: () => !!S.msg.trim(),
  render(b) {
    const c = h(`<div class="wradio"><div class="h"><div><div class="ic">📻</div><div><b>${esc(nm())} → ${L({ ko: '2027 시즌', en: '2027 season' })}</b><small>TEAM RADIO · ${L({ ko: '2027 개막전', en: '2027 OPENER' })}</small></div></div>${wave(16, 'var(--c1)').replace('class="wave"', 'class="wave" style="max-width:60px;color:var(--ink)"')}</div><div class="l"></div>
      <textarea maxlength="120" style="font-size:${fitPx(S.msg, 18)}px" placeholder="${L({ ko: '예) 내년에도 같이 신나게 달리자!', en: 'e.g. Let’s race together again!' })}">${esc(S.msg)}</textarea><div class="sm" style="text-align:right;padding:0 14px 10px;font-size:9px;color:#999" id="cnt">${S.msg.length} / 120</div></div>`);
    b.appendChild(c);
    const ta = $('textarea', c); ta.oninput = () => { S.msg = ta.value; save(); ta.style.fontSize = fitPx(S.msg, 18) + 'px'; autoGrow(ta); $('#cnt', c).textContent = `${S.msg.length} / 120`; updateFoot(); }; requestAnimationFrame(() => autoGrow(ta));
    const ex = h(`<div class="chips" style="margin-top:14px">${(S.lang === 'ko' ? ['내년에도 달리자!', '서킷에서 만나!', '더 응원할게!'] : ['Let’s race again!', 'See you trackside', 'I’ll cheer louder!']).map(s => `<button class="chip">💡 ${esc(s)}</button>`).join('')}</div>`);
    $$('.chip', ex).forEach(x => x.onclick = () => { ta.value = x.textContent.replace('💡 ', ''); ta.oninput(); });
    b.appendChild(ex);
  },
  cta: () => S.msg.trim() ? t('toRecap') : null
});

/* 질문 화면 그리기 */
let qview;
function renderQ() {
  const q = Q[S.q]; const n = Q.length;
  qview = h(`<section class="view">
    <div class="qtop"><button class="rbtn" id="back" aria-label="back">←</button><div class="qbar"><i style="width:${(S.q + 1) / n * 100}%"></i></div><span>${String(S.q + 1).padStart(2, '0')}/${n}</span><button class="rbtn" id="fwd" aria-label="forward">→</button></div>
    <div class="qhead"><small>${esc(chap(q.ch))}</small><h2>${esc(L(q.title))}</h2>${q.sub ? `<p>${esc(typeof q.sub === 'function' ? q.sub() : L(q.sub))}</p>` : ''}</div>
    <div class="qbody"></div>
    <div class="qfoot"><button class="cta" id="next"></button></div></section>`);
  app.appendChild(qview);
  q.render($('.qbody', qview));
  $('#back', qview).onclick = () => { if (editReturn) return go('summary'); S.q > 0 ? go('q', S.q - 1) : go('cover'); };
  $('#fwd', qview).onclick = () => advance();
  $('#next', qview).onclick = () => advance();
  updateFoot();
}
function rerenderQ() { const st = $('.qbody', qview)?.scrollTop || 0; go('q'); const b = $('.qbody', qview); if (b) b.scrollTop = st; }
function updateFoot() {
  if (!qview) return; const q = Q[S.q], ok = q.ok(); const btn = $('#next', qview), fwd = $('#fwd', qview);
  btn.disabled = !ok; fwd.disabled = !ok;
  btn.textContent = editReturn ? t('done') + ' ✓' : (ok && q.cta && q.cta()) || t('next');
}
function advance() {
  if (!Q[S.q].ok()) return;
  if (editReturn) { editReturn = false; return go('summary'); }
  sfx.whoosh(.04);
  if (S.q < Q.length - 1) go('q', S.q + 1);
  else { S.done = true; save(); go('ready'); }
}
function renderReady() {
  const ko = S.lang === 'ko';
  const v = h(`<section class="view ready">
    <div class="abs checker" style="left:-20px;right:-20px;top:0;height:120px;background-size:30px 30px;transform:skewY(-6deg) translateY(-40px)"></div>
    <div class="abs" style="right:-90px;bottom:120px;width:280px;height:280px;border-radius:50%;background:var(--c1)"></div>
    <div class="abs" style="left:-60px;bottom:-60px;width:200px;height:200px;border-radius:50%;border:24px solid var(--c2)"></div>
    <div style="flex:1"></div>
    <div class="ab fadeup" style="font-size:clamp(40px,12.4vw,54px);padding:0 22px;position:relative">CHEQUERED<br><span style="color:var(--ct)">FLAG!</span> 🏁</div>
    <div class="fadeup d1" style="padding:16px 22px 0;font-size:22px;font-weight:900;letter-spacing:-.04em;line-height:1.35;position:relative">${ko ? `${esc(nm())}, 드디어 다 했어요!<br>이제 나의 2026을 돌아볼까요?` : `That's every question, ${esc(nm())}!<br>Ready to look back on your 2026?`}</div>
    <div class="fadeup d2" style="padding:10px 22px 0;font-size:13.5px;color:var(--dim);font-weight:600;position:relative">${ko ? (hasMusic ? '소리를 켜고 보면 더 좋아요 🔊' : '화면을 탭하면 넘어가요 · 언제든 뒤로 갈 수 있어요') : (hasMusic ? 'Turn your sound on 🔊' : 'Tap to move on · go back anytime')}</div>
    <div style="flex:1.2"></div>
    <div class="qfoot" style="position:relative"><button class="cta ghost sq" id="rb" aria-label="back">←</button><button class="cta" id="rg">${ko ? '리캡 시작하기 ▶' : 'Start my recap ▶'}</button></div></section>`);
  app.appendChild(v);
  requestAnimationFrame(() => requestAnimationFrame(() => v.classList.add('play')));
  $('#rb', v).onclick = () => go('q', Q.length - 1);
  $('#rg', v).onclick = () => { audioCtx(); sfx.rev(); go('story'); };
}
window.editQ = i => { editReturn = true; go('q', i); };

