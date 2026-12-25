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
    balloon: `<path d="M105,160 Q95,180 110,200 Q120,215 105,230" fill="none" stroke="#111" stroke-width="3"/><ellipse cx="105" cy="92" rx="66" ry="76" fill="${c1}"/><path d="M98,166 L112,166 L105,156Z" fill="${c1}"/><ellipse cx="78" cy="62" rx="12" ry="18" fill="#fff" opacity=".35"/>` + eyes + smile,
    trophy: `<ellipse cx="105" cy="214" rx="60" ry="7" fill="rgba(0,0,0,.18)"/><path d="M88,188 L82,206 M122,188 L128,206" stroke="#111" stroke-width="7" stroke-linecap="round"/><ellipse cx="76" cy="208" rx="12" ry="6" fill="#111"/><ellipse cx="134" cy="208" rx="12" ry="6" fill="#111"/>`
      + `<path d="M58,62 Q22,60 26,92 Q30,120 66,122" fill="none" stroke="${c1}" stroke-width="11" stroke-linecap="round"/><path d="M152,62 Q188,60 184,92 Q180,120 144,122" fill="none" stroke="${c1}" stroke-width="11" stroke-linecap="round"/>`
      + `<path d="M50,44 L160,44 L154,112 Q146,160 105,164 Q64,160 56,112 Z" fill="${c1}"/><path d="M70,52 L78,52 L74,120 Q74,140 84,152 Q66,140 66,112 Z" fill="rgba(255,255,255,.45)"/>`
      + `<rect x="94" y="162" width="22" height="14" fill="${c1}"/><rect x="68" y="174" width="74" height="16" rx="4" fill="#111"/><rect x="68" y="174" width="74" height="16" rx="4" fill="url(#chk)"/>`
      + `<rect x="44" y="36" width="122" height="14" rx="6" fill="#111"/><rect x="44" y="36" width="122" height="14" rx="6" fill="url(#chk)"/>`
      + eyes + smile
      + `<path d="M24,30 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 l10,-4z M186,14 l3,7 l7,3 l-7,3 l-3,7 l-3,-7 l-7,-3 l7,-3z" fill="#FFE14D"/>`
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
  const m = (MOMENTS[(v.src === 'T' ? 'T:' + S.team : 'D:' + S.driver)] || {})[k === 'happy' ? 'happy' : 'sad']; return m ? locM(m[v.i]) : null;
};
const radioData = () => {
  if (!S.radio) return null;
  if (S.radio.id) return RADIOS.find(r => r.id === S.radio.id);
  const gp = S.radio.gp ? R(S.radio.gp) : null, dd = DRIVERS[S.radio.d || S.driver];
  const hasKo = /[가-힣]/.test(S.radio.text || '');
  return { d: S.radio.d || S.driver, q: S.radio.text, ko: hasKo ? '' : (S.radio.ko || ''), who: { ko: `${dd.ko}${gp ? ' · ' + gp.ko + ' GP' : ''} · 내가 기억하는 라디오`, en: `${dd.en}${gp ? ' · ' + gp.en + ' GP' : ''} · from memory` }, custom: true };
};
const wordText = () => S.word ? (S.word.i != null ? WORDS[S.word.i] : null) : null;
const wordEmoji = () => { const w = wordText(); return w ? w.e : ((S.word && S.word.e) || '🏁'); };
const wordFull = () => { const w = wordText(); return w ? L(w) + ' ' + w.e : (S.word && S.word.text ? S.word.text + ' ' + wordEmoji() : ''); };
// 한 단어 이모지 비 (위에서 우수수)
// 관중석: 나머지 15개 유형 캐릭터가 아래에서 와글와글 (자리는 매번 랜덤)
function crowdHTML(mine, P) {
  const keys = Object.keys(FAN_TYPES).filter(k => k !== mine && !FAN_TYPES[k].hidden);
  for (let i = keys.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [keys[i], keys[j]] = [keys[j], keys[i]]; }
  const cols = [P.c1, P.c2 || P.c1, '#9aa3b5', '#e9ecf3', '#FFE14D'];
  const sm = window.VIDEO_MODE || innerHeight < 720, xb = !sm && document.documentElement.classList.contains('xiab'), f = sm ? .62 : xb ? .76 : 1; // X 앱은 주소창 위로 올리면서 조금 작게
  return `<div class="crowd ${sm ? 'sm' : ''}">${keys.map((k, i) => {
    const back = i % 2 === 0, x = (i / (keys.length - 1)) * 92 - 4 + (Math.random() * 4 - 2), w = (back ? 64 + Math.random() * 11 : 78 + Math.random() * 13) * f;
    return `<div class="cc ${back ? 'bk' : 'fr'}" data-k="${k}" style="left:${x.toFixed(1)}%;width:${w.toFixed(0)}px;--d:${(3.3 + Math.random() * .9).toFixed(2)}s;--h:${(.5 + Math.random() * .5).toFixed(2)}s;--hd:${(Math.random() * .8).toFixed(2)}s"><div class="cci">${charSVG(FAN_TYPES[k].ch, cols[i % cols.length])}</div></div>`;
  }).join('')}</div>`;
}
function wireCrowd(el) {
  $$('.cc', el).forEach(c => c.onclick = e => {
    e.stopPropagation();
    $$('.ccb', el).forEach(b => b.remove());
    const F = FAN_TYPES[c.dataset.k];
    c.insertAdjacentHTML('beforeend', `<div class="ccb">${esc(L(F))}<small>${c.dataset.k} · ${S.lang === 'ko' ? '자세히 ›' : 'more ›'}</small></div>`);
    const b = $('.ccb', c), sr = el.getBoundingClientRect(), br = b.getBoundingClientRect();
    const sx = br.left < sr.left + 6 ? sr.left + 6 - br.left : br.right > sr.right - 6 ? sr.right - 6 - br.right : 0;
    b.style.setProperty('--sx', sx + 'px'); b.style.setProperty('--ax', -sx + 'px');
    b.onclick = ev => { ev.stopPropagation(); b.remove(); fanTypesOverlay(c.dataset.k); };
    c.classList.remove('jump'); void c.offsetWidth; c.classList.add('jump');
    sfx.pop && sfx.pop();
  });
}
const me0 = k => k === fanType();
function hiddenLockCard(host) {
  const ko = S.lang === 'ko';
  $$('.ftdet', host).forEach(x => x.remove());
  const d = h(`<div class="ftdet"><div class="ftdcard lock"><button class="ftdx" aria-label="close">✕</button>
    <div class="ftdart" style="background:#22242b"><div class="ftdch">${charSVG('trophy', '#3a3d47')}</div><div class="ftdq">?</div></div>
    <div class="ftdcode ab">????</div><div class="ftdname">${ko ? '히든 유형' : 'Hidden type'}</div>
    <p>${ko ? '올 시즌을 한 바퀴도 빠짐없이 달린 사람만 열 수 있는 숨은 유형이에요.<br>조건은… 비밀 🤫' : 'Only fans who never missed a lap this season can unlock it.<br>The conditions… are a secret 🤫'}</p></div></div>`);
  d.onclick = e => { e.stopPropagation(); if (e.target === d) d.remove(); };
  $('.ftdx', d).onclick = e => { e.stopPropagation(); d.remove(); };
  host.appendChild(d); sfx.pop && sfx.pop();
}
// 16가지 팬 유형 한눈에 (리캡 중 버튼으로 열기, 열려 있는 동안 리캡 일시정지)
const FT_LONG = {
  LRAN: '한 팀만 바라보고, 거의 모든 경기를 새벽에도 생중계로 지키는 사람이에요. 라디오 한 마디, 피트스톱 타이밍까지 놓치지 않는 진짜 피트월 멤버.',
  LRAS: '한 팀만 바라보며 거의 전 경기를 생중계로 보지만, 새벽 경기는 아침에 확인하는 사람이에요. 잠은 지켜도 응원은 늘 진심.',
  LRPN: '한 팀만 응원하고, 중요한 경기는 골라서 새벽에도 생중계로 지키는 사람이에요. 결정적인 순간엔 꼭 화면 앞에 있어요.',
  LRPS: '한 팀을 응원하며 볼 수 있는 경기는 생중계로 보지만, 새벽엔 무리하지 않는 사람이에요. 자주는 못 봐도 볼 땐 누구보다 진심.',
  LHAN: '한 팀만 보고 거의 모든 경기를 챙기는데, 하이라이트로 새벽에 정주행하는 사람이에요. 장면 하나하나를 차곡차곡 모아요.',
  LHAS: '한 팀의 거의 전 경기를 하이라이트로 챙기고, 새벽 경기는 아침에 보는 사람이에요. 결과를 모른 채 보려고 알림부터 꺼요.',
  LHPN: '응원 팀 경기 중 끌리는 경기만 골라, 새벽에도 바로 하이라이트를 챙겨 보는 사람이에요. 우리 팀 일이라면 잠이 안 와요.',
  LHPS: '한 팀을 응원하며 골라 본 경기를 하이라이트로 조용히 챙기는 사람이에요. 티는 안 내도 소식은 다 알고 있어요.',
  FRAN: '여러 팀을 두루 응원하며 거의 모든 경기를 새벽에도 생중계로 보는 사람이에요. 패독 소식이라면 모르는 게 없어요.',
  FRAS: '여러 팀을 즐기며 거의 전 경기를 생중계로 보지만, 새벽 경기는 아침에 챙기는 사람이에요. 레이스는 브런치와 함께.',
  FRPN: '여러 팀의 이야기를 즐기고, 재밌을 것 같은 경기만 골라 새벽에도 생중계로 보는 사람이에요. 드라마의 냄새를 귀신같이 맡아요.',
  FRPS: '여러 팀을 가볍게 응원하며 시간 될 때 생중계를 즐기는 사람이에요. 새벽은 무리하지 않고, 주말 오후의 레이스를 사랑해요.',
  FHAN: '여러 팀을 넓게 보고, 거의 모든 경기를 하이라이트와 분석 영상으로 새벽에도 챙기는 사람이에요. 기록과 그래프가 제일 재밌어요.',
  FHAS: '여러 팀 소식을 거의 전 경기 하이라이트로 챙기는데, 주로 아침 출근길에 보는 사람이에요. 짧고 굵게, 핵심만 쏙쏙.',
  FHPN: '여러 팀을 즐기며 화제가 된 경기만 골라, 새벽에 클립과 밈으로 챙기는 사람이에요. 오늘의 밈은 이 사람이 제일 먼저 알아요.',
  FULL: '23경기 전부, 새벽 경기 6번까지 다 버티고 스프린트와 연습주행까지 챙겨 본 사람이에요. 2026 시즌을 처음부터 끝까지, 풀 레이스 디스턴스로 완주한 진짜 광팬.',
  FHPS: '여러 팀을 가볍게, 보고 싶은 경기만 하이라이트로 내키는 때 즐기는 사람이에요. 부담 없이 즐기는 게 진짜 팬심.'
};
const FT_AX = { L: ['일편단심', 'One team'], F: ['여러 팀', 'Many teams'], R: ['생중계', 'Live'], H: ['하이라이트', 'Highlights'], A: ['거의 전 경기', 'Almost every race'], P: ['골라보기', 'Picks races'], N: ['새벽 버팀', 'Stays up'], S: ['아침 확인', 'Checks in the morning'] };
// 유형 하나를 카드처럼 크게 (16유형 화면·관중석에서 탭)
function fanTypeCard(k, host) {
  const ko = S.lang === 'ko', mine = fanType(), P = pal(), F = FAN_TYPES[k]; if (!F) return;
  $$('.ftdet', host).forEach(x => x.remove());
  if (F.hidden && !me0(k)) return hiddenLockCard(host);
  const me = k === mine, cols = ['#6EC6FF', '#FFB86B', '#A8E6A1', '#F7A8D8', '#C9B8FF', '#FFE14D'];
  const bg = F.hidden ? 'linear-gradient(135deg,#FFE9A8,#F5C542 45%,#FFB3E6 70%,#9FE6FF)' : me ? P.c2 : cols[Object.keys(FAN_TYPES).indexOf(k) % cols.length], fg = F.hidden ? '#F5C542' : me ? P.c1 : '#2a2d36';
  const d = h(`<div class="ftdet"><div class="ftdcard${me ? ' me' : ''}${F.hidden ? ' gold' : ''}">
    <button class="ftdx" aria-label="close">✕</button>
    ${me ? `<div class="ftdme">${F.hidden ? (ko ? '🔓 히든 유형' : '🔓 HIDDEN') : (ko ? '나의 유형' : 'MY TYPE')}</div>` : ''}
    <div class="ftdart" style="background:${bg}"><div class="ftdch">${charSVG(F.ch, fg)}</div></div>
    <div class="ftdcode ab">${k}</div>
    <div class="ftdname">${esc(L(F))}</div>
    <div class="ftdax">${F.hidden ? [['23/23', ko ? '전 경기' : 'Races'], ['6/6', ko ? '새벽 경기' : 'Late nights'], ['✓', ko ? '스프린트' : 'Sprints'], ['✓', ko ? '연습주행' : 'Practice']].map(([a, c]) => `<span><b>${a}</b>${c}</span>`).join('') : k.split('').map(c => `<span><b>${c}</b>${FT_AX[c][ko ? 0 : 1]}</span>`).join('')}</div>
    <p>${ko ? esc(FT_LONG[k]) : esc(F.den) + '.'}</p></div></div>`);
  const close = () => d.remove();
  d.onclick = e => { e.stopPropagation(); if (e.target === d) close(); };
  $('.ftdx', d).onclick = e => { e.stopPropagation(); close(); };
  host.appendChild(d);
  sfx.pop && sfx.pop();
}
// 16가지 팬 유형 한눈에 (리캡 중 버튼으로 열기, 열려 있는 동안 리캡 일시정지)
function fanTypesOverlay(openK) {
  const ko = S.lang === 'ko', mine = fanType(), P = pal(), story = $('#story'), pp = $('#pp');
  const wasPaused = pp && pp.textContent === '▶';
  if (pp && !wasPaused) storyAutoPause(true);
  if (story) story.classList.add('notap');
  const o = h(`<div class="ftall"><div class="fthead"><b>${ko ? '16가지 팬 유형' : 'All 16 fan types'}<small> + 1</small></b><button aria-label="close">✕</button></div>
    <p>${ko ? 'L/F 일편단심·여러 팀 · R/H 생중계·하이라이트 · A/P 거의 전 경기·골라보기 · N/S 새벽 버팀·아침 확인<br>👆 유형을 누르면 자세히 볼 수 있어요' : 'L/F loyal·multi · R/H live·highlights · A/P all·picky · N/S night owl·morning<br>👆 Tap a type for details'}</p>
    <div class="ftgrid">${Object.keys(FAN_TYPES).filter(k => !FAN_TYPES[k].hidden).concat('FULL').map(k => { const F = FAN_TYPES[k];
      if (F.hidden) return k === mine ? `<div class="ftc hid me" data-k="${k}"><div class="ftch">${charSVG(F.ch, '#F5C542')}</div><div><b>${k}</b><span>${esc(L(F))}</span><em>${ko ? '🔓 히든 유형' : '🔓 HIDDEN TYPE'}</em></div><i>${ko ? '나' : 'ME'}</i></div>`
        : `<div class="ftc hid lock" data-k="${k}"><div class="ftch">${charSVG(F.ch, '#3a3d47')}</div><div><b>????</b><span>${ko ? '히든 유형' : 'Hidden type'}</span><em>🔒 ${ko ? '누르면 힌트' : 'Tap for a hint'}</em></div></div>`;
      return `<div class="ftc ${k === mine ? 'me' : ''}" data-k="${k}"><div class="ftch">${charSVG(F.ch, k === mine ? P.c1 : '#8a8f9c')}</div><b>${k}</b><span>${esc(L(F))}</span>${k === mine ? `<i>${ko ? '나' : 'ME'}</i>` : ''}</div>`; }).join('')}</div></div>`);
  o.onclick = e => e.stopPropagation();
  $$('.ftc', o).forEach(c => c.onclick = e => { e.stopPropagation(); fanTypeCard(c.dataset.k, o); });
  $('.fthead button', o).onclick = () => { o.remove(); if (story) story.classList.remove('notap'); if (pp && !wasPaused) pp.click(); };
  (story || document.body).appendChild(o);
  if (openK) fanTypeCard(openK, o);
}
// 아래 가운데에 떠오르는 흰 '다음' 버튼
function nextPill(txt, fn) { const b = h(`<button class="t5hint scnext on">${txt}</button>`); b.onclick = e => { e.stopPropagation(); fn(); }; return b; }
function emojiRain(e, n = 48) {
  let r = 7; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  return `<div class="erain">${Array.from({ length: n }, () => `<span style="left:${(rnd() * 96).toFixed(1)}%;font-size:${(20 + rnd() * 30).toFixed(0)}px;animation-delay:${(2.7 + rnd() * 1.1).toFixed(2)}s;animation-duration:${(1.2 + rnd() * .7).toFixed(2)}s;--rot:${(rnd() * 360 - 180).toFixed(0)}deg">${e}</span>`).join('')}</div>`;
}

/* ---------- 슬라이드 정의 ---------- */
function buildSlides() {
  const P = pal(), D = DRIVERS[S.driver], TM = TEAMS[S.team], ko = S.lang === 'ko';
  const out = [];
  // 0 인트로
  out.push({ dur: 4200, html: () => `<div class="slide" style="background:var(--c3)">
    ${deco.speed(40)}<div class="abs" style="right:-110px;bottom:200px;width:260px;height:260px;border-radius:50%;background:var(--c1);opacity:.9"></div>
    <div class="abs checker" style="left:0;right:0;bottom:120px;height:22px"></div>
    <div class="abs fadeup" style="left:22px;top:110px;font-size:16px;font-weight:800">${ko ? `${esc(nm())}의` : `${esc(nmPos())}`}</div>
    <div class="abs ab fadeup d1" style="left:20px;top:140px;font-size:clamp(70px,22vw,96px);line-height:.88">LAP<br>OF<br><span style="color:var(--ct)">2026</span></div>
    <div class="abs fadeup d2" style="left:22px;bottom:170px;font-size:15px;font-weight:700;opacity:.85">${ko ? '23라운드, 한 바퀴 돌아볼까요? 🏁' : '23 rounds. Shall we take a lap? 🏁'}</div></div>` });
  // 1 팀
  out.push({ dur: 5600, html: () => `<div class="slide" style="background:var(--c1);color:var(--on)">
    <div class="abs" style="left:-80px;top:52%;width:520px;height:520px;border-radius:50%;background:var(--c3)"></div>
    <div class="abs" style="left:-80px;top:52%;width:520px;height:520px;border-radius:50%;border:22px solid var(--c2);transform:scale(.82)"></div>
    <div class="abs checker" style="left:0;right:0;top:calc(52% - 30px);height:16px;opacity:.85"></div>
    <div class="sl-title fadeup">${ko ? `${esc(nm())}${josa(nm(), '은', '는').slice(-1)} 올해\n이 팀과 달렸어요` : `This year, ${esc(nmIn())}\nraced with`}</div>
    <img class="abs popin" src="${logo(S.team)}" style="left:22px;top:150px;height:96px;max-width:60%;object-fit:contain;${['mercedes', 'mclaren', 'alpine', 'rb', 'williams', 'aston', 'audi', 'haas'].includes(S.team) && P.on !== '#ffffff' ? 'filter:brightness(0)' : ''}">
    <div class="abs ab fadeup d1" style="left:22px;top:258px;font-size:clamp(34px,11vw,44px)">${esc(TM.en.toUpperCase())}</div>
    <div class="abs fadeup d3" style="left:0;right:0;top:calc(52% + 80px);text-align:center;color:#fff">
      <div style="font-size:14px;font-weight:700;opacity:.8">${ko ? '전 세계' : 'Together with'}</div>
      <div class="ab" style="font-size:clamp(48px,16vw,64px);color:var(--ct);margin:6px 0 8px">${folHTML(TM.fol)}</div>
      <div style="font-size:15px;font-weight:800">${ko ? '명의 팬과 함께 응원했어요' : 'fans around the world'}</div></div></div>` });
  // 2 드라이버
  const st = drvStats(S.driver);
  out.push({ dur: 8400, play(el, isStatic) { if (isStatic) return; if (S.driver === 'RUS') { const im = $('.drvch2 img', el); if (im) im.src = 'assets/chars-left-w/RUS-down.webp?v=16'; } playRig(el, S.driver); }, html: () => `<div class="slide" style="background:var(--c3)">
    ${deco.speed(26)}<div class="abs ab popin" style="right:-20px;top:90px;font-size:clamp(200px,64vw,280px);color:var(--ct);opacity:.95;line-height:.8">${D.n}</div>
    <div class="sl-title fadeup">${ko ? '그리고 마음속 1번은' : 'And your number one'}</div>
    <div class="abs fadeup d2 drvname" style="left:22px;top:360px"><div class="tw" style="font-weight:900;font-style:italic;font-size:${D.last.length > 8 ? "clamp(32px,10.6vw,44px)" : "clamp(34px,11.5vw,48px)"};line-height:.95">${esc(D.en.split(' ')[0].toUpperCase())}<br>${esc(D.last)}</div>
      ${D.fol ? `<div style="font-size:13px;font-weight:700;margin-top:10px;opacity:.8">${ko ? `${fmtFol(D.fol)} 명의 팔로워와 함께` : `with ${fmtFol(D.fol)} followers`}</div>` : ''}</div>
    <div class="abs fadeup d3" style="left:22px;right:22px;bottom:90px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center">
      <div class="drvch2"><img src="assets/chars-left-w/${S.driver}.webp?v=16" alt=""></div>
      ${[['P' + st.pos, ko ? '최종 순위' : 'Final'], [st.pts, ko ? '포인트' : 'Points'], [st.w, ko ? '우승' : 'Wins'], [st.pod, ko ? '포디움' : 'Podiums']].map(([a, b]) => `<div class="drvst" style="background:color-mix(in srgb,var(--c3),#fff 9%);border-radius:12px;padding:10px 0"><div class="ab" style="font-size:22px;color:var(--ct)">${a}</div><div style="font-size:10px;font-weight:700;opacity:.7;margin-top:4px">${b}</div></div>`).join('')}</div></div>` });
  // 3 팬 유형
  const ft = fanType(), F = FAN_TYPES[ft];
  out.push({ dur: 9000, play(el, isStatic) { if (isStatic) return; el._t1 = setTimeout(() => sfx.chime(), 3000); const bt = $('.ftallbtn', el); if (bt) bt.onclick = e => { e.stopPropagation(); fanTypesOverlay(); }; wireCrowd(el); }, html: () => `<div class="slide" style="background:#0B0B0D">
    <div class="abs fadeup" style="left:0;right:0;top:64px;text-align:center;transition-delay:3.1s"><div style="font-size:12px;font-weight:800;opacity:${F.hidden ? 1 : .6};color:${F.hidden ? '#F5C542' : 'inherit'}">${F.hidden ? (ko ? '🔓 히든 유형을 찾았어요!' : '🔓 You unlocked the hidden type!') : (ko ? '나의 팬 유형은' : 'YOUR FAN TYPE IS')}</div><div class="ab ${F.hidden ? 'goldtx' : ''}" style="font-size:44px;margin-top:8px;color:var(--ct);letter-spacing:.04em">${ft}</div></div>
    <div class="abs fanpop ${F.hidden ? 'goldcard' : ''}" style="left:30px;right:30px;top:140px;height:260px;border-radius:24px;background:${F.hidden ? 'linear-gradient(135deg,#FFE9A8,#F5C542 40%,#FFB3E6 70%,#9FE6FF)' : 'var(--c2)'};overflow:hidden">
      <div class="abs" style="left:-30px;bottom:-60px;width:180px;height:180px;border-radius:50%;background:rgba(255,255,255,.35)"></div>
      <div class="abs" style="left:50%;top:14px;width:210px;height:235px;margin-left:-105px;animation:floaty 3s ease-in-out infinite">${charSVG(F.ch, F.hidden ? '#F5C542' : P.c1)}</div></div>
    ${F.hidden ? `<div class="hidglow"></div>` : ''}
    <div class="abs fadeup" style="left:16px;right:16px;top:418px;text-align:center;transition-delay:3.4s"><div style="font-size:26px;font-weight:900;letter-spacing:-.04em">${esc(L(F))}</div><div style="font-size:13px;opacity:.65;margin-top:6px;font-weight:500">${esc(S.lang === 'ko' ? F.dko : F.den)}</div></div>
    <div class="abs fadeup" style="left:24px;right:24px;top:484px;transition-delay:3.7s">${F.hidden ? `<div class="hidstats">${[['23/23', ko ? '전 경기' : 'Races'], ['6/6', ko ? '새벽 경기' : 'Late nights'], ['✓', ko ? '스프린트' : 'Sprints'], ['✓', ko ? '연습주행' : 'Practice']].map(([a, c]) => `<div><b class="ab">${a}</b><small>${c}</small></div>`).join('')}</div>` : fanBarsHTML()}<div style="font-size:9.5px;font-weight:600;opacity:.45;text-align:center;margin-top:12px">${ko ? '* 설문 답변 기준으로 계산했어요' : '* Calculated from your answers'}</div>${window.VIDEO_MODE ? '' : `<div style="text-align:center;margin-top:10px"><button class="ftallbtn">${ko ? '👀 16가지 유형 전부 보기 ›' : '👀 See all 16 types ›'}</button></div>`}</div>
    <div class="fanveil"></div><div class="fvtext"><div class="fv1">${ko ? '그리고, 설문 답변을 분석한 결과' : 'And after analysing your answers'}<span class="fvdots"><b>.</b><b>.</b><b>.</b></span></div><div class="fv2">${ko ? '나의 팬 유형은 과연…?' : 'Your fan type is…?'}</div></div>
    <div class="fanfog"></div><div class="fanclouds"><div class="cld l" style="left:-30%;top:-6%;width:300px;animation-delay:1.45s,2.75s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld l" style="left:18%;top:-6%;width:330px;animation-delay:1.50s,2.78s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:58%;top:-6%;width:360px;animation-delay:1.55s,2.81s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld l" style="left:-12%;top:8%;width:390px;animation-delay:1.60s,2.84s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:38%;top:8%;width:300px;animation-delay:1.65s,2.87s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:72%;top:8%;width:330px;animation-delay:1.70s,2.75s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld l" style="left:-30%;top:22%;width:360px;animation-delay:1.45s,2.78s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld l" style="left:18%;top:22%;width:390px;animation-delay:1.50s,2.81s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:58%;top:22%;width:300px;animation-delay:1.55s,2.84s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld l" style="left:-12%;top:36%;width:330px;animation-delay:1.60s,2.87s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:38%;top:36%;width:360px;animation-delay:1.65s,2.75s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:72%;top:36%;width:390px;animation-delay:1.70s,2.78s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld l" style="left:-30%;top:50%;width:300px;animation-delay:1.45s,2.81s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld l" style="left:18%;top:50%;width:330px;animation-delay:1.50s,2.84s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:58%;top:50%;width:360px;animation-delay:1.55s,2.87s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld l" style="left:-12%;top:64%;width:390px;animation-delay:1.60s,2.75s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:38%;top:64%;width:300px;animation-delay:1.65s,2.78s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:72%;top:64%;width:330px;animation-delay:1.70s,2.81s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld l" style="left:-30%;top:78%;width:360px;animation-delay:1.45s,2.84s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld l" style="left:18%;top:78%;width:390px;animation-delay:1.50s,2.87s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:58%;top:78%;width:300px;animation-delay:1.55s,2.75s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld l" style="left:-12%;top:90%;width:330px;animation-delay:1.60s,2.78s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:38%;top:90%;width:360px;animation-delay:1.65s,2.81s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div><div class="cld r" style="left:72%;top:90%;width:390px;animation-delay:1.70s,2.84s"><svg viewBox="0 0 190 110"><path d="M40,100 Q8,100 8,76 Q8,52 34,50 Q38,20 70,20 Q90,20 100,36 Q110,26 126,28 Q152,30 154,56 Q184,58 184,80 Q184,100 156,100 Z" fill="#EEF0F5"/><path d="M40,100 Q8,100 8,76 Q8,64 18,57 Q20,88 52,90 L160,90 Q178,88 184,80 Q184,100 156,100 Z" fill="#D3D7E1"/></svg></div></div>
    <div class="fansp"><span style="--dx:150px;--dy:0px;font-size:18px">⭐</span><span style="--dx:162px;--dy:62px;font-size:24px">✨</span><span style="--dx:131px;--dy:131px;font-size:30px">⭐</span><span style="--dx:33px;--dy:117px;font-size:18px">✨</span><span style="--dx:-40px;--dy:140px;font-size:24px">⭐</span><span style="--dx:-131px;--dy:131px;font-size:30px">✨</span><span style="--dx:-135px;--dy:52px;font-size:18px">⭐</span><span style="--dx:-180px;--dy:0px;font-size:24px">✨</span><span style="--dx:-189px;--dy:-73px;font-size:30px">⭐</span><span style="--dx:-94px;--dy:-94px;font-size:18px">✨</span><span style="--dx:-40px;--dy:-140px;font-size:24px">⭐</span><span style="--dx:47px;--dy:-164px;font-size:30px">✨</span><span style="--dx:94px;--dy:-94px;font-size:18px">⭐</span><span style="--dx:162px;--dy:-62px;font-size:24px">✨</span></div>
    ${crowdHTML(ft, P)}</div>` });
  // 연결 장면(주제가 바뀔 때 한 번씩): 작은 윗줄 + 큰 아랫줄, 터치 없이 바로 다음 장면으로
  const tzc = (l1, l2, bg, ink, cls, o = {}) => out.push({ dur: o.dur || 2200, tz: true, html: () => `<div class="slide tz tzc ${cls || ''}" style="background:${bg};--tzi:${ink}">${o.inner || ''}<div class="fvtext tzfv"><div class="fv1">${l1}</div><div class="fv2">${l2}${o.dots === false ? '' : '<span class="fvdots"><b>.</b><b>.</b><b>.</b></span>'}</div></div></div>` });
  tzc(ko ? '이제' : 'Now', ko ? '올해의 레이스를 돌아볼까요?' : 'let’s look back at your races', 'var(--c2)', '#111', 'tzr', { dots: false });
  // 4 슬롯머신
  out.push({ dur: 7000, html: () => `<div class="slide slotsl${window.VIDEO_MODE || innerHeight < 720 ? ' slm' : ''}" style="background:var(--c2);color:#111">
    <div class="abs" style="right:-60px;top:70px;width:200px;height:200px;border-radius:50%;background:var(--c1)"></div>
    <div class="sl-title fadeup">${ko ? `올해 ${esc(josa(nm(), '이', '가'))}\n챙겨 본 레이스는` : `Races ${esc(nmIn())}\nwatched this year`}</div>
    <div class="jrays"></div>
    <div class="machine"><div class="bulbs">${Array.from({ length: 22 }, (_, k) => { const top = k < 11, x = (k % 11) * 10; return `<i style="left:${x}%;${top ? 'top:-7px' : 'bottom:-7px'}"></i>`; }).join('')}</div><div class="jflash"></div><div class="sm" style="text-align:center;color:var(--ct);font-size:10px;letter-spacing:.3em">★ LAP·O·MATIC ★</div><div class="reels"><div class="reel"><div class="strip" data-v="${Math.floor(S.races / 10)}"></div></div><div class="reel"><div class="strip" data-v="${S.races % 10}"></div></div></div></div>
    <div class="jsp">${Array.from({ length: 18 }, (_, k) => { const a = k * 20 * Math.PI / 180, r = 150 + (k % 3) * 40; return `<span style="--dx:${Math.round(Math.cos(a) * r)}px;--dy:${Math.round(Math.sin(a) * r)}px;font-size:${18 + (k % 3) * 6}px">${k % 3 ? '✨' : '⭐'}</span>`; }).join('')}</div>
    <div class="abs jpop" style="left:0;right:0;top:468px;text-align:center"><div class="ab" style="font-size:30px">${S.races} / 23 ROUNDS</div>
      <div style="font-size:14px;font-weight:700;margin-top:10px">${ko ? `시즌의 ${Math.round(S.races / 23 * 100)}%를 함께 달렸어요 🏁` : `${Math.round(S.races / 23 * 100)}% of the season, together 🏁`}</div>
      <div style="font-size:13px;font-weight:700;margin-top:6px;opacity:.75">${ko ? `새벽 경기 ${DAWN.length}번 중 ${S.dawn}번을 버텼어요 🌙` : `Stayed up for ${S.dawn} of ${DAWN.length} late-night races 🌙`}</div>
      <div class="hrsbox"><div class="hrsic">⏱</div><div class="hrsr"><small>${isHL() ? (ko ? '하이라이트 시청 시간 (약)' : 'Highlights watched (approx.)') : ko ? '레이스 + 퀄리파잉 총 시청 시간' : 'Races + qualifying watched'}</small><div class="hrsn">${hmHTML(watchMins())}</div></div></div>${fanType() === 'FULL' ? `<div class="hrsfull">🔥 ${ko ? '연습주행·스프린트까지' : 'With practice & sprints'} <b>${hmHTML(fullMins())}</b></div>` : ''}</div></div></div>`,
    play(el, isStatic) {
      $$('.strip', el).forEach((s, i) => {
        const v = +s.dataset.v, n = 20 + i * 10; let html = ''; for (let k = 0; k <= n; k++) html += `<div>${k === n ? v : Math.floor(rnd() * 10)}</div>`; s.innerHTML = html;
        if (isStatic) { s.style.transform = `translateY(-${n * 172}px)`; return; }
        s.style.transition = 'none'; s.style.transform = 'translateY(0)';
        requestAnimationFrame(() => requestAnimationFrame(() => { s.style.transition = `transform ${1.6 + i * .7}s cubic-bezier(.15,.85,.25,1)`; s.style.transform = `translateY(-${n * 172}px)`; }));
      });
      if (isStatic) { el.classList.add('jack'); return; }
      sfx.ticks(2.2, 24);
      el._t1 = setTimeout(() => { el.classList.add('jack'); beep(1046, .25, .12); [523, 659, 784, 1046].forEach((f, k) => setTimeout(() => beep(f, .16, .08), 80 + k * 70)); setTimeout(() => sfx.cheer && sfx.cheer(1), 300); }, 2350);
    } });
  // 짧은 연결 장면: 작은 윗줄 + 큰 아랫줄... (터치 없이 바로 다음 장면으로)
  // 5 베스트 레이스 (선택한 팀·드라이버의 그 경기 이야기)
  const raceRow = (rn, i, big) => {
    const r = R(rn), ln = raceLine(rn), desc = raceDesc(rn);
    return `<div class="brow fadeup ${big ? 'big' : ''}" style="transition-delay:${(.9 + i * 1.4).toFixed(2)}s">
      <div class="ab n">${i + 1}</div>
      <div class="bt"><div class="bm">R${String(rn).padStart(2, '0')} · ${esc(r.venue)} · ${r.date}</div><div class="bn">${esc(raceName(r))}</div>
      ${desc ? `<div class="bd">${esc(desc)}</div>` : ''}
      <div class="bc">${ln.map(x => `<span class="${x.team ? 'tm' : 'dr'}">${x.team ? `${esc(L(TM))} +${x.pts}` : `${esc(x.who)} ${esc(x.p)}${x.pts ? ` +${x.pts}` : ''}`}</span>`).join('')}</div></div></div>`;
  };
  // 펼친 박스 줄글: 팀 이야기(있으면) + 고른 드라이버 순위 한 문장, 없으면 기존 한 줄 설명
  const raceStory = rn => {
    const SRC = ko ? window.RSTORY : window.RSTORY_EN, st = SRC && SRC[rn] && SRC[rn][S.team];
    if (!st) return raceDesc(rn);
    const r = S.driver && R(rn).res[S.driver]; if (!r || r[2] === S.team) return st; // 같은 팀 드라이버면 줄글에 이미 나오므로 칭찬 문장 생략
    if (!ko) { const nmE = DRIVERS[S.driver].en.split(' ').slice(-1)[0], p = r[0], n = +p;
      return st + ' ' + (p === 'NC' ? `${nmE} didn't make it to the finish this time.`
        : n === 1 ? `${nmE} won this one!`
        : n <= 3 ? `${nmE} made the podium in P${n}.`
        : n <= 6 ? `${nmE} took valuable points in P${n}.`
        : n <= 10 ? `${nmE} scored points in P${n}.`
        : n <= 15 ? `${nmE} took the flag in P${n}.`
        : `${nmE} finished P${n}. A meaningful day, racing to the very end.`); }
    const nmD = DRIVERS[S.driver].ko.split(' ').slice(-1)[0], who = josa(nmD, '은', '는'), p = r[0], n = +p;
    const tail = p === 'NC' ? `${who} 아쉽게 완주하지 못했어요.`
      : n === 1 ? `${who} 이 경기 우승!`
      : n <= 3 ? `${who} ${n}위로 포디움에 올랐어요.`
      : n <= 6 ? `${who} ${n}위로 귀한 포인트를 챙겼어요.`
      : n <= 10 ? `${who} ${n}위로 포인트를 따냈어요.`
      : n <= 15 ? `${who} ${n}위로 체커기를 받았어요.`
      : `${who} ${n}위로 완주했어요. 끝까지 달린 의미 있는 하루였어요.`;
    return st + ' ' + tail;
  };
  const raceBox = (rn, i) => {
    const r = R(rn), ln = raceLine(rn), on = i === 0;
    return `<div class="brow brx fadeup${on ? ' big on' : ''}" data-i="${i}" style="transition-delay:${(.5 + i * .18).toFixed(2)}s">
      <div class="ab n">${i + 1}</div>
      <div class="bt"><div class="bm">R${String(rn).padStart(2, '0')} · ${esc(r.venue)} · ${r.date}</div><div class="bn">${esc(raceName(r))}</div>
      <div class="bc">${ln.map(x => `<span class="${x.team ? 'tm' : 'dr'}">${x.team ? `${esc(L(TM))} +${x.pts}` : `${esc(x.who)} ${esc(x.p)}${x.pts ? ` +${x.pts}` : ''}`}</span>`).join('')}</div>
      <div class="bp">${esc(raceStory(rn))}</div></div>${window.CIRCUITS && CIRCUITS[rn] ? `<svg class="bmini" viewBox="-4 -4 108 108" aria-hidden="true"><path d="${CIRCUITS[rn]}"/></svg>` : '<i class="chev">⌄</i>'}</div>`;
  };
  // 접힌 박스 아래 빈자리에서 캐릭터가 빼꼼 (박스를 누르면 내려가고 그 자리에 서킷이 그려짐)
  const peekBest = (el, boxes) => {
    const pk = $('.bpeek', el), im = $('img', pk), last = boxes[boxes.length - 1]; if (!pk || !last) return;
    const fit = () => {
      let top = .1; // 그림 위쪽 빈 여백 비율: 말풍선을 머리 바로 위에 붙이려고 잼
      try { const c = document.createElement('canvas'); c.width = c.height = 60; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 60, 60); const d = x.getImageData(0, 0, 60, 60).data; let k = 3; while (k < d.length && d[k] < 60) k += 4; if (k < d.length) top = Math.floor(k / 240) / 60; } catch (e) {}
      const room = el.clientHeight - last.parentElement.offsetTop - last.offsetTop - last.offsetHeight - 60, vis = .88 - top;
      const w = Math.min(290, room / vis);
      pk.classList.toggle('nochar', w < 130);
      pk.style.setProperty('--pw', Math.round(w) + 'px'); pk.style.setProperty('--ph', Math.round(w < 130 ? Math.max(0, room - 4) : w * vis) + 'px');
      pk.classList.add('ready');
    };
    if (im.complete && im.naturalWidth) fit(); else { im.onload = fit; im.onerror = () => pk.remove(); }
  };
  const wireBest = el => {
    const boxes = $$('.brx', el), circ = $$('.bcirc .bci', el), labs = $$('.bclabs .bci', el);
    const bc = $('.bcirc', el);
    const pickBg = i => { el.classList.add('bsel'); [circ, labs].forEach(a => { a.forEach(c => c.classList.remove('sel')); void el.offsetWidth; a[i] && a[i].classList.add('sel'); }); if (bc) bc.style.setProperty('--bcw', Math.round(Math.min(440, innerWidth * 1.07)) + 'px'); };
    const lite = document.documentElement.classList.contains('iab');
    const setOn = i => boxes.forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('big', k === i); });
    // FLIP: 바뀌기 전후 위치·높이를 재서 부드럽게 이어 줌 (앱 안 브라우저는 transform·opacity만)
    const flip = i => { const bf = boxes.map(b => b.getBoundingClientRect()); el.classList.add('bopened'); setOn(i); const af = boxes.map(b => b.getBoundingClientRect());
      boxes.forEach((b, k) => { const dy = bf[k].top - af[k].top, dh = Math.abs(bf[k].height - af[k].height) > 1;
        if (dh && !lite) { b.style.overflow = 'hidden'; const a = b.animate([{ height: bf[k].height + 'px', transform: `translateY(${dy}px)` }, { height: af[k].height + 'px', transform: 'none' }], { duration: 440, easing: 'cubic-bezier(.3,.8,.3,1)' }); a.onfinish = a.oncancel = () => { b.style.overflow = ''; }; }
        else if (Math.abs(dy) > 1) b.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 440, easing: 'cubic-bezier(.3,.8,.3,1)' }); });
      const ob = boxes[i]; if (ob) { ob.classList.remove('reveal'); void ob.offsetWidth; ob.classList.add('reveal'); } };
    const open = i => { flip(i); pickBg(i); };
    const ding = () => { sfx.whoosh(.05); [523, 784].forEach((f, k) => setTimeout(() => beep(f, .16, .08), 160 + k * 80)); }; // 나연: 세 박스 모두 같은 높이, 살짝 낮게
    // 처음엔 모두 접힌 채로 차례로 올라오고(서킷도 이때 그려짐), 잠깐 쉰 뒤 1번이 펼쳐짐
    setOn(-1); el.classList.add('bintro', 'bsel'); peekBest(el, boxes);
    el._cts = boxes.map((b, i) => setTimeout(() => { sfx.pop(); [523, 659, 784].slice(i, i + 1).forEach(f => { beep(f, .22, .08); setTimeout(() => beep(f * 1.5, .26, .06), 90); }); }, 480 + i * 1000)); // 박스가 올라올 때마다 한 음씩 높게
    boxes.forEach((b, i) => b.onclick = e => { e.stopPropagation(); (el._cts || []).forEach(clearTimeout); el.classList.remove('bintro'); if (window.storyAutoPause) storyAutoPause(); if (!b.classList.contains('on')) { ding(); open(i); setTimeout(() => b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 60); } });
    el.onclick = e => { if (e.target.closest('.brx,button')) return; const rc = el.getBoundingClientRect(), x = (e.clientX - rc.left) / rc.width; if (x < 1 / 3) $('#sp').click(); else if (x > 2 / 3) $('#sn').click(); };
  };
  out.push({ dur: 8400, sel: !window.VIDEO_MODE, play(el, isStatic) { if (isStatic) return; if (!window.VIDEO_MODE) return wireBest(el); el._cts = S.best.map((rn, i) => setTimeout(() => { sfx.whoosh(.035); [660, 990].forEach((f, k) => setTimeout(() => beep(f + i * 110, .12, .05), 260 + k * 80)); }, (.9 + i * 1.4) * 1000)); },
    html: () => `<div class="slide" style="background:var(--c1);color:var(--on)">
    <div class="bcirc">${S.best.map((rn, i) => window.CIRCUITS && CIRCUITS[rn] ? `<div class="bci${i === S.best.length - 1 ? ' last' : ''}" data-rn="${rn}" style="animation-delay:${(.9 + i * 1.4).toFixed(2)}s"><svg viewBox="-4 -4 108 108"><path pathLength="1" style="animation-delay:${(.9 + i * 1.4).toFixed(2)}s" d="${CIRCUITS[rn]}"/></svg></div>` : '').join('')}</div>
    <div class="bclabs">${S.best.map((rn, i) => window.CIRCUITS && CIRCUITS[rn] ? `<div class="bci${i === S.best.length - 1 ? ' last' : ''}" data-rn="${rn}" style="animation-delay:${(.9 + i * 1.4).toFixed(2)}s"><b class="ab">${i + 1}</b><span>${esc(R(rn).venue)}</span></div>` : '').join('')}</div>
    <div class="sl-title fadeup">${ko ? `${esc(nm())}의\n베스트 레이스 TOP 3` : `${esc(nmPos())}\nbest races`}</div>
    ${window.VIDEO_MODE ? `<div class="abs" style="left:14px;right:14px;top:150px">${S.best.map((rn, i) => raceRow(rn, i, i === 0)).join('')}</div>` : `<div class="blist">${S.best.map((rn, i) => raceBox(rn, i)).join('')}</div><div class="bpeek" aria-hidden="true"><img src="assets/chars-left-w/${S.driver}.webp?v=16" alt=""><span>${ko ? '어떤 경기부터 볼까요? 👆' : 'Which race first? 👆'}</span></div>`}</div>` });
  // 6 직관 (큰 지구본, js/live-globe.js)
  if (S.live.length) out.push(liveSlide());
  const momBg = `<div class="abs" style="inset:0;background:radial-gradient(circle at 20% 25%,${P.c1}55,transparent 50%),radial-gradient(circle at 85% 80%,${P.c2 || P.c1}44,transparent 50%)"></div>`; // 순간들 연결 장면과 긁기 장면이 같은 배경을 씀
  tzc(ko ? '울고 웃었던' : 'The laughs and the tears,', ko ? '잊을 수 없는 그 순간들' : 'those unforgettable moments', '#18181d', '#fff', 'tzf', { dur: 3700, inner: `${momBg}${[['m1', '😆', ko ? '기뻤던 순간' : 'Happy'], ['m2', '💔', ko ? '아팠던 순간' : 'Sad'], ['m3', '🏎', ko ? '오버테이크' : 'Overtake'], ['m4', '📻', ko ? '팀 라디오' : 'Team radio']].map(([c, e, t]) => `<div class="tzm ${c}"><div class="lab">${e} ${t}</div><span>${e}</span></div>`).join('')}` });
  // 7 기쁜 + 슬픈 순간 (긁으면 다음 카드가 올라옴)
  const mCard = (k, em, lab) => { const m = momentData(k) || {}; return `<div class="scratch s2" data-k="${k}"><div class="lab">${lab}</div><div class="ph" data-photo="${k}">${em}</div><div class="tx"><small>${esc(m.when || '')}</small><b>${esc(m.what || '')}</b></div><canvas></canvas></div>`; };
  out.push({ dur: 0, scratch: true, html: () => `<div class="slide scrs" style="background:#18181d">
    ${momBg}
    <div class="sl-title fadeup">${ko ? '올해 가장\n기뻤고, 아팠던 순간' : 'The moments that\nlifted & broke you'}</div>
    <div class="mstack">${mCard('happy', '😆', ko ? '😆 소리 질렀던 순간' : '😆 You screamed')}${mCard('sad', '💔', ko ? '💔 마음 아팠던 순간' : '💔 It hurt')}</div>
    <div class="abs hint" style="left:0;right:0;bottom:84px;text-align:center;font-size:14px;font-weight:700">👆 ${ko ? '손가락으로 긁어서 확인하세요' : 'Scratch to reveal'}</div></div>` });
  // 옆에서 본 F1 차 실루엣 (오른쪽으로 달림)
  const f1car = (body, acc) => `<svg viewBox="0 0 160 44" width="150" height="41"><path d="M4,30 L4,14 L18,14 L18,22 L40,22 L58,12 L74,12 L80,6 L90,6 L96,18 L132,22 L156,30 L156,34 L4,34Z" fill="${body}"/><path d="M2,10 L22,10 L22,16 L2,16Z" fill="${acc}"/><path d="M140,30 L158,30 L158,36 L136,36Z" fill="${acc}"/><path d="M74,12 Q84,4 96,16" fill="none" stroke="${acc}" stroke-width="3"/><circle cx="30" cy="33" r="10" fill="#111"/><circle cx="30" cy="33" r="4" fill="${acc}"/><circle cx="124" cy="34" r="9" fill="#111"/><circle cx="124" cy="34" r="3.5" fill="${acc}"/></svg>`;
  // 8 오버테이크 + 팀 라디오 (탭하면 라디오가 올라옴)
  const ov = S.overtake && S.overtake.id ? OVERTAKES.find(o => o.id === S.overtake.id) : null;
  const ovD = ov ? DRIVERS[ov.d] : D, ovT = TEAMS[ovD.team];
  const rd = radioData() || {}, rdD = DRIVERS[rd.d] || D, rdT = TEAMS[rdD.team], rcol = ['ferrari', 'redbull', 'cadillac'].includes(rdD.team);
  // 앞차: 길 위에 반투명 검정을 얹은 색(진짜 투명하게 하면 차선이 비쳐 보여서 섞은 색으로)
  const road = mixHex('#000000', ovT.c1, ovD.team === 'cadillac' ? .18 : .32), shade = k => mixHex('#08080A', road, k);
  out.push({ dur: 0, radio: true, html: () => `<div class="slide ovs" style="background:${ovT.c3 || '#111'}">
    <div class="abs" style="inset:0;background:radial-gradient(circle at 80% 18%,${ovT.c1}33,transparent 55%)"></div>
    <div class="sl-title fadeup" style="top:62px">${ko ? '올해의 오버테이크 🏎' : 'Overtake of the year 🏎'}</div>
    <div class="abs ovc popin" style="--tc:${ovT.c1};--to:${ovT.on}${ovD.team === 'cadillac' ? ';--trk:.18' : ''}">
      ${ov ? `<div class="ovtag">${esc(L(ov))}${ov.winner ? ' 🏆' : ''}</div>` : `<div class="ovtag">${ko ? '내가 기억하는 추월' : 'From my memory'}</div>`}
      <div class="ab ovbig">${ov ? ovD.n : '»'}</div>
      <div class="ovtrack"><i></i></div>
      <div class="ovcar them">${f1car(shade(.62), shade(.3))}</div>
      <div class="ovcar me">${f1car(ovT.c1, ovT.c2 || '#fff')}</div></div>
    <div class="abs ovtx fadeup d2">
      ${ov ? `<div class="tw ovname" style="color:${ctOf(ovT)}">${esc(ovD.last)}</div><div class="ovdesc">${esc(ko ? ov.dko : ov.den)}</div>`
      : `<div class="ovdesc" style="font-size:20px;font-weight:900">${esc(S.overtake ? S.overtake.text : '')}</div>`}</div>
    <button class="abs rnext" style="left:28px;right:28px;bottom:84px">📻 ${ko ? '그리고 올해의 팀 라디오 듣기' : 'And your team radio of the year'}</button>
    <div class="bradio rup"><div class="top"><div class="num" style="color:${ctOf(rdT)}">${rdD.n}</div><div class="nm"><span style="color:${ctOf(rdT)}">${esc(rdD.last)}</span><br>RADIO</div></div>
      <div class="wv">${wave(44, rdT.c1).replace('class="wave"', 'class="wave" style="height:34px;color:' + ctOf(rdT) + '"')}<img src="assets/logos/${rcol ? rdD.team : rdT.logo}.png" alt=""${rdD.team === 'ferrari' ? ' class="lgsm"' : ''}></div><div style="height:4px;background:${rdT.c1}"></div>
      <div class="txt ${/[가-힣]/.test(rd.q || '') ? 'ko' : ''} ${(rd.q || '').length > 110 ? 'xlong' : (rd.q || '').length > 65 ? 'long' : ''}" data-full="${esc('"' + (rd.q || '') + '"')}"></div>
      <div class="sub">${ko && rd.ko ? `<b>"${esc(rd.ko)}"</b>` : ''}<small>${esc(L(rd.who))}</small></div></div></div>`,
    play(el, isStatic) {
      const panel = $('.rup', el), btn = $('.rnext', el), tx = $('.txt', el), full = tx.dataset.full;
      if (isStatic) { panel.classList.add('in', 'settle'); btn.remove(); tx.textContent = full; return; }
      let opened = false;
      onAnim($('.ovcar.me', el), [1200, 1950], k => k ? sfx.pop() : sfx.flyby(.4)); // 차 지나감 → 번호
      const open = () => {
        if (opened) return; opened = true; clearTimeout(el._auto); btn.classList.add('gone'); panel.classList.add('in');
        radioSfx();
        tx.innerHTML = '<span></span><i class="caret"></i>'; const sp = $('span', tx); let i = 0;
        setTimeout(() => { const iv = setInterval(() => { sp.textContent = full.slice(0, ++i); if (full[i - 1] && full[i - 1] !== ' ') sfx.key(); if (i >= full.length) { clearInterval(iv); el._t9 = setTimeout(() => { panel.classList.add('settle'); sfx.whoosh(.07); setTimeout(() => { beep(220, .09, .07); beep(165, .12, .05); }, 560); const c = $('.caret', tx); if (c) c.remove(); }, 1300); el._done && el._done(4400); } }, 45); el._iv = iv; }, 1100);
      };
      btn.onclick = e => { e.stopPropagation(); open(); };
      el._auto = setTimeout(open, window.VIDEO_MODE ? 2600 : 7000);
    } });
  // 9 카드팩 → 포디움 세리머니
  const CHARS = ['headset', 'sun', 'halo', 'cloud', 'owl', 'blind', 'moon', 'shield', 'cape', 'croissant', 'popcorn', 'graph', 'earbuds', 'laugh', 'balloon'];
  const myCh = (FAN_TYPES[fanType()] || {}).ch || 'headset';
  const chFor = (c, rank) => { if (rank === 1) return myCh; const pool = CHARS.filter(x => x !== myCh); let hsh = 0; for (const ch of c) hsh = (hsh * 31 + ch.charCodeAt(0)) % 997; return pool[(hsh + rank * 3) % pool.length]; };
  const podChar = (c, rank) => { const d = DRIVERS[c], tm = TEAMS[d.team]; return `<div class="pchar r${rank}" style="--tc:${tm.c1};--to:${tm.on}"><div class="pn">${d.n} ${esc(d.last)}</div><img class="pimg cut" src="assets/chars-cut-w/${c}.webp?v=16" alt=""></div>`; };
  const confetti = () => { let s2 = ''; const cols = [P.c1, P.c2, '#fff', '#FFE14D', '#ff7aa8']; for (let i = 0, nC = window.VIDEO_MODE ? 36 : 70; i < nC; i++) s2 += `<i style="left:${rnd() * 100}%;background:${cols[i % cols.length]};animation-delay:${(rnd() * 1.6).toFixed(2)}s;animation-duration:${(2.2 + rnd() * 1.8).toFixed(2)}s;transform:rotate(${Math.round(rnd() * 360)}deg);width:${6 + Math.round(rnd() * 6)}px;height:${8 + Math.round(rnd() * 8)}px"></i>`; return `<div class="confetti">${s2}</div>`; };
  // 올해의 드라이버 TOP 5: 카드팩 → #5~#2 한 장씩 넘김 → #1 단독 등장 → 포디움
  const T5 = S.top5.filter(c => DRIVERS[c]);
  const tkArt = (d, tm, c) => `<div class="tkart tkimg"><img src="assets/chars-w/${c === 'RUS' ? 'RUS-down' : c}.webp?v=16" alt=""></div>`;
  const tkCard = (c, i) => { const d = DRIVERS[c], tm = TEAMS[d.team], s2 = drvStats(c), bl = (ko ? window.DRV_BLURB : window.DRV_BLURB_EN || {})?.[c] || '';
    return `<div class="tk${i === 0 ? ' one' : ''}" data-i="${i}" style="--tc:${tm.c1};--t2:${tm.c2 || tm.c1};--to:${tm.on}"><div class="in">
      <div class="face back"><i class="holo"></i><i class="holo2"></i><div><b class="ab">LAP OF<br>2026</b><small>TOP 5 DRIVERS</small></div></div>
      <div class="face front" data-r="${i + 1}" data-n="${d.n}"><i class="holo"></i><i class="holo2"></i><div class="tkstripe"></div><div class="tkside">LAP OF 2026 · TOP 5 · LAP OF 2026</div>
        <div class="tkhead"><span class="ab">#${i + 1}</span><img src="${logo(d.team)}" alt=""></div>
        <div class="tkrow">${tkArt(d, tm, c)}
        <div class="tkname"><small>${esc(d.en.split(' ')[0].toUpperCase())}</small><b>${esc(d.last)}</b></div></div>
        <div class="tkst"><div><b class="ab">P${s2.pos}</b><small>${ko ? '최종 순위' : 'FINAL'}</small></div><div><b class="ab">${s2.pts}</b><small>PTS</small></div><div><b class="ab">${s2.w}</b><small>${ko ? '우승' : 'WINS'}</small></div><div><b class="ab">${s2.pod}</b><small>${ko ? '포디움' : 'PODIUMS'}</small></div></div>
        ${bl ? `<p class="tkbl">${esc(bl)}</p>` : ''}</div></div></div>`; };
  tzc(ko ? '그리고' : 'And now', ko ? '올해 내 마음속 TOP 5는' : 'your top 5 drivers of the year', '#0B0B10', '#fff', 'tzk');
  out.push({ dur: 0, pack: true, html: () => `<div class="slide t5s${window.VIDEO_MODE || innerHeight < 720 ? ' t5m' : ''}" style="background:#0B0B10">
    <div class="abs t5bg" style="inset:0;background:radial-gradient(circle at 50% 40%,${P.c1}55,transparent 60%)"></div>
    <div class="abs t5dark"></div>
    <div class="abs ptitle" style="left:0;right:0;top:58px;text-align:center"><div style="font-size:12px;font-weight:800;letter-spacing:.1em;color:var(--ct)">DRIVER PACK · 2026</div><div class="t5t1" style="font-size:22px;font-weight:900;letter-spacing:-.04em;margin-top:6px">${ko ? `${esc(nm())}의 올해의 드라이버 TOP 5` : `${esc(nm())}'s driver TOP 5`}</div></div>
    <div class="abs t5one"><small>${ko ? '그리고 대망의' : 'And your'}</small><b>${ko ? '올해의 나의 드라이버 🏆' : 'No.1 driver of the year 🏆'}</b></div>
    <div class="tkdeck">${T5.map(tkCard).join('')}</div>
    <div class="t5sp">${Array.from({ length: 16 }, (_, k) => `<i style="left:${[8, 88, 14, 80, 4, 94, 20, 74, 10, 90, 26, 68, 6, 84, 16, 78][k]}%;top:${[22, 26, 40, 44, 58, 62, 74, 78, 32, 52, 86, 30, 48, 70, 64, 88][k]}%;animation-delay:${(k * .17).toFixed(2)}s;font-size:${14 + (k % 3) * 6}px">✦</i>`).join('')}</div>
    <div class="pack2"><i class="pglow"></i><div class="ptop"></div><div class="pbody"><small>TRADING CARD PACK</small><em>${ko ? `${esc(nm())}의` : esc(nmPos())}</em><b class="ab">TOP 5<br>DRIVERS</b><span>2026</span></div><i class="pshine"><u></u></i></div>
    <div class="t5hint">${ko ? '탭해서 뜯기 ✂' : 'Tap to open ✂'}</div>
    <div class="podium">${confetti()}
      <div class="ptitle2"><div class="ab" style="font-size:44px;color:#fff;text-shadow:0 4px 0 var(--c1)">PODIUM!</div><div style="font-size:16px;font-weight:900;margin-top:6px">${ko ? '올해의 TOP 5, 다 같이 세리머니 🍾' : 'Your TOP 5 take the podium 🍾'}</div></div>
      <div class="pstage">${[3, 1, 0, 2, 4].map(k => `<div class="pcol p${k + 1}" style="${S.top5[k] ? (t => `--bc:${t.c1};--bo:${t.on}`)(TEAMS[DRIVERS[S.top5[k]].team]) : ''}">${S.top5[k] ? podChar(S.top5[k], k + 1) : ''}<div class="pblock"><span class="ab">${k + 1}</span></div></div>`).join('')}</div></div></div>`,
    play(el, isStatic) {
      const cards = $$('.tk', el), pack = $('.pack2', el), pod = $('.podium', el), hint = $('.t5hint', el), V = !!window.VIDEO_MODE;
      const toPodium = () => { el.classList.add('podon'); pod.classList.add('on'); };
      if (isStatic) { pack.remove(); hint.remove(); cards.forEach(c => c.classList.add('gone')); toPodium(); return; }
      let cur = -1, stage = 'pack'; if (T5.length) loadCardRig(T5[T5.length - 1]);
      el.querySelectorAll('img').forEach(im => { if (im.decode) im.decode().catch(() => {}); });
      // 설명이 카드 아래에서 잘리지 않게 글자 크기를 맞춤
      cards.forEach(c => { const nm = c.querySelector('.tkname b'); if (!nm) return; let fs = parseFloat(getComputedStyle(nm).fontSize), n = 0;
        while (nm.scrollWidth > nm.clientWidth + 1 && fs > 11 && n++ < 30) { fs -= .5; nm.style.fontSize = fs + 'px'; } });
      cards.forEach(c => { const f = c.querySelector('.front'), b = c.querySelector('.tkbl'); if (!f || !b) return;
        // 앱 안 브라우저는 뒤집기 전 앞면이 display:none이라 크기를 못 재서 글자가 9px까지 줄어들었음 → 잴 때만 잠깐 앞면을 보이게
        const hid = !f.clientHeight && !c.classList.contains('flip'); if (hid) c.classList.add('flip', 'tkmeasure');
        b.style.webkitLineClamp = 'none'; b.style.overflow = 'visible'; let fs = parseFloat(getComputedStyle(b).fontSize), n = 0;
        const pb = parseFloat(getComputedStyle(f).paddingBottom) || 0, over = () => b.offsetTop + b.offsetHeight > f.clientHeight - pb + 1;
        while (over() && fs > 9 && n++ < 30) { fs -= .5; b.style.fontSize = fs + 'px'; } if (hid) c.classList.remove('flip', 'tkmeasure'); });
      const pile = () => cards.forEach((c, i) => { if (i < cur || cur < 0) { const k = cur < 0 ? cards.length - 1 - i : cur - 1 - i; c.style.setProperty('--k', Math.max(0, cards.length - 1 - i)); } });
      const setHint = t => { hint.textContent = t; hint.classList.toggle('on', !!t); };
      const show = i => {
        cur = i; const c = cards[i];
        c.classList.add('cur');
        if (i === 0) { el.classList.add('p1on'); c.classList.add('spin'); setTimeout(() => { c.classList.add('flip'); }, 1300); [784, 988, 1175, 1568].forEach((f, j) => setTimeout(() => beep(f, .14, .08), 1300 + j * 90)); }
        else setTimeout(() => { c.classList.add('flip'); beep(700 + (cards.length - i) * 90, .08, .08); }, 300);
        playCardRig(c, T5[i], T5[i] === 'RUS' ? (i === 0 ? 2000 : 650) : i === 0 ? 2500 : 1300); if (i > 0) loadCardRig(T5[i - 1]);
        stage = 'card';
        setHint(i === 0 ? (ko ? '탭해서 포디움으로 ›' : 'Tap for the podium ›') : (ko ? '탭해서 다음 카드 ›' : 'Tap for the next card ›'));
        clearTimeout(el._auto); el._auto = setTimeout(next, V ? (i === 0 ? 3400 : 2700) : (i === 0 ? 9000 : 8000));
      };
      const next = () => {
        clearTimeout(el._auto);
        if (stage === 'pack') return open();
        if (stage !== 'card') return;
        if (cur === 0) { stage = 'pod'; setHint(''); cards[0].classList.add('gone'); el.classList.remove('p1on');
          setTimeout(() => { toPodium(); [523, 659, 784, 1046].forEach((f, k) => setTimeout(() => beep(f, .18, .09), k * 120)); setTimeout(() => sfx.cheer(3), 900); el._done && el._done(6000); }, 350); return; }
        const c = cards[cur]; c.classList.remove('cur'); c.classList.add('gone'); sfx.whoosh && sfx.whoosh(.05);
        stage = 'wait'; setTimeout(() => show(cur - 1), 420);
      };
      const open = () => {
        if (stage !== 'pack') return; stage = 'opening'; setHint(''); pack.classList.add('tearing'); sfx.rip(.4);
        setTimeout(() => { pack.classList.add('open'); el.classList.add('dealt'); sfx.whoosh(.05); }, 460);
        setTimeout(() => show(cards.length - 1), 1450);
      };
      cards.forEach((c, i) => c.style.setProperty('--k', cards.length - 1 - i));
      // 팩을 먼저 가운데 보여주고 → 아래로 내려가 화면 아래에 걸친 다음 → 뜯기
      stage = 'intro'; onAnim($('.pshine u', el), [900], () => sfx.shimmer());
      const lower = () => { if (stage !== 'intro') return; clearTimeout(el._low); pack.classList.add('low'); sfx.whoosh && sfx.whoosh(.04);
        el._low = setTimeout(() => { stage = 'pack'; setHint(ko ? '탭해서 뜯기 ✂' : 'Tap to open ✂'); el._auto = setTimeout(open, V ? 1100 : 3000); }, 650); };
      el.onclick = e => { if (e.target.closest('button,.snav,#sn,#sp')) return; e.stopPropagation(); if (stage === 'intro') return lower(); next(); };
      el._low = setTimeout(lower, V ? 900 : 1500);
    } });
  tzc(ko ? '마지막으로' : 'And finally,', ko ? '2026 시즌을 마무리하며' : 'wrapping up your 2026 season', 'var(--c3)', '#fff', 'tzw');
  // 10 한 단어(2026) → 2027 무전: 한 장면 안에서 2027 패널이 확 올라옴
  const w = wordText();
  out.push({ dur: 0, play(el, isStatic) { if (isStatic) return;
    // 2027은 버튼(또는 → )을 눌러야 올라옴. 2027 쪽 애니메이션은 원래 2.6초 뒤 시작이라, 누르는 순간 2.5초를 건너뜀
    const SKIP = 2500; let went = false;
    // 질문 문구가 먼저 크게 → 제자리로 올라가면 → 단어가 팡 → 점수 → 이모지 비
    const lb = $('.w1lab span', el), wd = $('.w1wd', el);
    if (lb) lb.style.setProperty('--ls', Math.min(1.75, (el.clientWidth - 48) / lb.offsetWidth).toFixed(3));
    if (wd) onAnim(wd, [1850], () => { sfx.pop(); [523, 784].forEach((f, k) => setTimeout(() => beep(f, .2, .06), 60 + k * 90)); });
    const go27 = () => { if (went) return false; went = true; clearTimeout(el._t1); $$('.scnext', el).forEach(b => b.remove());
      const pp = $('#story.spaused #pp'); if (pp) pp.click();
      el.classList.add('go27'); el.getAnimations({ subtree: true }).forEach(a => { const n = a.effect && a.effect.target; if (n && n.closest('.y27pan,.msgbig')) a.currentTime = SKIP; });
      sfx.whoosh(); el._t2 = setTimeout(() => { radioSfx(); setTimeout(() => { beep(392, .5, .06); beep(523, .5, .06); beep(784, .6, .07); }, 260); }, 3900 - SKIP);
      if (el._done) el._done(11000 - SKIP); return true; };
    el._next = go27;
    // 이모지 비 소리: 이모지가 바닥에 닿는 순간마다 뽁 (0.1초 이상 간격). onAnim이라 일시정지·장면 넘김을 따라감
    const drops = $$('.erain span', el).map(s => ({ s, a: parseFloat(s.style.animationDelay) * 1000, z: (parseFloat(s.style.animationDelay) + parseFloat(s.style.animationDuration)) * 1000, x: parseFloat(s.style.left) / 48 - 1 }));
    if (drops.length) { const last = drops.reduce((a, b) => a.z > b.z ? a : b), hits = [];
      drops.map(o => ({ t: o.a + (o.z - o.a) * .92, x: o.x, w: (parseFloat(o.s.style.fontSize) - 20) / 30 })).sort((a, b) => a.t - b.t).forEach(o => { if (!hits.length || o.t - hits[hits.length - 1].t >= 100) hits.push(o); });
      onAnim(last.s, hits.map(o => o.t), k => sfx.ppok(hits[k].w, hits[k].x)); }
    el._t1 = setTimeout(() => { el.appendChild(nextPill(ko ? '2027로 넘어가기 ›' : 'On to 2027 ›', go27)); sfx.pop(); }, 5200);
  }, html: () => `<div class="slide w27" style="background:var(--c3)">
    <div class="abs" style="left:-40px;top:26px;width:calc(100% + 80px);height:220px;background:var(--c1);transform:rotate(-6deg)"></div>
    <div class="abs" style="left:24px;right:24px;top:62px;color:var(--on)"><div class="w1lab" style="font-size:14px;font-weight:800"><span>${ko ? `${esc(nm())}의 2026을 한 단어로 하면` : `${esc(nmPos())} 2026 in one word`}</span></div>
      <div class="popin w1wd" style="font-size:clamp(40px,13vw,56px);font-weight:900;letter-spacing:-.06em;margin-top:10px;line-height:1.02;word-break:keep-all">${esc(wordFull())}</div>
      ${S.score ? `<div class="scrow fadeup w1sc"><span>${ko ? '시즌 점수' : 'Season score'}</span><i><b style="--sc:${S.score * 10}%"></b></i><em class="ab">${S.score}<small>/10</small></em></div>` : ''}</div>
    <div class="abs y27pan" style="left:0;right:0;top:232px;bottom:0;background:#0B0B10;clip-path:polygon(0 26px,100% 0,100% 100%,0 100%)">
      <div class="abs" style="inset:0;background:radial-gradient(circle at 25% 30%,${P.c1}55,transparent 55%)"></div>
      <div class="abs y27in" style="left:22px;top:44px;font:700 11px SM,PT;letter-spacing:.16em;opacity:.8;animation-delay:3s">NEXT SEASON</div>
      <div class="abs ab y27" style="left:18px;right:0;top:60px;font-size:clamp(84px,27vw,116px);line-height:.85;color:var(--ct)">2027</div>
      <div class="abs checker y27chk" style="left:-30px;right:-30px;top:162px;height:20px;transform:skewY(-4deg)"></div>
      <div class="abs y27in" style="left:20px;right:20px;top:196px;animation-delay:6.1s">
        <div class="wradio" style="box-shadow:0 14px 30px rgba(0,0,0,.4)"><div class="h"><div><div class="ic">📻</div><div><b>${esc(nm())} → ${ko ? '2027 시즌' : '2027 season'}</b><small>TEAM RADIO · ${ko ? '2027 개막전' : '2027 OPENER'}</small></div></div>${wave(16, P.c1).replace('class="wave"', 'class="wave" style="max-width:60px;color:' + inkOf(P) + '"')}</div><div class="l"></div><div class="m" style="font-size:${fitPx(S.msg, 17)}px">${esc(S.msg)}</div></div>
        <div style="text-align:center;font-size:12.5px;font-weight:700;opacity:.7;margin-top:12px">${ko ? 'Copy that. 2027에 만나요 🏁' : 'Copy that. See you in 2027 🏁'}</div></div></div>
    <div class="msgbig"><div><small>📻 ${esc(nm())} → 2027</small><b style="font-size:${(S.msg || '').length <= 20 ? 48 : (S.msg || '').length <= 50 ? 38 : (S.msg || '').length <= 90 ? 30 : 25}px">${(S.msg || '').split(' ').map((wd, k) => `<span class="mw" style="animation-delay:${(4.15 + k * .09).toFixed(2)}s">${esc(wd)}</span>`).join(' ')}</b></div><i class="mring"></i></div>${emojiRain(wordEmoji())}</div>` });
  // 11 한눈에 보는 나의 2026 (엔딩 직전 전체 요약)
  // 한눈에: 아래 버튼과 겹치면 먼저 여백을 줄이고, 그래도 넘치면 칸 전체를 살짝 작게
  const fitGlance = el => { const g = $('.sumg', el), btn = $('#sn'); if (!g || !btn) return;
    const room = () => btn.getBoundingClientRect().top - 8 - g.getBoundingClientRect().top;
    if (g.offsetHeight > room()) el.classList.add('gtight');
    const sc = room() / g.offsetHeight; if (sc < 1) { g.style.transformOrigin = '50% 0'; g.style.transform = `scale(${Math.max(.72, sc).toFixed(3)})`; } };
  // 반짝임: 칸마다 전체 크기의 같은 빛을 두고 칸 위치만큼 당겨, 큰 판 하나를 한 번에 훑는 것처럼 보이게
  const oneShine = el => { const g = $('.sumg', el); if (!g) return; g.style.setProperty('--gw', g.offsetWidth + 'px'); g.style.setProperty('--gh', g.offsetHeight + 'px'); $$('.st', g).forEach(x => { x.style.setProperty('--gx', -x.offsetLeft + 'px'); x.style.setProperty('--gy', -x.offsetTop + 'px'); }); };
  out.push({ dur: 11000, play(el, isStatic) { fitGlance(el); oneShine(el); if (isStatic) return;
    // 큰 제목 두 줄이 각각 제목 자리로 줄어들며 날아가게, 옮길 거리와 배율을 재 둠
    const big = $$('.glbig span', el), to = $$('.glh span', el), W = el.clientWidth - 44; let fs = parseFloat(getComputedStyle(big[1]).fontSize);
    while (big[1].offsetWidth > W && fs > 24) big[1].style.fontSize = --fs + 'px';
    big.forEach((b, i) => { const a = b.getBoundingClientRect(), z = to[i].getBoundingClientRect(); b.style.setProperty('--fx', (z.left - a.left).toFixed(1) + 'px'); b.style.setProperty('--fy', (z.top - a.top).toFixed(1) + 'px'); b.style.setProperty('--fs', (z.width / a.width).toFixed(4)); });
    // 칸이 하나씩 뜰 때마다 낮고 둥근 음이 물결처럼 조금씩 올라감(나연: 너무 높거나 튀지 않게) → 다 뜨면 팡파레
    const N = [392, 440, 523, 440, 523, 587, 523, 587, 659, 587, 659, 784];
    el._cts = $$('.sumg .fadeup', el).map((x, i) => setTimeout(() => sfx.mallet(N[Math.min(i, N.length - 1)], .055, i ? (i % 2 ? -.4 : .4) : 0), parseFloat(x.style.transitionDelay) * 1000 + 90));
    el._cts.push(setTimeout(() => sfx.pop(), 420), setTimeout(() => sfx.whoosh(.05), 1700), setTimeout(() => oneShine(el), 4500));
    el._t1 = setTimeout(() => { [392, 523, 659, 784].forEach((f, k) => setTimeout(() => beep(f, .22, .07), k * 110)); setTimeout(() => { beep(523, .9, .05); beep(659, .9, .05); beep(784, .9, .05); beep(1046, .9, .05); }, 480); }, 4570); }, html: () => {
    const F = FAN_TYPES[fanType()] || FAN_TYPES.LRAN, ft = fanType() || '';
    const hm = momentData('happy') || {}, sm = momentData('sad') || {};
    const ov2 = S.overtake && S.overtake.id ? OVERTAKES.find(o => o.id === S.overtake.id) : null;
    const rd2 = radioData() || {}, rd2D = DRIVERS[rd2.d] || D;
    const b1 = S.best && S.best.length ? raceName(R(S.best[0])) : '-';
    const wt = wordFull();
    const wts = wt + (S.score ? ` · ${S.score}/10` : '');
    let k = 0; const dl = () => `style="transition-delay:${(2.15 + (k++) * .18).toFixed(2)}s"`;
    const tile = (cls, lab, val, extra = '') => `<div class="st fadeup ${cls}" ${dl()}${extra}><small>${lab}</small><b>${val}</b></div>`;
    return `<div class="slide" style="background:#0B0B10">
    <div class="abs" style="inset:0;background:radial-gradient(circle at 85% 8%,${P.c1}66,transparent 45%),radial-gradient(circle at 0% 100%,${P.c2}44,transparent 50%)"></div>
    <div class="abs glh" style="left:18px;right:18px;top:clamp(56px,calc(50% - 298px),122px)"><div class="clab" style="opacity:.7"><span>${ko ? '한눈에 보는' : 'AT A GLANCE'}</span></div><div style="font-size:22px;font-weight:900;letter-spacing:-.04em;margin-top:2px"><span>${ko ? `${esc(nm())}의 2026 🏁` : `${esc(nm())}'s 2026 🏁`}</span></div></div>
    <div class="abs glbig"><span>${ko ? '한눈에 보는' : 'AT A GLANCE'}</span><span>${ko ? `${esc(nm())}의 2026 🏁` : `${esc(nm())}'s 2026 🏁`}</span></div>
    <div class="gbg"><i style="background:${P.c1}"></i><i style="background:${P.c2 || P.c1}"></i><i style="background:#FFE14D"></i><b></b></div>
    <div class="sumg">
      <div class="st w fadeup" style="background:var(--c1);color:var(--on);display:flex;align-items:center;gap:10px;transition-delay:${(2.15 + (k++) * .18).toFixed(2)}s"><span class="ab" style="font-size:30px;line-height:.85">${D.n}</span><div style="min-width:0"><small>${esc(TM.en.toUpperCase())}</small><b class="tw" style="font-style:italic;font-size:15px;-webkit-line-clamp:1;padding-right:6px">${esc(D.en.toUpperCase())}</b></div></div>
      ${tile('', ko ? '팬 유형' : 'FAN TYPE', `<span style="color:var(--ct)">${ft}</span> ${esc(L(F))}`)}
      ${tile('', ko ? '본 경기 · 새벽' : 'RACES · LATE', ko ? `${S.races}/23경기 · 새벽 ${S.dawn}번 · ${fmtHM(fanType() === 'FULL' ? fullMins() : watchMins())}` : `${S.races}/23 · ${S.dawn} nights · ${fmtHM(fanType() === 'FULL' ? fullMins() : watchMins())}`)}
      ${tile('', ko ? '베스트 레이스' : 'BEST RACE', esc(b1))}
      ${tile('', ko ? '직관' : 'TRACKSIDE', S.live.length ? (ko ? `${S.live.length}경기 · ${esc(raceName(R(S.live[0])))}` : `${S.live.length} · ${esc(raceName(R(S.live[0])))}`) : (ko ? '소파에서 🛋' : 'Sofa 🛋'))}
      ${tile('', ko ? '😆 기쁜 순간' : '😆 HAPPY', esc(hm.what || ''))}
      ${tile('', ko ? '💔 슬픈 순간' : '💔 SAD', esc(sm.what || ''))}
      ${tile('w', ko ? '🏎 오버테이크' : '🏎 OVERTAKE', ov2 ? `${esc(DRIVERS[ov2.d].last)} · ${esc(ko ? ov2.tko : ov2.ten)}` : esc((S.overtake && S.overtake.text) || ''))}
      ${tile('w rad', `📻 ${esc(rd2D.last)} RADIO`, `"${esc(rd2.q || '')}"${ko && rd2.ko ? `<em class="rko">${esc(rd2.ko)}</em>` : ''}`)}
      <div class="st fadeup" ${dl()}><small>TOP 5</small><div style="display:flex;gap:3px;margin-top:5px">${(S.top5 || []).map(c => { const d2 = DRIVERS[c], t2 = TEAMS[d2.team]; return `<span class="ab" style="flex:1;text-align:center;border-radius:5px;background:${t2.c1};color:${t2.on};font-size:12px;padding:4px 0">${d2.n}</span>`; }).join('')}</div></div>
      ${tile('', ko ? '한 단어 · 점수' : 'WORD · SCORE', esc(wts))}
      ${tile('w', '📻 → 2027', esc(S.msg || ''), '')}
    </div></div>`; } });
  // 14 아웃트로
  out.push({ dur: 0, outro: true, play(el, isStatic) {
      if (isStatic) return;
      setTimeout(() => { sfx.chime && sfx.chime(); }, 1300);
    }, html: () => `<div class="slide outro" style="background:#fff;color:#111">
    <div class="abs checker oflag" style="left:-20px;right:-20px;top:-10px;height:46%;background-size:40px 40px"></div>
    <div class="ofin"></div>
    <div class="ocar">${f1car(P.c1, P.c2 || '#111')}</div>
    <div class="oflash"></div>
    ${(() => { let s2 = ''; const cols = [P.c1, P.c2, '#111', '#FFE14D', '#ff7aa8']; for (let i = 0; i < 70; i++) { const side = i % 2, ang = (side ? 200 + rnd() * 50 : -20 - rnd() * 50) * Math.PI / 180, d = 170 + rnd() * 240; s2 += `<i style="${side ? 'right' : 'left'}:-6px;background:${cols[i % cols.length]};--dx:${Math.round(Math.cos(ang) * d)}px;--dy:${Math.round(Math.sin(ang) * d)}px;--r:${Math.round(rnd() * 720 - 360)}deg;animation-delay:${(1.3 + rnd() * .35).toFixed(2)}s"></i>`; } return `<div class="oburst">${s2}</div>`; })()}
    <div class="abs" style="left:22px;top:50%"><div class="ab otitle" style="font-size:clamp(44px,14vw,58px)">${'SEASON'.split('').map((c, i) => `<span style="animation-delay:${(1.25 + i * .05).toFixed(2)}s">${c}</span>`).join('')}<br>${'COMPLETE'.split('').map((c, i) => `<span style="animation-delay:${(1.5 + i * .05).toFixed(2)}s">${c}</span>`).join('')}</div><div class="osub" style="font-size:15px;font-weight:800;margin-top:14px;line-height:1.5">${ko ? `${esc(nm())}의 2026 시즌,<br>체커기를 받았어요 🏁` : `${esc(nm())}'s 2026 season<br>takes the chequered flag 🏁`}</div></div>
    <div class="abs osum hint">${ko ? '이제 리캡을 <b>카드 한 장으로 최종 정리</b>해 드릴게요' : 'Last up: <b>your whole recap on one card</b>'}</div>
    <button class="cta abs fadeup d2" id="toSum" style="left:22px;right:22px;bottom:var(--ob);height:52px;background:#111;color:#fff;z-index:40">${ko ? '최종 정리 카드 보기 →' : 'See my final card →'}</button></div>` });
  return out;
}
window.buildSlides = buildSlides;

/* 움직임에 소리 맞추기: node의 애니메이션 시각(ms)이 times를 지날 때 fn 실행. 일시정지·장면 넘김을 그대로 따라감 (loop: 반복 길이) */
function onAnim(node, times, fn, loop) {
  let last = -1, a = null;
  const iv = setInterval(() => {
    if (!node.isConnected) return clearInterval(iv);
    a = a || node.getAnimations()[0]; if (!a || a.currentTime == null) return;
    const t = loop ? a.currentTime % loop : a.currentTime; if (t < last) last = -1;
    times.forEach((x, k) => { if (x > last && x <= t && t - x < 250) fn(k); });
    last = t; if (!loop && t > times[times.length - 1]) clearInterval(iv);
  }, 30);
}

/* 마음속 1번 캐릭터 움직임. 부위별 그림을 다 읽은 뒤에만 멈춘 그림과 바꿔 끼우고, 실패하면 멈춘 그림 그대로 둠 */
const rigHTML = R => {
  const box = b => `left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%`;
  const part = p => `<i class="${p.c}" style="transform-origin:${p.o[0]}% ${p.o[1]}%">${p.k ? p.k.map(part).join('') : `<img src="${p.s}" alt="" style="${box(p.b)}">${p.f ? `<svg viewBox="0 0 20 20" preserveAspectRatio="none" style="${box(p.b)}"><path d="M1.5 9.5Q10 17 18.5 9.5" fill="none" stroke="${p.f}" stroke-width="3" stroke-linecap="round"/></svg>` : ''}`}</i>`;
  return `<div class="rig ${R.act}${R.turn ? ' turn' : ''}"><i class="all" style="transform-origin:50% 100%">${R.parts.map(part).join('')}</i></div>`;
};
async function playRig(el, code) {
  const still = $('.drvch2 img', el), t0 = performance.now(); if (!still) return;
  try {
    const r = await fetch(`assets/motion/${code}.json?v=3`); if (!r.ok) return;
    const rig = h(rigHTML(await r.json()));
    await Promise.all($$('img', rig).map(im => im.decode()));
    const snd = sfx.prop(code), gone = performance.now() - t0;
    if (code === 'RUS' && gone < 850) { // 나오자마자 팔을 올리기 시작: 등장(0.9초)부터 움직이는 그림을 씀
      if (!still.isConnected) return;
      const ad = 1150 - gone; rig.classList.add('rise'); rig.style.setProperty('--rd', (900 - gone) + 'ms'); rig.style.setProperty('--ad', ad + 'ms');
      still.replaceWith(rig); onAnim($('.armf', rig), snd.times.map(t => t + ad), snd.play); setTimeout(() => petStory(el, rig), 1900); return;
    }
    // 멈춘 그림이 다 올라온 뒤(1.75초)에 바꿔야 이어져 보임
    setTimeout(() => { if (!still.isConnected) return; still.replaceWith(rig); const hd = $('.head', rig); if (snd && hd) onAnim(hd, snd.times, snd.play, snd.once ? 0 : 9400); petStory(el, rig); }, Math.max(0, 1800 - (performance.now() - t0)));
  } catch (e) { /* 멈춘 그림 유지 */ }
}

/* 대표 카드 캐릭터: 요약 화면에서만 움직임(저장 이미지는 멈춘 그림). 못 읽으면 멈춘 그림 그대로 */
async function playHero(v) {
  const box = $('.heroch', v); if (!box) return;
  try {
    const r = await fetch(`assets/motion/${S.driver}.json?v=3`); if (!r.ok) return;
    const rig = h(rigHTML(await r.json())); await Promise.all($$('img', rig).map(im => im.decode()));
    if (!box.isConnected) return;
    rig.style.setProperty('--ad', '-5s'); // RUS는 팔을 다 올린 자세(멈춘 그림과 같음)에서 시작
    box.replaceChildren(rig); const cb = box.closest('.cardbox'); wirePet(cb, rig, { hint: true, tx: getComputedStyle(box.parentNode).color });
  } catch (e) { /* 멈춘 그림 유지 */ }
}
window.playHero = playHero;

/* "마음속 1번" 장면: 말풍선 없이 캐릭터 어디를 만져도 쓰다듬기. 만지는 동안 자동 넘김만 멈춤(노래는 계속) */
function petStory(el, rig) {
  const v = el.closest('#story'), clip = rig.closest('.drvch2'); if (!v || !clip || !el.isConnected) return;
  const pp = $('#pp', v); let hold = false, back = 0;
  const z = wirePet(v, rig, { clip, onStart() { clearTimeout(back); if (!hold && pp.textContent !== '▶') { hold = true; storyAutoPause(); } },
    onEnd() { if (hold) back = setTimeout(() => { hold = false; if (z.isConnected && pp.textContent === '▶') pp.click(); }, 700); } });
  ['touchstart', 'touchend', 'click'].forEach(k => z.addEventListener(k, e => e.stopPropagation(), { passive: true })); // 쓰다듬다가 다음 장면으로 넘어가지 않게
}

/* 쓰다듬기: 만지면 하던 동작을 멈추고 눈을 감은 채 손가락을 따라 머리를 기울임. host 위에 투명한 만지는 칸을 올림(clip이 있으면 캐릭터 전체, 없으면 머리만) */
function wirePet(host, rig, { hint, tx, clip, onStart, onEnd } = {}) {
  const ko = S.lang === 'ko', V = host.getBoundingClientRect(), pc = (x, d) => (x / d * 100).toFixed(2) + '%';
  const un = xs => xs.map(x => x.getBoundingClientRect()).reduce((a, b) => ({ l: Math.min(a.l, b.left), t: Math.min(a.t, b.top), r: Math.max(a.r, b.right), b: Math.max(a.b, b.bottom) }), { l: 1e9, t: 1e9, r: -1e9, b: -1e9 });
  const hd = un($$('.head img', rig)), A = clip ? un($$('img', rig)) : { ...hd };
  if (clip) { A.l = Math.max(A.l, V.left); A.r = Math.min(A.r, V.right); A.b = Math.min(A.b, clip.getBoundingClientRect().bottom); }
  const w = A.r - A.l, hx = ((hd.l + hd.r) / 2 - A.l) / w, hh = (hd.r - hd.l) / 2 / w, hy = hd.t - A.t; // 칸 안에서 머리 가운데·반폭(비율), 머리 위쪽(px)
  // 화면 크기가 바뀌어도 맞게 %로 둠. 말풍선은 한 단어 글씨(카드 위 112/640)를 가리지 않게 내림
  const up = Math.min(6, hd.t - V.top - V.height * 112 / 640 - 30);
  const z = h(`<div class="petz${clip ? ' pst' : ''}" style="left:${pc(A.l - V.left, V.width)};top:${pc(A.t - V.top, V.height)};width:${pc(w, V.width)};height:${pc(A.b - A.t, V.height)}">${hint ? `<div class="pethint" style="left:50%;bottom:calc(100% + ${up.toFixed(1)}px)"><span>${ko ? '만져보세요 👋' : 'Pet me 👋'}</span></div>` : ''}</div>`);
  if (tx) z.style.setProperty('--tx', tx); // 말풍선 글씨는 카드 글씨와 같은 색
  host.appendChild(z);
  let on = false, down = false, until = 0, t0 = 0, moved = 0, tgt = 0, pr = 0, dir = 0, cnt = 0, cx = 0, hw = 1;
  const stroke = () => { cnt++; sfx.rub(); if (cnt % 2) navigator.vibrate && navigator.vibrate(7);
    const word = cnt % 3 === 2, p = h(`<b class="petfx${word ? ' w' : ''}" style="left:${((hx + (Math.random() - .5) * 1.5 * hh) * 100).toFixed(1)}%;top:${(hy + 6 + Math.random() * 14).toFixed(0)}px;--dx:${((Math.random() - .5) * 36).toFixed(0)}px">${word ? (ko ? '복복' : 'pat pat') : '♥'}</b>`);
    p.onanimationend = () => p.remove(); z.appendChild(p); };
  const frame = t => {
    if (!z.isConnected) return; const act = down || t < until;
    if (act && t - moved > 160) tgt = Math.sin((t - t0) / 105) * .85; // 가만히 대고 있거나 톡 누르기만 해도 복복
    if (!act) { on = false; rig.classList.remove('pet'); rig.style.removeProperty('--pr'); pr = 0; onEnd && onEnd(); return; }
    const o = pr; pr += (tgt - pr) * .28; const d = pr - o; rig.style.setProperty('--pr', pr.toFixed(3));
    if (Math.abs(d) > .012 && Math.sign(d) !== dir) { dir = Math.sign(d); stroke(); }
    requestAnimationFrame(frame); };
  const aim = e => { tgt = Math.max(-1, Math.min(1, (e.clientX - cx) / hw)); moved = performance.now(); };
  z.addEventListener('pointerdown', e => { e.preventDefault(); try { z.setPointerCapture(e.pointerId); } catch (x) { /* 없어도 됨 */ } down = true; z.classList.add('used'); onStart && onStart();
    const r = z.getBoundingClientRect(); cx = r.left + r.width * hx; hw = r.width * hh;
    t0 = performance.now(); aim(e); if (on) return; on = true; dir = 0; rig.classList.add('pet'); requestAnimationFrame(frame); });
  z.addEventListener('pointermove', e => { if (down) aim(e); });
  ['pointerup', 'pointercancel'].forEach(k => z.addEventListener(k, () => { down = false; until = Math.max(performance.now() + 450, t0 + 1100); }));
  return z;
}

/* TOP5 카드: 지금 펼쳐진 카드 한 장만 움직임(assets/motion-r, 거울로 저장돼 있어 화면에서 다시 뒤집음). 그림은 미리 읽어 두고, 못 읽으면 멈춘 그림 그대로 */
const cardRigs = {};
const loadCardRig = code => cardRigs[code] = cardRigs[code] || fetch(`assets/motion-r/${code}.json?v=2`).then(r => r.ok ? r.json() : null).catch(() => null);
async function playCardRig(card, code, wait) {
  const box = $('.tkart', card), t0 = performance.now(); if (!box) return;
  const R = await loadCardRig(code); /* 카드에서는 소리 없음(나연) */ if (!R) { cardRigs[code] = null; return; }
  const rig = h(rigHTML(R));
  try { await Promise.all($$('img', rig).map(im => im.decode())); } catch (e) { return; }
  setTimeout(() => { if (!box.isConnected || !card.classList.contains('cur') || $('.rig', box)) return; // 카드가 다 뒤집힌 뒤에 바꿔 끼움
    box.style.setProperty('background', R.bg, 'important'); box.classList.add('live'); box.appendChild(rig);
  }, Math.max(0, wait - (performance.now() - t0)));
}

/* 스크래치 */
function setupScratch(el, box, onDone, isStatic) {
  const cv = $('canvas', box);
  if (isStatic) { cv.remove(); box.classList.add('in'); return; }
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
    if (!last) return; e.stopPropagation(); sfx.scrape(); const p = pt(e); g.beginPath(); g.moveTo(...last); g.lineTo(...p); g.stroke(); last = p;
    if (++cnt % 12 === 0 && !finished) { const d = g.getImageData(0, 0, cv.width, cv.height).data; let clear = 0; for (let i = 3; i < d.length; i += 64) if (d[i] === 0) clear++; if (clear / (d.length / 64) > .5) { finished = true; cv.style.transition = 'opacity .5s'; cv.style.opacity = 0; cv.style.pointerEvents = 'none'; beep(880, .2, .1); [1046, 1318, 1568].forEach((f, k) => setTimeout(() => beep(f, .14, .06), 90 + k * 70)); box.classList.add('revealed'); onDone(); } }
  };
  cv.onpointerup = cv.onpointercancel = e => { e.stopPropagation(); last = null; };
  cv.onclick = e => e.stopPropagation();
}
async function fillPhotos(el) {
  // 원본 사진에서 칸 비율에 맞춰 가운데를 잘라 넣음 (리캡·저장 카드 모두 원본 기준)
  for (const ph of $$('[data-photo]', el)) {
    const u = await fileURL(ph.dataset.photo); if (!u) continue;
    let src = u;
    try {
      const im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
      const bw = ph.offsetWidth || 300, bh = ph.offsetHeight || 200, ar = bw / bh, iw = im.naturalWidth, ih = im.naturalHeight;
      let sw = iw, sh = iw / ar; if (sh > ih) { sh = ih; sw = ih * ar; }
      const sx = (iw - sw) / 2, sy = (ih - sh) / 2, k = Math.min(1, 1400 / sw);
      const cv = document.createElement('canvas'); cv.width = Math.round(sw * k); cv.height = Math.round(sh * k);
      cv.getContext('2d').drawImage(im, sx, sy, sw, sh, 0, 0, cv.width, cv.height); src = cv.toDataURL('image/jpeg', .9);
    } catch (e) { }
    ph.classList.add('hasph'); ph.innerHTML = `<img src="${src}" alt="">`;
  }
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
  musicPlay(true); // 불러온 노래는 리캡 시작과 동시에 처음부터
  function clear() { clearTimeout(timer); cancelAnimationFrame(raf); const old = stage.firstElementChild; if (old) { clearInterval(old._iv); clearTimeout(old._auto); clearTimeout(old._t1); clearTimeout(old._t2); clearTimeout(old._low); (old._cts || []).forEach(clearTimeout); } }
  function show(i) {
    if (!v.isConnected) return; // 닫힌 리캡에 남은 타이머가 노래를 다시 틀지 않게
    clear(); idx = Math.max(0, Math.min(slides.length - 1, i));
    segs.forEach((s, k) => { s.classList.toggle('d', k < idx); $('b', s).style.width = k < idx ? '100%' : '0'; });
    $$('.petz', v).forEach(x => x.remove());
    const sd = slides[idx]; stage.innerHTML = ''; const el = h(sd.html()); stage.appendChild(el);
    v.classList.toggle('notap', !!(sd.scratch || sd.pack || sd.sel));
    v.classList.toggle('lastsl', idx === slides.length - 1);
    if (idx > 0) sfx.whoosh(); if (el.querySelector('.popin')) setTimeout(() => sfx.pop(), 250);
    fillPhotos(el);
    $('#sp', v).disabled = idx === 0;
    // 장면 안에서 다른 때로 건너뜀(직관 핀 넘기기): 위 막대와 자동 넘김도 같이 맞춤
    el._seek = ms => { if (stage.firstElementChild !== el) return; elapsed = ms; start = performance.now(); clearTimeout(timer); if (!paused) timer = setTimeout(() => show(idx + 1), Math.max(300, dur - ms)); tickBar(); };
    el._done = ms => { if (S.step === 'story' && stage.firstElementChild === el) run(ms); };
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('play')));
    if (sd.play) sd.play(el, false);
    if (sd.scratch) {
      const cardsS = $$('.scratch', el); let n = 0;
      cardsS.forEach((c, k) => setupScratch(el, c, () => { n++; if (k === 0 && cardsS[1]) cardsS[1].classList.add('in'); if (n >= cardsS.length) { const ht = $('.hint', el); if (ht) ht.classList.add('off');
        // 둘 다 긁으면: 카드를 볼 틈을 준 뒤 '다음' 버튼이 떠오르고, 안 눌러도 위 막대가 다 차면 넘어감
        el._done(8000); el._cts.push(setTimeout(() => { el.appendChild(nextPill(S.lang === 'ko' ? '다음 이야기 보기 ›' : 'See what\'s next ›', () => show(idx + 1))); sfx.pop(); }, 1300)); } }, false));
      el._cts = [setTimeout(() => sfx.pop(), 850)];
    }
    const ts = $('#toSum', el); if (ts) ts.onclick = e => { e.stopPropagation(); finish(); };
    if (paused) { paused = false; $('#pp', v).textContent = '❚❚'; }
    if (sd.outro) musicStop(); else musicPlay(); // 마지막 페이지에서는 멈추고, 앞으로 되돌아가면 이어서
    v.classList.remove('spaused');
    elapsed = 0; if (sd.dur) run(sd.dur); else { dur = 0; }
  }
  function run(ms) { dur = ms; elapsed = 0; start = performance.now(); tickBar(); clearTimeout(timer); if (!paused) timer = setTimeout(() => show(idx + 1 < slides.length ? idx + 1 : idx), ms); }
  function tickBar() { cancelAnimationFrame(raf); const b = $('b', segs[idx]); const f = () => { if (!dur) return; const e = paused ? elapsed : elapsed + (performance.now() - start); b.style.width = Math.min(100, e / dur * 100) + '%'; if (e < dur) raf = requestAnimationFrame(f); }; f(); }
  // auto: 이야기 박스나 팬 유형을 보느라 잠깐 멈춘 것 → 노래는 끊지 않음. freeze: 뒤 장면의 움직임도 멈춤
  function pause(p, auto, freeze) {
    v.classList.toggle('spaused', p && (!auto || !!freeze));
    if (p === paused) return; paused = p; $('#pp', v).textContent = p ? '▶' : '❚❚';
    if (p) { clearTimeout(timer); elapsed += performance.now() - start; hasMusic && !auto && player.pause(); }
    else { start = performance.now(); if (dur) timer = setTimeout(() => show(idx + 1), Math.max(300, dur - elapsed)); if (!slides[idx].outro) musicPlay(); }
  }
  // 화면을 나간 동안 위 막대의 시간도 멈춤 (넘김 타이머는 app.js awayTimers가 맡음)
  window.storyAway = out => { if (paused || !v.isConnected) return; if (out) { elapsed += performance.now() - start; cancelAnimationFrame(raf); } else { start = performance.now(); tickBar(); } };
  window.storyAutoPause = freeze => { if (!paused) pause(true, true, freeze); };
  function finish() { clear(); go('summary'); }
  const back = () => { const e = stage.firstElementChild; if (!(e && e._prev && e._prev())) show(idx - 1); };
  $('.tapzone.l', v).onclick = back;
  // 장면 안에 아직 남은 단계(2027)가 있으면 그것부터 보여줌
  const step = () => { const e = stage.firstElementChild; return !!(e && e._next && e._next()); };
  $('.tapzone.r', v).onclick = () => step() || (idx < slides.length - 1 ? show(idx + 1) : null);
  $('#sp', v).onclick = back;
  $('#sn', v).onclick = () => step() || (idx < slides.length - 1 ? show(idx + 1) : finish());
  $('#pp', v).onclick = () => pause(!paused);
  $('#x', v).onclick = finish;
  const mu = $('#mu', v); const paintMu = () => { mu.textContent = S.mute ? '🔇' : '🔊'; }; paintMu(); mu.onclick = () => { S.mute = !S.mute; player.muted = S.mute; save(); paintMu(); };
  let sx = 0, sy = 0; v.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  v.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && !e.target.closest('canvas')) { dx < 0 ? (step() || (idx < slides.length - 1 && show(idx + 1))) : back(); } });
  const onKey = e => { if (S.step !== 'story') return removeEventListener('keydown', onKey); if (e.key === 'ArrowRight') $('#sn', v).click(); if (e.key === 'ArrowLeft') back(); if (e.key === ' ') pause(!paused); };
  addEventListener('keydown', onKey);
  show(0);
};
