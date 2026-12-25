/* Lap of 2026 — 올해의 칭호: 이미 고른 답으로만 정함. 가장 어려운 칭호가 대표, 나머지는 '이것도 달성' */
'use strict';

// 등급: F1 섹터 색처럼 옐로 < 그린 < 퍼플, 그 위에 히든(금)
const TIERS = { 1: { ko: '옐로', en: 'Yellow', c: '#FFD400' }, 2: { ko: '그린', en: 'Green', c: '#22D36B' }, 3: { ko: '퍼플', en: 'Purple', c: '#B65CFF' }, 4: { ko: '히든', en: 'Hidden', c: 'linear-gradient(125deg,#9A6516,#F6DB8C 20%,#C48A28 40%,#FFF4CC 54%,#B97C20 70%,#F1CC6C 86%,#94600F)' } };

// 칭호 이유: [큰 숫자, 단위, 설명]
const tL = (a, b) => S.lang === 'ko' ? a : b;
const tRace = n => S.lang === 'ko' ? R(n).ko : R(n).en.replace('-Catalunya', '');
const tList = l => l.slice(0, 3).map(tRace).join(' · ') + (l.length > 3 ? tL(` 외 ${l.length - 3}`, ` +${l.length - 3}`) : '');
const tRaces = l => [l.length, tL('경기', l.length > 1 ? 'races' : 'race'), tList(l)];
const tLive = () => S.live.slice().sort((a, b) => a - b);
const tPos = n => { const x = R(n).res[S.driver]; return x ? +x[0] || 99 : 99; };
const tTeams = () => new Set(S.top5.map(c => DRIVERS[c].team)).size;
const tArea = n => { const lon = R(n).lon; return lon > 140 ? 'O' : lon > 45 ? 'A' : lon < -30 ? 'M' : 'E'; };
const wRaces = (ko, en) => () => [S.races, '/23', tL(ko, en)], wDawn = () => [S.dawn, '/' + DAWN.length, tL('버텨 낸 새벽 경기', 'late nights survived')], wLive = () => tRaces(tLive());
const wDrv = () => ['P' + DRIVERS[S.driver].pos, '', tL(DRIVERS[S.driver].ko, DRIVERS[S.driver].en)];

/* 같은 등급에서는 위에 있을수록 먼저. g: 같은 묶음은 가장 높은 것만 받음
   c: 조건, m: 가린 조건(없으면 숫자만 ?로 가림), d: 두 줄 설명, w: 이유 */
const TITLES = [
  { t: 4, g: 'full', e: '🏆', ko: ['풀 레이스', '디스턴스'], en: ['Full Race', 'Distance'], on: () => fanType() === 'FULL',
    c: ['모든 경기 + 연습주행까지', 'Every single session'], dko: ['연습주행부터 체커기까지', '한 바퀴도 놓치지 않았어요'], den: ['From FP1 to the flag,', 'you never missed a lap'], w: wRaces('2026 시즌 전 경기', 'every race of 2026') },
  { t: 4, g: 'live', e: '🏠', ko: ['서킷이', '본가인 사람'], en: ['Lives at', 'the Circuit'], on: () => S.live.length >= 10,
    c: ['직관 10경기 이상', 'Trackside at 10+ races'], dko: ['집보다 그랜드스탠드에서', '보낸 주말이 더 많았어요'], den: ['More weekends in the stands', 'than on the sofa'], w: wLive },
  { t: 4, g: 'zone', e: '🌐', ko: ['시차', '없는 사람'], en: ['No Such Thing', 'as Jet Lag'], on: () => S.dawn >= DAWN.length && S.live.length >= 3,
    c: ['새벽 경기 전부 + 직관 3경기 이상', 'All late nights + 3 trackside'], dko: ['새벽에도 서킷에서도', '늘 레이스 시간에 살았어요'], den: ['At 3AM or trackside,', 'you live on race time'], w: wDawn },

  { t: 3, g: 'globe', e: '🌏', ko: ['지구 한 바퀴', '직관러'], en: ['Round-the-World', 'Fan'], on: () => new Set(S.live.map(tArea)).size >= 3,
    c: ['3개 대륙 이상에서 직관', 'Trackside on 3+ continents'], dko: ['레이스를 따라다녔더니', '지구가 한 바퀴 돌았어요'], den: ['You followed the race', 'all around the globe'], w: () => [new Set(S.live.map(tArea)).size, tL('대륙', 'regions'), tList(tLive())] },
  { t: 3, g: 'live', e: '✈️', ko: ['여권 도장', '수집가'], en: ['Passport', 'Stamp Collector'], on: () => S.live.length >= 5,
    c: ['직관 5경기 이상', 'Trackside at 5+ races'], dko: ['화면으로는 모자라서', '직접 서킷까지 다녀왔어요'], den: ['The screen was not enough,', 'so you went trackside'], w: wLive },
  { t: 3, g: 'dawn', e: '🌌', ko: ['잠을', '잊은 그대'], en: ['Sleep Is', 'for Winter Break'], on: () => S.dawn >= DAWN.length,
    c: ['새벽 경기 6번 전부', 'All 6 late-night races'], dko: ['새벽 경기를 하나도', '그냥 보내지 않았어요'], den: ['Not one late-night race', 'got past you'], w: wDawn },
  { t: 3, g: 'races', e: '📅', ko: ['개근상', '수상자'], en: ['Perfect', 'Attendance'], on: () => S.races >= 23,
    c: ['23경기 전부 보기', 'All 23 races'], dko: ['개막전부터 최종전까지', '빠진 날이 없어요'], den: ['From opener to finale,', 'never absent'], w: wRaces('빠짐없이 본 경기', 'races, none missed') },
  { t: 3, g: 'fairy', e: '🧚', ko: ['승리', '요정'], en: ['Lucky', 'Charm'], on: () => S.live.some(n => tPos(n) <= 3),
    c: ['직관 간 경기에서 내 드라이버가 포디움', 'Driver podium while you were there'], m: ['직관 간 경기에서 내 드라이버가 ???', 'Driver ??? while you were there'], dko: ['내가 간 날, 내 드라이버가', '포디움에 올랐어요'], den: ['You showed up,', 'and your driver hit the podium'], w: () => tRaces(tLive().filter(n => tPos(n) <= 3)) },

  { t: 2, g: 'live', e: '💸', ko: ['통장보다', '서킷'], en: ['Circuit Over', 'Savings'], on: () => S.live.length >= 3,
    c: ['직관 3경기 이상', 'Trackside at 3+ races'], dko: ['잔고는 줄었지만', '추억은 가득 채웠어요'], den: ['The balance went down,', 'the memories went up'], w: wLive },
  { t: 2, g: 'dawn', e: '🌙', ko: ['새벽반', '반장'], en: ['Night Shift', 'Captain'], on: () => S.dawn >= 4,
    c: ['새벽 경기 4번 이상', '4+ late-night races'], dko: ['다들 잘 때 혼자 소리 없이', '환호한 밤이 이만큼이에요'], den: ['While everyone slept,', 'you cheered in silence'], w: wDawn },
  { t: 2, g: 'score', e: '🤝', ko: ['의리로', '완주한 팬'], en: ['Ride or Die', 'Fan'], on: () => S.score && S.score <= 3,
    c: ['시즌 점수 3점 이하', 'Season score of 3 or less'], dko: ['쉽지 않은 시즌이었는데도', '끝까지 자리를 지켰어요'], den: ['Not an easy season,', 'but you never left'], w: () => [S.score, '/10', tL('내가 준 시즌 점수', 'your season score')] },
  { t: 2, g: 'score', e: '💯', ko: ['만점 시즌', '수령인'], en: ['Perfect Ten', 'Season'], on: () => S.score === 10,
    c: ['시즌 점수 10점', 'Season score of 10'], dko: ['더 바랄 게 없는', '한 해였어요'], den: ['You could not have', 'asked for more'], w: () => [10, '/10', tL('내가 준 시즌 점수', 'your season score')] },
  { t: 2, g: 'races', e: '🛋️', ko: ['거실', '지정석 주인'], en: ['Sofa Seat', 'Regular'], on: () => S.watch === 'R' && S.races >= 20,
    c: ['생중계로 20경기 이상', '20+ races live'], dko: ['라이트가 꺼질 때마다', '늘 그 자리에 있었어요'], den: ['Every time the lights went out,', 'you were in your seat'], w: wRaces('생중계로 챙긴 경기', 'races watched live') },
  { t: 2, g: 'races', e: '🙈', ko: ['스포', '방어전 고수'], en: ['Spoiler', 'Defender'], on: () => S.watch === 'H' && S.races >= 17,
    c: ['하이라이트로 17경기 이상', '17+ races on highlights'], dko: ['결과를 피해 다니며', '하이라이트로 다 챙겼어요'], den: ['You dodged every result', 'and caught up on highlights'], w: wRaces('하이라이트로 챙긴 경기', 'races via highlights') },
  { t: 2, g: 'live', e: '🎫', ko: ['서킷 공기', '마셔 본 사람'], en: ['Been There,', 'Heard That'], on: () => S.live.length >= 1,
    c: ['직관 1경기 이상', 'Trackside at 1+ race'], dko: ['그 소리와 그 냄새는', '가 본 사람만 알아요'], den: ['That sound, that smell:', 'you had to be there'], w: wLive },
  { t: 2, g: 'write', e: '✍️', ko: ['나만의', '명장면 작가'], en: ['Moment', 'Writer'], on: () => ['happy', 'sad'].some(k => S[k] && S[k].src === 'C' && S[k].text),
    c: ['기쁜·슬픈 순간을 직접 적기', 'Write your own moment'], dko: ['남이 고른 명장면 말고', '내 장면을 직접 적었어요'], den: ['No ready-made highlights,', 'you wrote your own'], w: () => { const n = ['happy', 'sad'].filter(k => S[k] && S[k].src === 'C' && S[k].text).length; return [n, tL('장면', n > 1 ? 'moments' : 'moment'), tL('직접 적은 순간', 'in your own words')]; } },

  { t: 1, g: 'rewind', e: '⏪', ko: ['우승 장면', '무한 재생'], en: ['Win on', 'Repeat'], on: () => S.best.some(n => tPos(n) === 1),
    c: ['베스트 레이스에 내 드라이버 우승 경기 넣기', 'Their win in your best races'], dko: ['그 우승은 몇 번을 봐도', '처음처럼 좋아요'], den: ['That win never gets old,', 'however many replays'], w: () => tRaces(S.best.filter(n => tPos(n) === 1)) },
  { t: 1, g: 'dawn', e: '⏰', ko: ['알람 세 개', '맞춘 사람'], en: ['Three-Alarm', 'Fan'], on: () => S.dawn >= 2,
    c: ['새벽 경기 2번 이상', '2+ late-night races'], dko: ['이불 밖은 위험하지만', '레이스는 못 참았어요'], den: ['The bed was warm,', 'but the race was on'], w: wDawn },
  { t: 1, g: 'races', e: '🍽️', ko: ['골라 보는', '미식가'], en: ['Race', 'Connoisseur'], on: () => S.races <= 8,
    c: ['본 경기 8번 이하', '8 races or fewer'], dko: ['많이보다 맛있게,', '좋은 경기만 쏙쏙 골랐어요'], den: ['Quality over quantity,', 'only the good ones'], w: wRaces('엄선해서 본 경기', 'hand-picked races') },
  { t: 1, g: 'drv', e: '💎', ko: ['숨은 보석', '발굴단'], en: ['Hidden Gem', 'Finder'], on: () => DRIVERS[S.driver].pos >= 13,
    c: ['시즌 13위 아래 드라이버 응원하기', 'Cheer for a driver ranked P13 or lower'], dko: ['남들이 몰라볼 때부터', '진가를 알아봤어요'], den: ['You saw the talent', 'before everyone else'], w: wDrv },
  { t: 1, g: 'drv', e: '👑', ko: ['챔피언의', '편'], en: ["Champion's", 'Corner'], on: () => DRIVERS[S.driver].pos === 1,
    c: ['시즌 1위 드라이버 응원하기', 'Cheer for the P1 driver'], dko: ['올해의 주인공을', '처음부터 응원했어요'], den: ['You backed the star', 'of the season'], w: wDrv },
  { t: 1, g: 'top5', e: '🥗', ko: ['편식 없는', '팬'], en: ['Balanced', 'Diet Fan'], on: () => tTeams() === 5,
    c: ['TOP 5를 5개 팀에서 고르기', 'TOP 5 from 5 different teams'], dko: ['최애 다섯 명이', '전부 다른 팀이에요'], den: ['Five favourites,', 'five different garages'], w: () => [5, tL('팀', 'teams'), tL('TOP 5에 담은 팀', 'in your TOP 5')] },
  { t: 1, g: 'top5', e: '🔧', ko: ['차고 통째로', '응원단'], en: ['Whole-Garage', 'Supporter'], on: () => S.top5.filter(c => DRIVERS[c].team === S.team).length >= 2,
    c: ['TOP 5에 우리 팀 드라이버 2명 넣기', '2 of your team in TOP 5'], dko: ['한 명만 고르기엔', '우리 팀이 너무 좋아요'], den: ['Picking just one driver', 'was never an option'], w: () => { const n = S.top5.filter(c => DRIVERS[c].team === S.team).length; return [n, tL('명', 'drivers'), tL('TOP 5에 넣은 우리 팀', 'from your team')]; } },
  { t: 1, g: 'races', e: '🔥', ko: ['꾸준함이', '무기'], en: ['Slow Burn,', 'Never Out'], on: () => S.races >= 15,
    c: ['본 경기 15번 이상', '15+ races'], dko: ['화려하진 않아도', '매주 자리를 지켰어요'], den: ['No fuss, no drama,', 'just there every weekend'], w: wRaces('꾸준히 챙긴 경기', 'races watched') },
  { t: 1, g: 'dawn', e: '😴', ko: ['꿀잠', '사수대'], en: ['Sleep', 'Comes First'], on: () => S.dawn === 0,
    c: ['새벽 경기 0번', '0 late-night races'], dko: ['레이스는 아침에 봐도', '충분히 재밌으니까요'], den: ['Races are just as good', 'after breakfast'], w: () => [0, '/' + DAWN.length, tL('새벽 경기 대신 꿀잠', 'late nights, slept through')] },
  { t: 1, g: 'team', e: '⛏️', ko: ['한 우물', '장인'], en: ['One-Team', 'Purist'], on: () => S.status !== 'F',
    c: ['한 팀만 응원하기', 'Cheer for one team only'], dko: ['이 팀 저 팀 기웃거리지 않고', '올해도 한 팀만 팠어요'], den: ['No flirting with other garages,', 'just the one'], w: () => [1, tL('팀', 'team'), tL(`오직 ${TEAMS[S.team].ko}`, `${TEAMS[S.team].en} only`)] },
  { t: 1, g: 'team', e: '🌈', ko: ['응원', '부자'], en: ['Big-Hearted', 'Supporter'], on: () => S.status === 'F',
    c: ['여러 팀 응원하기', 'Cheer for many teams'], dko: ['좋아하는 팀이 많아서', '기쁜 일도 많았어요'], den: ['More teams to love,', 'more reasons to cheer'], w: () => { const n = new Set([S.team, ...S.top5.map(c => DRIVERS[c].team)]).size; return [n, tL('팀', n > 1 ? 'teams' : 'team'), tL('올해 마음을 준 팀', 'in your heart')]; } }
];

// 받은 칭호 전부(어려운 순). 첫 번째가 대표
const gotTitles = () => TITLES.filter(t => t.on()).filter((t, i, a) => a.findIndex(x => x.g === t.g) === i);
const myTitle = () => gotTitles()[0];
const titleName = t => (S.lang === 'ko' ? t.ko : t.en).join(' ');

/* 칭호 구경 창: 받은 것은 전부 공개. 못 받은 것은 어려울수록 숨김
   옐로·그린 = 다 보임, 퍼플 = 이름 일부와 그림도 가림, 히든 = 전부 비밀 */
function titlesOverlay() {
  const ko = S.lang === 'ko', got = gotTitles(), story = $('#story'), pp = $('#pp'), wasPaused = !pp || pp.textContent === '▶';
  const main = got[0], q = x => x.replace(/\d+/g, '?');
  if (!wasPaused) storyAutoPause(true);
  if (story) story.classList.add('notap');
  const tile = t => {
    // 같은 묶음의 더 높은 칭호를 받았으면 낮은 것도 이룬 셈이라 공개
    const have = got.includes(t), open = have || t.on(), c = t.c[ko ? 0 : 1], nm1 = ko ? t.ko : t.en;
    const name = open || t.t < 3 ? titleName(t) : t.t === 3 ? `${nm1[0].split(' ')[0]} ???` : '?????';
    const cond = open || t.t < 3 ? c : t.t === 4 ? (ko ? '달성하면 열려요' : 'Unlock to reveal') : t.m ? t.m[ko ? 0 : 1] : q(c);
    return `<div class="tgc t${t.t}${open ? ' got' : ''}${t === main ? ' me' : ''}"><span class="tge${!open && t.t > 2 ? ' dark' : ''}">${!open && t.t === 4 ? '🔒' : t.e}</span><b>${esc(name)}</b><small>${esc(cond)}</small>${t === main ? `<i>${ko ? '대표' : '★'}</i>` : open ? '<i>✓</i>' : ''}</div>`;
  };
  const o = h(`<div class="ftall tgall"><div class="fthead"><b>${ko ? '팬 유형 구경하기' : 'All fan types'}<small> ${TITLES.filter(t => t.on()).length}/${TITLES.length}</small></b><button aria-label="close">✕</button></div>
    <p>${ko ? 'F1 섹터 기록처럼 옐로, 그린, 퍼플 순서로 어려워요.<br>퍼플과 히든은 조건이 숨어 있어요.' : 'Like F1 sector times: yellow, green, then purple.<br>Purple and hidden ones keep their secrets.'}</p>
    ${[4, 3, 2, 1].map(k => { const l = TITLES.filter(t => t.t === k); return `<h5 style="--tc:${TIERS[k].c}">${TIERS[k][ko ? 'ko' : 'en']}<span>${l.filter(t => t.on()).length}/${l.length}</span></h5><div class="tgg">${l.map(tile).join('')}</div>`; }).join('')}</div>`);
  o.onclick = e => e.stopPropagation();
  $('.fthead button', o).onclick = () => { o.remove(); if (story) story.classList.remove('notap'); if (!wasPaused) pp.click(); };
  (story || document.body).appendChild(o); sfx.pop();
}

const TTBTN = () => `<button class="ftallbtn ttbtn">${tL('다른 팬 유형 구경하기 ›', 'See other fan types ›')}</button>`;
const titlesBtn = el => { const b = $('.ttbtn', el); if (b) b.onclick = e => { e.stopPropagation(); titlesOverlay(); }; };

// 대표 칭호: 슬롯머신. 글씨 → 물음표 세 칸 → 돌기 → 뙁 뙁 뙁 내 칭호 그림 세 개가 한 줄로 → 공개
// 칸마다 [도는 칸 수, 멈추는 데 걸리는 시간]. 시간은 css의 --go(도는 시작)와 --hit(공개) 기준
const RL = { t0: 2700, gap: 0, reels: [[24, 1900], [35, 2900], [48, 4100]], ease: [.3, 0, .6, .9] };
const RLSTOP = RL.reels.map(([, d], i) => RL.t0 + i * RL.gap + d), RLHIT = RLSTOP[2]; // 한 칸씩 1초 남짓 사이를 두고 느려지다 탁 멈추고, 마지막 칸이 멈추는 바로 그 순간 공개
window.titleSlide = () => {
  const ko = S.lang === 'ko', all = gotTitles(), t = all[0], [big, unit] = t.w(), nm2 = ko ? t.ko : t.en, fs = Math.min(...nm2.map(x => fitW(x, ko ? 54 : 44, 300))), cond = tL(...t.c);
  const T = TIERS[t.t], pool = TITLES.filter(x => x.t < 4 && x !== t).map((x, i, a) => a[(i * 7) % a.length].e);
  const reel = (n, k) => `<span class="ab slq">?</span><span class="ab">?</span>${Array.from({ length: n + 1 }, (_, i) => `<span>${i === n - 1 ? t.e : i === 0 ? '<b class="ab">?</b>' : pool[(i * 5 + k * 7) % pool.length]}</span>`).join('')}`;
  const shine = t.t > 3 ? '<u class="tth"></u>' : ''; // 히든이면 기계 몸통이 금색으로
  // 결과가 나오면 기계가 커짐(--mz = 다 큰 크기). 좁은 화면에서는 레버가 잘리지 않을 만큼만
  const mz = Math.min(innerHeight >= 700 ? 1.1 : 1, (Math.min(innerWidth, 430) / (innerHeight >= 700 ? 1 : innerHeight >= 640 ? .92 : .84) - 14) / 352);
  const who = ko ? `2026년의 ${josa(nm(), '은', '는')}` : 'What kind of fan', who2 = ko ? '어떤 팬...?' : `${S.name ? "was" : "were"} ${nmIn()}...?`;
  return { dur: RLHIT + 8500, play(el, isStatic) { if (isStatic) return;
      // 도는 동안 뾰뵤뵤뵤, 한 칸씩 멈출 때 뿅 (갈수록 높게), 다 맞으면 쾅 + 빠라밤
      const run = [330, 392, 440, 523, 440, 392]; let rk = 0;
      const ticks = []; for (let x = RL.t0 + 120; x < RLHIT - 160;) { ticks.push(x); const left = RLHIT - x; x += left > 1300 ? 80 : 80 + (1300 - left) * .13; } // 마지막 칸이 느려질 때 소리 간격도 벌어짐
      onAnim($$('.slr', el)[2], ticks, () => { const f = run[rk++ % run.length]; sfx.blip(f, f * 1.12, .05, .017); });
      $$('.slr', el).forEach((w, i) => onAnim(w, [RLSTOP[i] - 20], () => { sfx.tick(.18); sfx.blip([330, 392, 494][i], [660, 784, 988][i], .13, .045); }));
      onAnim($('.tmfl', el), [RLHIT - 20], () => { sfx.bang(); [523, 659, 784, 1047].forEach((f, i) => sfx.blip(f, f, i > 2 ? .2 : .07, .036, .07 + i * .075)); });
      onAnim($('.tmbl', el), [RL.t0 - 40], () => { sfx.tick(.16); sfx.blip(196, 98, .1, .06); }); // 레버 철컥
      onAnim($('.trp', el), [RLHIT + 1000], () => sfx.pop());
      onAnim($('.ttn span', el), [RLHIT + 1500], () => { sfx.clear(); if (t.t > 2) sfx.shimmer(t.t > 3 ? .03 : .02); });
      onAnim($('.ttw', el), [RLHIT + 3300], () => sfx.tick(.06)); titlesBtn(el); },
    html: () => `<div class="slide ttl tier${t.t}" style="background:var(--c3);--tc:${T.c};--e:cubic-bezier(${RL.ease});--hit:${RLHIT}ms;--t0:${RL.t0}ms;${RLSTOP.map((x, i) => `--s${i + 1}:${x - 10}ms`).join(';')}"><div class="ttbox">${t.t > 3 ? '<div class="trray"></div>' : ''}
    <div class="trb"${S.team === 'cadillac' ? ' style="background:var(--c2)"' : ''}>${t.t === 2 || t.t === 3 ? '<u class="tth"></u>' : ''}</div>
    <div class="tmw" style="--mz:${mz.toFixed(3)};--rat:${Math.round((RLSTOP[2] - RL.t0) / 90)}"><div class="tmsp">${Array.from({ length: 16 }, (_, i) => `<s style="--a:${i * 22.5 + 11}deg"></s>`).join('')}</div><div class="trm"><s class="tmlv"></s><s class="tmbl"></s><i class="tmbody">${shine}</i><i class="tmpan"></i><i class="tmbase">${shine}<b></b></i></div>
    <svg width="0" height="0" style="position:absolute"><filter id="slmb" x="-5%" y="0" width="110%" height="100%"><feGaussianBlur stdDeviation="0 9"/></filter></svg>
    <div class="slm3">${RL.reels.map(([n, d], i) => `<div class="slw" style="--i:${i};--stop:${RLSTOP[i]}ms"><div class="slr" style="--n:${n};--sp:${d}ms;--go:${RL.t0 + i * RL.gap}ms"><div class="sla">${reel(n, i)}</div><div class="slb">${reel(n, i)}</div></div></div>`).join('')}</div><i class="tmfl"></i>
    <em class="trp">${T[ko ? 'ko' : 'en']}</em></div>
    ${t.t > 3 ? Array.from({ length: 30 }, (_, i) => { const a = i / 30 * 6.283 + (i % 3) * .2, d = 150 + (i * 53) % 130; return `<s class="trcf" style="--x:${Math.round(Math.cos(a) * d)}px;--y:${Math.round(Math.sin(a) * d * 1.15)}px;--r:${(i * 97) % 720 - 360}deg;background:${['var(--c1)', 'var(--c2)', '#fff'][i % 3]};${i % 4 ? '' : 'border-radius:50%;'}"></s>`; }).join('') : ''}
    ${t.t > 2 ? [[14, 44, 22], [84, 38, 26], [12, 306, 16], [88, 312, 18], [66, 46, 14], ...(t.t > 3 ? [[8, 150, 20], [93, 190, 16], [32, 40, 16], [10, 420, 18], [91, 400, 22], [7, 560, 14], [94, 520, 14]] : [])].map(([x, y, z], i) => `<s class="tts1" style="left:${x}%;top:${y}px;font-size:${z}px;--d:${(i * .37).toFixed(2)}s">✦</s>`).join('') : ''}
    <div class="trq"><small>${ko ? '그래서,' : 'So,'}</small><b style="font-size:${fitW(who, 44, 320)}px">${esc(who)}</b><b style="font-size:${fitW(who2, 44, 320)}px">${esc(who2)}</b></div>
    <div class="ttn" style="font-size:${fs}px">${nm2.map((x, i) => `<span style="--i:${i}">${esc(x)}</span>`).join('<br>')}</div>
    <div class="tts" style="top:${Math.round(338 + fs * 2.08 + 12)}px">${(ko ? t.dko : t.den).map((x, i) => `<span style="--i:${i}">${esc(x)}</span>`).join('<br>')}</div>
    <div class="ttw" style="top:${Math.round(338 + fs * 2.08 + 80)}px"><div><span class="ab">${big}<small>${unit}</small></span><b style="font-size:${fitW(cond, 17, 200)}px">✓ ${esc(cond)}</b></div></div></div>${all.length > 1 ? '' : TTBTN()}</div>` };
};

// 나머지 칭호: 카드 펼치듯 촤라락. 어둡게 올라오며 한 줄씩 밝아짐. 줄마다 달성 조건을 적음. 대표 하나뿐이면 장면 없음
// 한 줄 안에서도 그림·이름 → 조건 → 숫자 순서. +N은 줄이 뜰 때마다 하나씩 올라감
const TM0 = 800;
window.titleMoreSlide = () => {
  const l = gotTitles().slice(1), n = l.length, gap = n > 6 ? 85 : 130; if (!n) return null;
  const room = Math.min(innerWidth, 430) - (n > 6 ? 170 : n < 5 ? 194 : 182);
  return { dur: TM0 + n * gap + 5200 + n * 500, play(el, isStatic) { if (isStatic) return; const sum = $('.tmh .ab', el);
      $$('.tmr', el).forEach((r, i) => onAnim(r, [TM0 + i * gap + 160], () => { sum.textContent = '+' + (i + 1); if (!i) sfx.rub(.035); sfx.mallet([262, 294, 330, 392, 440, 523, 587, 659, 698, 784, 880][n > 6 ? i : i + 1], .034, (i / n - .5)); }));
      titlesBtn(el); },
    html: () => `<div class="slide tmore${n > 9 ? ' dense tight' : n > 6 ? ' dense' : n < 5 ? ' roomy' : ''}" style="background:var(--c3)${S.team === 'ferrari' ? ';--nc:var(--c2)' : ''};--end:${TM0 + n * gap + 1300}ms">
    <div class="tmh"><b>${tL('그리고 이런<br>팬이기도 해요', 'And you’re also<br>this kind of fan')}</b><span class="ab">+${n}</span></div>
    <div class="tml">${l.map((t, i) => { const [big, unit] = t.w(), nm1 = titleName(t), cond = tL(...t.c); return `<div class="tmr t${t.t}" style="--d:${TM0 + i * gap}ms"><span class="tme">${t.e}</span><div><b style="font-size:${fitW(nm1, n > 9 ? 14 : n > 6 ? 16 : n < 5 ? 21 : 19, room)}px">${esc(nm1)}</b><small style="font-size:${fitW(cond, n > 9 ? 10.5 : n > 6 ? 11.5 : 13, room - 14)}px"><i>✓</i>${esc(cond)}</small></div><em class="ab">${big}<i>${unit}</i></em></div>`; }).join('')}</div>
    ${TTBTN()}</div>` };
};
