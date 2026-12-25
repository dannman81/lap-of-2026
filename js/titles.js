/* Lap of 2026 — 올해의 칭호: 이미 고른 답 중 가장 튀는 점 하나로 정함 */
'use strict';

// 위에서부터 먼저 맞는 칭호를 받음(드문 기록일수록 위). near: 아쉽게 못 미친 경우 '아깝게 놓친 칭호'에 씀. g: 같은 묶음은 한 번만
const TITLES = [
  { k: 'stamp', g: 'live', e: '✈️', ko: ['여권 도장', '수집가'], en: ['Passport', 'Stamp Collector'], on: () => S.live.length >= 3, near: () => S.live.length === 2,
    dko: ['화면으로는 모자라서', '직접 서킷까지 다녀왔어요'], den: ['The screen was not enough,', 'so you went trackside'], ev: 'live' },
  { k: 'night', g: 'dawn', e: '🌙', ko: ['새벽반', '반장'], en: ['Night Shift', 'Captain'], on: () => S.dawn >= 5, near: () => S.dawn === 4,
    dko: ['다들 잘 때 혼자 소리 없이', '환호한 밤이 이만큼이에요'], den: ['While everyone slept,', 'you cheered in silence'], ev: 'dawn', u: ['버텨 낸 새벽 경기', 'late nights survived'] },
  { k: 'loyal', g: 'score', e: '🤝', ko: ['의리로', '완주한 팬'], en: ['Ride or Die', 'Fan'], on: () => S.score && S.score <= 4, near: () => S.score === 5,
    dko: ['쉽지 않은 시즌이었는데도', '끝까지 자리를 지켰어요'], den: ['Not an easy season,', 'but you never left'], ev: 'races', u: ['그래도 챙겨 본 경기', 'races watched anyway'] },
  { k: 'sofa', g: 'races', e: '🛋️', ko: ['거실', '지정석 주인'], en: ['Sofa Seat', 'Regular'], on: () => S.watch === 'R' && S.races >= 20, near: () => S.watch === 'R' && S.races >= 15,
    dko: ['라이트가 꺼질 때마다', '늘 그 자리에 있었어요'], den: ['Every time the lights went out,', 'you were in your seat'], ev: 'races', u: ['생중계로 챙긴 경기', 'races watched live'] },
  { k: 'spoiler', g: 'races', e: '🙈', ko: ['스포', '방어전 고수'], en: ['Spoiler', 'Defender'], on: () => S.watch === 'H' && S.races >= 17, near: () => S.watch === 'H' && S.races >= 12,
    dko: ['결과를 피해 다니며', '하이라이트로 다 챙겼어요'], den: ['You dodged every result', 'and caught up on highlights'], ev: 'races', u: ['하이라이트로 챙긴 경기', 'races via highlights'] },
  { k: 'track', g: 'live', e: '🎫', ko: ['서킷 공기', '마셔 본 사람'], en: ['Been There,', 'Heard That'], on: () => S.live.length >= 1,
    dko: ['그 소리와 그 냄새는', '가 본 사람만 알아요'], den: ['That sound, that smell:', 'you had to be there'], ev: 'live' },
  { k: 'alarm', g: 'dawn', e: '⏰', ko: ['알람 세 개', '맞춘 사람'], en: ['Three-Alarm', 'Fan'], on: () => S.dawn >= 3, near: () => S.dawn >= 1,
    dko: ['이불 밖은 위험하지만', '레이스는 못 참았어요'], den: ['The bed was warm,', 'but the race was on'], ev: 'dawn', u: ['버텨 낸 새벽 경기', 'late nights survived'] },
  { k: 'gourmet', g: 'races', e: '🍽️', ko: ['골라 보는', '미식가'], en: ['Race', 'Connoisseur'], on: () => S.races <= 8, near: () => S.races <= 12,
    dko: ['많이보다 맛있게,', '좋은 경기만 쏙쏙 골랐어요'], den: ['Quality over quantity,', 'only the good ones'], ev: 'races', u: ['엄선해서 본 경기', 'hand-picked races'] },
  { k: 'sleep', g: 'dawn', e: '😴', ko: ['꿀잠', '사수대'], en: ['Sleep', 'Comes First'], on: () => S.dawn === 0,
    dko: ['레이스는 아침에 봐도', '충분히 재밌으니까요'], den: ['Races are just as good', 'after breakfast'], ev: 'dawn', u: ['버텨 낸 새벽 경기', 'late nights survived'] },
  { k: 'purist', g: 'team', e: '⛏️', ko: ['한 우물', '장인'], en: ['One-Team', 'Purist'], on: () => S.status !== 'F',
    dko: ['이 팀 저 팀 기웃거리지 않고', '올해도 한 팀만 팠어요'], den: ['No flirting with other garages,', 'just the one'], ev: 'team' },
  { k: 'rich', g: 'team', e: '🌈', ko: ['응원', '부자'], en: ['Big-Hearted', 'Supporter'], on: () => true, never: true,
    dko: ['좋아하는 팀이 많아서', '기쁜 일도 많았어요'], den: ['More teams to love,', 'more reasons to cheer'], ev: 'teams' }
];
const TITLE_FULL = { k: 'full', full: true, e: '🏆', ko: ['풀 레이스', '디스턴스'], en: ['Full Race', 'Distance'], dko: ['연습주행부터 체커기까지', '한 바퀴도 놓치지 않았어요'], den: ['From FP1 to the flag,', 'you never missed a lap'], ev: 'races', u: ['2026 시즌 전 경기', 'every race of 2026'] };

const myTitle = () => fanType() === 'FULL' ? TITLE_FULL : TITLES.find(t => t.on());
const titleName = t => (S.lang === 'ko' ? t.ko : t.en).join(' ');
// 칭호 이유: [큰 글자, 단위, 설명]
function titleWhy(t) {
  const ko = S.lang === 'ko';
  if (t.ev === 'live') { const l = S.live.slice().sort((a, b) => a - b), nms = l.slice(0, 3).map(n => ko ? R(n).ko : R(n).en.replace('-Catalunya', '')).join(' · ');
    return [l.length, ko ? '경기' : l.length > 1 ? 'races' : 'race', nms + (l.length > 3 ? (ko ? ` 외 ${l.length - 3}` : ` +${l.length - 3}`) : '')]; }
  if (t.ev === 'team') return [1, ko ? '팀' : 'team', ko ? `오직 ${TEAMS[S.team].ko}` : `${TEAMS[S.team].en} only`];
  if (t.ev === 'teams') return [new Set([S.team, ...S.top5.map(c => DRIVERS[c].team)]).size, ko ? '팀' : 'teams', ko ? '올해 마음을 준 팀' : 'with a place in your heart'];
  const u = t.u[ko ? 0 : 1];
  return t.ev === 'dawn' ? [S.dawn, '/' + DAWN.length, u] : [S.races, '/23', u];
}
// 아깝게 놓친 칭호 두 개: 조건은 맞았지만 밀린 것 먼저, 모자라면 조금만 더 했으면 받았을 것
function titleMissed(me) {
  const got = [], add = t => { if (got.length < 2 && t !== me && !t.never && ![me, ...got].some(x => x.g === t.g)) got.push(t); };
  TITLES.filter(t => t.on()).forEach(add); TITLES.filter(t => !t.on() && t.near && t.near()).forEach(add);
  return got;
}

window.titleSlide = () => {
  const ko = S.lang === 'ko', t = myTitle(), [big, unit, why] = titleWhy(t), nm2 = ko ? t.ko : t.en, fs = Math.min(...nm2.map(x => fitW(x, ko ? 66 : 54, 300)));
  const miss = t.full ? [[`🌙 ${ko ? '새벽 6/6' : 'Nights 6/6'}`], [`⚡ ${ko ? '스프린트' : 'Sprints'}`], [`🔧 ${ko ? '연습주행' : 'Practice'}`]].map(x => x[0]) : titleMissed(t).map(x => `${x.e} ${esc(titleName(x))}`);
  return { dur: 9500, play(el, isStatic) { if (isStatic) return;
      const lb = $('.w1lab span', el); if (lb) lb.style.setProperty('--ls', Math.min(1.75, (el.clientWidth - 48) / lb.offsetWidth).toFixed(3));
      onAnim($('.ttn', el), [1900], () => { sfx.pop(); sfx.clear(); }); onAnim($('.ttw', el), [3580], () => sfx.tick()); },
    html: () => `<div class="slide ttl${t.full ? ' full' : ''}" style="background:var(--c3)">${deco.speed(26)}<div class="ttbox">
    <div class="ttpan"></div><div class="ttchk checker"></div><div class="tte">${t.e}</div>
    <div class="ttt"><div class="w1lab"><span>${ko ? `그래서, ${esc(nm())}의 2026 칭호는` : `So, ${esc(nmPos())} 2026 title is`}</span></div>
      <div class="ttn" style="font-size:${fs}px">${nm2.map(esc).join('<br>')}</div><div class="tts">${(ko ? t.dko : t.den).map(esc).join('<br>')}</div></div>
    <div class="ttw"><div class="ab">${big}<small>${unit}</small></div><b style="font-size:${fitW(why, 17, String(big).length > 1 ? 142 : 168)}px">${esc(why)}</b></div>
    ${miss.length ? `<div class="ttm"><small>${t.full ? (ko ? '🔓 히든 칭호를 찾았어요!' : '🔓 You unlocked the hidden title!') : ko ? '아깝게 놓친 칭호' : 'So close to'}</small><div style="font-size:${fitW(miss.join(''), 12.5, 276)}px">${miss.map(x => `<span>${x}</span>`).join('')}</div></div>` : ''}</div></div>` };
};
