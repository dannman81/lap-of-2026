/* Lap of 2026 — 직관 장면: 큰 지구본이 그 나라로 돌아가 핀이 꽂히고, 나라 이름과 그날의 결과가 크게 뜸. 여러 경기면 비행 선으로 이어짐 */
'use strict';
(() => {
  const lum = hex => { const n = parseInt(hex.slice(1), 16), f = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(n >> 16) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); };
  const place = r => r.venue.replace(/ \(.*/, '');
  const lastKo = c => DRIVERS[c].ko.split(' ').slice(-1)[0];
  const result = rn => { const x = S.driver && R(rn).res[S.driver]; return x ? (x[0] === 'NC' ? 'DNF' : 'P' + x[0]) : ''; };
  const points = rn => { const t = raceLine(rn).find(x => x.team); return t ? t.pts : null; };

  window.liveSlide = () => {
    const ko = S.lang === 'ko', list = S.live.slice().sort((a, b) => a - b), n = list.length, P = pal();
    const ac = lum(P.c1) < .16 ? P.c2 : P.c1; // 어두운 팀 컬러(레드불·윌리엄스)는 글자에 두 번째 컬러 사용
    const first = 5200, each = n <= 3 ? 4700 : n <= 8 ? 3700 : 2700, endLen = n > 1 ? 4200 : 0;
    const start = i => i ? first + (i - 1) * each : 0, finale = start(n - 1) + (n > 1 ? each : first);
    const tile = (v, l) => `<div class="lgt"><b class="ab">${v}</b><span>${esc(l)}</span></div>`;
    const block = (rn, i) => {
      const r = R(rn), ps = result(rn), pt = points(rn), desc = raceDesc(rn); let k = 0;
      return `<div class="lgb" data-i="${i}"><div class="lgn ab">${r.en.toUpperCase().split(/[ -]/).map(w => `<div>${[...w].map(c => `<i style="--k:${k++}">${esc(c)}</i>`).join('')}</div>`).join('')}</div>
        <div class="lgs">${esc(raceName(r))} · ${esc(place(r))} · 2026.${r.date}</div>
        <div class="lgts">${ps ? tile(ps, ko ? lastKo(S.driver) : DRIVERS[S.driver].last) : ''}${pt != null ? tile('+' + pt, ko ? `${L(TEAMS[S.team])} 포인트` : 'Team points') : ''}${n > 1 ? tile(`${i + 1}/${n}`, ko ? '나의 직관' : 'My races') : tile('R' + rn, ko ? '라운드' : 'Round')}</div>
        ${desc ? `<p class="lgd">${esc(desc)}</p>` : ''}</div>`;
    };
    const rowH = Math.min(46, 260 / n);
    const all = n > 1 ? `<div class="lgb lgall" style="--rh:${rowH.toFixed(1)}px">${list.map((rn, i) => `<div class="lgr" style="--k:${i}"><b class="ab">${esc(R(rn).en.toUpperCase().replace('BARCELONA-CATALUNYA', 'BARCELONA'))}</b><span class="ab">${result(rn) || '+' + points(rn)}</span></div>`).join('')}</div>` : '';
    return {
      dur: finale + endLen, live: true,
      html: () => `<div class="slide lgsl" style="background:var(--c3);--ac:${ac}"><div class="abs lgglow"></div>
        <div class="abs lgg"></div>
        <div class="abs lgpin"><u></u><u></u><s></s><svg viewBox="0 0 40 52" width="58" height="75"><path d="M20 51C8 34 2 28 2 19a18 18 0 0 1 36 0c0 9-6 15-18 32Z" fill="var(--c2)"/><path d="M20 8.500l3.100 6.700 7.200.900-5.300 5 1.400 7.200L20 24.700l-6.400 3.600 1.400-7.200-5.300-5 7.200-.900Z" fill="${lum(P.c2) > .19 ? '#121214' : '#fff'}"/></svg></div>
        <div class="abs lgtop"><div class="lgh fadeup">${ko ? '그리고 직접 가서 본 경기' : 'And you were there'}</div><div class="lgbs">${list.map(block).join('')}${all}</div></div></div>`,
      play(el, isStatic) {
        const vw = el.clientWidth || 360, vh = el.clientHeight || 640, xb = document.documentElement.classList.contains('xiab') ? 48 : 0;
        const box = $('.lgg', el), pin = $('.lgpin', el), glow = $('.lgglow', el), head = $('.lgh', el), blocks = $$('.lgb', el);
        const fit = () => blocks.forEach(b => { const t = $('.lgn', b); if (!t) return; const two = t.children.length > 1, max = Math.min(vw - 38, 420); let fs = two ? 46 : 74; t.style.fontSize = fs + 'px'; while (fs > 22 && [...t.children].some(c => c.scrollWidth > max)) t.style.fontSize = --fs + 'px'; });
        fit();
        // 글 아래 남는 자리에 핀이 오도록 지구본 가운데를 맞춤
        const place2 = () => {
          const low = Math.max(...blocks.map(b => b.offsetTop + b.offsetHeight)) + $('.lgbs', el).offsetTop + $('.lgtop', el).offsetTop;
          const cy = Math.min(vh - 92 - xb, Math.max(vh * .79, low + 118)), d = Math.min(vw * 1.5, 660);
          Object.assign(box.style, { width: d + 'px', height: d + 'px', left: (vw - d) / 2 + 'px', top: cy - d / 2 + 'px' });
          const m0 = low - (cy - d / 2), mk = `linear-gradient(transparent ${m0 - 34}px,#000 ${m0 + 44}px)`; box.style.webkitMaskImage = mk; box.style.maskImage = mk; // 글 뒤로는 지구본이 흐려짐
          pin.style.left = vw / 2 + 'px'; pin.style.top = cy + 'px'; glow.style.background = `radial-gradient(circle at 50% ${cy}px,color-mix(in srgb,var(--c1) 36%,transparent),transparent ${d * .62}px)`;
        };
        place2();
        // 지구본 위에 그리는 것: 다녀온 곳의 작은 핀과 그 사이 비행 선
        let cur = -1, arc = 0;
        const over = (g, pr, W) => {
          const u = W / box.offsetWidth, col = P.c2, path = d3.geoPath(pr, g), pt = rn => [R(rn).lon, R(rn).lat];
          g.save(); g.lineWidth = 3.5 * u; g.lineCap = 'round'; g.strokeStyle = '#fff'; g.setLineDash([1 * u, 8 * u]);
          for (let i = 1; i <= Math.min(cur, n - 1); i++) { const a = pt(list[i - 1]), b = pt(list[i]), k = i === cur ? arc : 1; if (k <= 0) continue; const ip = d3.geoInterpolate(a, b), m = 24;
            g.beginPath(); path({ type: 'LineString', coordinates: Array.from({ length: m + 1 }, (_, j) => ip(j / m * k)) }); g.stroke(); }
          g.setLineDash([]);
          for (let i = 0; i < n; i++) { if (i >= cur && !(i === cur && isStatic)) break; const p = pt(list[i]); if (d3.geoDistance(p, pr.invert([W / 2, W / 2])) > 1.5) continue; const q = pr(p); g.beginPath(); g.arc(q[0], q[1], 8 * u, 0, 7); g.fillStyle = col; g.fill(); g.lineWidth = 3 * u; g.strokeStyle = '#fff'; g.stroke(); }
          g.restore();
        };
        const gl = window.d3 ? globe(box, { selected: () => [], onTap: () => {}, label: () => '', still: true, over }) : null;
        document.fonts.load('60px AB').then(() => { if (el.isConnected) { fit(); if (!isStatic || n === 1) place2(); } }, () => {});
        const endHead = () => { head.textContent = ko ? `올해 ${nm()}이(가) 직접 간 ${n}경기`.replace(`${nm()}이(가)`, josa(nm(), '이', '가')) : `${n} races ${nm()} went to`; };

        if (isStatic) {
          cur = n - 1; arc = 1; if (gl) gl.show(list[n - 1]); $$('.gptip', box).forEach(x => x.remove());
          el.classList.add('lgstill'); blocks[blocks.length - 1].classList.add('on'); pin.classList.add('in'); if (n > 1) endHead(); return;
        }
        // 일시정지하면 같이 멈추는 자체 시계로 순서대로 실행
        const evs = [], at = (ms, f) => evs.push([ms, f]), root = el.closest('#story');
        list.forEach((rn, i) => { const t0 = start(i) + (i ? 0 : 150), spin = i ? 1700 : 1900;
          at(t0, () => { cur = i; arc = 0; blocks.forEach(b => b.classList.remove('on')); if (i) blocks[i - 1].classList.add('off'); pin.classList.remove('in'); if (gl) gl.spinTo(rn, spin, i > 0, true); sfx.whoosh(.07);
            if (i) { const s0 = performance.now(), st = () => { if (!el.isConnected || cur !== i) return; arc = Math.min(1, (performance.now() - s0) / (spin * .8)); if (arc < 1) requestAnimationFrame(st); }; st(); } });
          at(t0 + spin - 330, () => { pin.classList.add('in'); });
          at(t0 + spin - 130, () => { beep(150, .2, .26); beep(1320, .22, .06); navigator.vibrate && navigator.vibrate(18); });
          at(t0 + spin + 20, () => { blocks[i].classList.add('on'); [523, 659, 784].forEach((f, k) => el._cts.push(setTimeout(() => beep(f, .16, .06), k * 80))); });
          at(t0 + spin + 520, () => sfx.pop()); });
        if (n > 1) at(finale, () => { blocks[n - 1].classList.remove('on'); blocks[n - 1].classList.add('off'); blocks[n].classList.add('on'); endHead(); sfx.whoosh(.06); list.slice(0, 8).forEach((_, k) => el._cts.push(setTimeout(() => beep(523 * Math.pow(1.122, k * 2), .18, .06), 150 + k * 110))); });
        evs.sort((a, b) => a[0] - b[0]); el._cts = [];
        let clock = 0, last = 0; const tick = t => { if (!el.isConnected) return; if (last && !(root && root.classList.contains('spaused'))) clock += Math.min(100, t - last); last = t; while (evs.length && evs[0][0] <= clock) evs.shift()[1](); if (evs.length) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      }
    };
  };
})();
