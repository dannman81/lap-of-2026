/* Lap of 2026 — 직관 장면: 큰 지구본이 그 나라로 돌아가 핀이 꽂히고, 나라 이름과 그날의 결과가 크게 뜸. 여러 경기면 비행 선으로 이어짐 */
'use strict';
(() => {
  const lum = hex => { const n = parseInt(hex.slice(1), 16), f = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(n >> 16) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); };
  const place = r => r.venue.replace(/ \(.*/, '');
  const lastKo = c => DRIVERS[c].ko.split(' ').slice(-1)[0];
  const result = rn => { const x = S.driver && R(rn).res[S.driver]; return x ? (x[0] === 'NC' ? 'DNF' : 'P' + x[0]) : ''; };
  const points = rn => { const t = raceLine(rn).find(x => x.team); return t ? t.pts : null; };

  // 마무리 한마디: 직관 간 경기 수에 따라 [이모지, 한국어, 영어]
  const fanTitle = n => n >= 23 ? ['👑', '전 경기 직관 레전드였어요', 'a full-season legend'] : n >= 13 ? ['🌍', '월드 투어 직관러였어요', 'on a full world tour'] : n >= 7 ? ['✈️', '서킷 단골손님이었어요', 'a trackside regular'] : n >= 4 ? ['🏆', '직관 마스터였어요', 'a trackside master'] : n >= 2 ? ['🔥', '직관 러버였어요', 'a true race-goer'] : ['🎫', '직관의 맛을 아는 팬이었어요', 'there for the real thing'];

  window.liveSlide = () => {
    const ko = S.lang === 'ko', list = S.live.slice().sort((a, b) => a - b), n = list.length, P = pal();
    const ac = lum(P.c1) < .16 ? P.c2 : P.c1; // 어두운 팀 컬러(레드불·윌리엄스)는 글자에 두 번째 컬러 사용
    const LEAD = 800, first = 5200 + LEAD, each = n <= 3 ? 4700 : n <= 8 ? 3700 : 2700, hop = n > 1 ? Math.max(190, Math.min(720, 2900 / (n - 1))) : 0; // 마무리에서 한 구간을 달리는 시간
    const T0 = 950, T1 = T0 + (n - 1) * hop, T2 = T1 + 1050, endLen = n > 1 ? T2 + 4600 : 2400;
    const start = i => i ? first + (i - 1) * each : 0, finale = start(n - 1) + (n > 1 ? each : first);
    const tile = (v, l) => `<div class="lgt"><b class="ab">${v}</b><span>${esc(l)}</span></div>`;
    const block = (rn, i) => {
      const r = R(rn), ps = result(rn), pt = points(rn), desc = raceDesc(rn); let k = 0;
      return `<div class="lgb" data-i="${i}"><div class="lgn ab">${r.en.toUpperCase().split(/[ -]/).map(w => `<div>${[...w].map(c => `<i style="--k:${k++}">${esc(c)}</i>`).join('')}</div>`).join('')}</div>
        <div class="lgs">${esc(raceName(r))} · ${esc(place(r))} · 2026.${r.date}</div>
        <div class="lgts">${ps ? tile(ps, ko ? lastKo(S.driver) : DRIVERS[S.driver].last) : ''}${pt != null ? tile('+' + pt, ko ? `${L(TEAMS[S.team])} 포인트` : 'Team points') : ''}${n > 1 ? tile(`${i + 1}/${n}`, ko ? '나의 직관' : 'My races') : tile('R' + rn, ko ? '라운드' : 'Round')}</div>
        ${desc ? `<p class="lgd">${esc(desc)}</p>` : ''}</div>`;
    };
    const two = n > 6, rowH = Math.min(two ? 30 : 44, 190 / (two ? Math.ceil(n / 2) : n));
    const pts = list.map(rn => [R(rn).lon, R(rn).lat]);
    const km = window.d3 ? Math.round(pts.reduce((s, p, i) => i ? s + d3.geoDistance(pts[i - 1], p) * 6371 : 0, 0)) : 0;
    const all = n > 1 ? `<div class="lgb lgall${two ? ' two' : ''}" style="--rh:${rowH.toFixed(1)}px;--rows:${Math.ceil(n / 2)}">${list.map((rn, i) => `<div class="lgr"><b class="ab">${esc(R(rn).en.toUpperCase().replace('BARCELONA-CATALUNYA', 'BARCELONA'))}</b><span class="ab">${result(rn) || '+' + points(rn)}</span></div>`).join('')}</div>` : '';
    const [te, tk, tn] = fanTitle(n), title = `<div class="abs lgme${n > 1 ? '' : ' one'}"><small>${ko ? `올 한 해 ${S.name ? `${esc(S.name)}님은` : '나는'}` : `In 2026, ${S.name ? esc(S.name) + ' was' : 'you were'}`}</small><b>${ko ? tk : tn}! ${te}</b></div>`;
    return {
      dur: finale + endLen, live: true,
      html: () => `<div class="slide lgsl" style="background:var(--c3);--ac:${ac}"><div class="abs lgglow"></div>
        <div class="abs lgg"></div>
        <div class="abs lgpin"><u></u><u></u><s></s><svg viewBox="0 0 40 52" width="58" height="75"><path d="M20 51C8 34 2 28 2 19a18 18 0 0 1 36 0c0 9-6 15-18 32Z" fill="var(--c2)"/><path d="M20 8.500l3.100 6.700 7.200.900-5.300 5 1.400 7.200L20 24.700l-6.400 3.600 1.400-7.200-5.300-5 7.200-.900Z" fill="${lum(P.c2) > .19 ? '#121214' : '#fff'}"/></svg></div>
        <div class="abs lgtop"><div class="lgh fadeup">${ko ? '그리고 직접 가서 본 경기' : 'And you were there'}</div><div class="lgbs">${list.map(block).join('')}${all}</div></div>${n > 1 ? `<div class="abs lgkm">✈️ ${ko ? '서킷에서 서킷까지' : 'Circuit to circuit'} <b class="ab">0km</b></div>` : ''}${title}</div>`,
      play(el, isStatic) {
        const vw = el.clientWidth || 360, vh = el.clientHeight || 640, xb = document.documentElement.classList.contains('xiab') ? 48 : 0;
        const box = $('.lgg', el), pin = $('.lgpin', el), glow = $('.lgglow', el), head = $('.lgh', el), blocks = $$('.lgb', el);
        const fit = () => blocks.forEach(b => { const t = $('.lgn', b); if (!t) return; const two = t.children.length > 1, max = Math.min(vw - 38, 420); let fs = two ? 46 : 74; t.style.fontSize = fs + 'px'; while (fs > 22 && [...t.children].some(c => c.scrollWidth > max)) t.style.fontSize = --fs + 'px'; });
        fit();
        // 글 아래 남는 자리에 핀이 오도록 지구본 가운데를 맞춤
        // 처음에는 지구본 전체가 빈자리 가운데에서 돌고(wide), 나라에 다가가며 제자리로 내려옴(settle)
        let wide = !isStatic, mY = 0, mI = '';
        const place2 = () => {
          const low = Math.max(...blocks.filter(b => !b.classList.contains('lgall')).map(b => b.offsetTop + b.offsetHeight)) + $('.lgbs', el).offsetTop + $('.lgtop', el).offsetTop;
          const cy = n > 1 ? Math.min(vh - 92 - xb, Math.max(vh * .79, low + 118)) : Math.min(vh - 112 - xb, Math.max(vh * .78, low + 118)), d = Math.min(vw * 1.39, 612);
          Object.assign(box.style, { width: d + 'px', height: d + 'px', left: (vw - d) / 2 + 'px', top: cy - d / 2 + 'px' });
          const m0 = low - (cy - d / 2), mk = 'linear-gradient(transparent calc(var(--lgm) - 34px),#000 calc(var(--lgm) + 44px))'; box.style.setProperty('--lgm', (wide ? -60 : m0) + 'px'); mY = m0; mI = mk; box.style.webkitMaskImage = box.style.maskImage = wide ? 'none' : mk; // 글 뒤로는 지구본이 흐려짐
          // 한 경기뿐이면 총평 스티커를 글과 핀 사이 빈자리에 (자리가 모자라면 맨 아래)
          if (n < 2) { const st = $('.lgme', el); st.classList.add('mid'); st.style.top = Math.round(cy + 32 + Math.max(0, vh - xb - 12 - cy - 32 - st.offsetHeight) * .45) + 'px'; } // 총평 스티커는 핀 아래
          pin.style.left = vw / 2 + 'px'; pin.style.top = cy + 'px'; glow.style.background = `radial-gradient(circle at 50% ${cy}px,color-mix(in srgb,var(--c1) 22%,transparent),transparent ${d * .62}px)`;
          if (wide) { const top = $('.lgtop', el).offsetTop + $('.lgh', el).offsetHeight, bot = vh - 76 - xb, dd = Math.min(vw * .86, (bot - top) * .8), dy = (top + bot) / 2 - cy; box.style.transform = `translateY(${dy.toFixed(1)}px) scale(${(dd / (d * .9)).toFixed(4)})`; glow.style.transform = `translateY(${dy.toFixed(1)}px)`; }
        };
        const settle = () => { if (!wide) return; wide = false; box.style.webkitMaskImage = box.style.maskImage = mI; void box.offsetWidth; const ez = '.95s cubic-bezier(.5,0,.15,1)'; box.style.transition = `transform ${ez},--lgm ${ez}`; glow.style.transition = `transform ${ez}`; box.style.transform = glow.style.transform = 'none'; box.style.setProperty('--lgm', mY + 'px'); };
        place2();
        // 지구본 위에 그리는 것: 다녀온 곳의 작은 핀과 그 사이 비행 선
        let cur = -1, arc = 0;
        const inkC2 = lum(P.c2) > .19 ? '#121214' : '#fff', clamp = v => Math.max(0, Math.min(1, v)), io = v => v < .5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2;
        // 마무리: 지구본 전체가 보이게 멀어진 뒤, 다녀온 순서대로 빠르게 다시 이음. ft(ms)만으로 모든 그림이 정해짐
        let ft = -1, zs = 1;
        const mid = (() => { if (n < 2) return null; const rad = Math.PI / 180, v = pts.reduce((a, [x, y]) => [a[0] + Math.cos(y * rad) * Math.cos(x * rad), a[1] + Math.cos(y * rad) * Math.sin(x * rad), a[2] + Math.sin(y * rad)], [0, 0, 0]), len = Math.hypot(...v);
          return len / n < .25 ? d3.geoInterpolate(pts[n - 2], pts[n - 1])(.5) : [Math.atan2(v[1], v[0]) / rad, Math.asin(v[2] / len) / rad]; })();
        const overEnd = (g, pr, W) => {
          const u = W / box.offsetWidth / zs, path = d3.geoPath(pr, g), c = pr.invert([W / 2, W / 2]), prog = (ft - T0) / hop;
          g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
          let headPt = null;
          for (let i = 1; i < n; i++) { const k = io(clamp(prog - (i - 1))); if (k <= 0) break; const ip = d3.geoInterpolate(pts[i - 1], pts[i]);
            const ln = { type: 'LineString', coordinates: Array.from({ length: 25 }, (_, j) => ip(j / 24 * k)) };
            g.strokeStyle = '#fff'; g.lineWidth = 3.5 * u; g.setLineDash([1 * u, 8 * u]); g.beginPath(); path(ln); g.stroke(); g.setLineDash([]); if (k < 1) headPt = ip(k); }
          if (headPt) { const q = pr(headPt); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(q[0], q[1], 13 * u, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(q[0], q[1], 7 * u, 0, 7); g.fill(); }
          const order = pts.map((p, i) => ({ p, i, q: pr(p) })).filter(o => d3.geoDistance(o.p, c) < 1.45).sort((a, b) => a.q[1] - b.q[1]);
          for (const { i, q } of order) { const age = ft - (T0 + i * hop); if (age < 0) continue;
            const e = clamp(age / 380), pop = e < 1 ? 1 - Math.pow(1 - e, 3) + Math.sin(e * Math.PI) * .45 : 1, all = ft - T1 - 700 - i * 60, bump = all > 0 && all < 420 ? 1 + Math.sin(all / 420 * Math.PI) * .3 : 1;
            for (const a of [age, all, all - 900]) { const r = a / 750; if (r > 0 && r < 1) { g.strokeStyle = `rgba(255,255,255,${(1 - r).toFixed(3)})`; g.lineWidth = 3 * u; g.beginPath(); g.arc(q[0], q[1], (6 + r * 34) * u, 0, 7); g.stroke(); } }
            const s = pop * bump * u * Math.min(n > 8 ? .62 : n > 4 ? .8 : 1, Math.max(.45, (q[1] / u - 3) / 56, 0)); // 위쪽 끝에서는 잘리지 않게 작게
            g.save(); g.translate(q[0], q[1]); g.scale(s, s); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-13, -18, -19, -24, -19, -34); g.arc(0, -34, 19, Math.PI, 0); g.bezierCurveTo(19, -24, 13, -18, 0, 0); g.closePath(); g.fillStyle = P.c2; g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); g.fill();
            g.fillStyle = inkC2; g.font = '19px AB'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i + 1, 0, -33); g.restore(); }
          g.restore();
        };
        const kmEl = $('.lgkm', el), me = $('.lgme', el), rows = $$('.lgr', el);
        const finaleAt = t => { ft = t;
          const seg = (a, b, k) => d3.geoInterpolate(a, b)(io(clamp(k))); let p;
          if (t < T0) p = seg(pts[n - 1], pts[0], t / (T0 - 100)); else if (t < T1) { const i = Math.min(n - 2, Math.floor((t - T0) / hop)); p = seg(pts[i], pts[i + 1], (t - T0) / hop - i); } else p = seg(pts[n - 1], mid, (t - T1 - 120) / 800);
          if (gl) gl.set(p[0], p[1]);
          rows.forEach((r, i) => r.classList.toggle('in', t >= T0 + i * hop)); kmEl.classList.toggle('in', t >= T1 + 500); me.classList.toggle('in', t >= T2 + 700);
          $('b', kmEl).textContent = Math.round(km * (1 - Math.pow(1 - clamp((t - T1 - 550) / 900), 3))).toLocaleString('en-US') + 'km'; };
        // 지구본 상자를 줄이고 가운데로 옮김
        const zoomOut = () => { const d = box.offsetWidth, a = blocks[n], low = $('.lgtop', el).offsetTop + $('.lgbs', el).offsetTop + a.offsetHeight + 14, bottom = vh - 72 - (xb ? 86 : 0), room = bottom - low, dd = Math.max(190, Math.min(vw * .94, room * 1.03, 441));
          zs = dd / (d * .9); const cy = low + room / 2; box.style.maskImage = box.style.webkitMaskImage = 'none'; box.style.transition = isStatic ? 'none' : 'transform .9s cubic-bezier(.5,0,.2,1)'; box.style.transform = `translateY(${(cy - box.offsetTop - d / 2).toFixed(1)}px) scale(${zs.toFixed(4)})`;
          glow.style.background = `radial-gradient(circle at 50% ${cy}px,color-mix(in srgb,var(--c1) 28%,transparent),transparent ${dd * .8}px)`; };
        const over = (g, pr, W) => {
          if (ft >= 0) return overEnd(g, pr, W);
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
        const endHead = () => { head.textContent = ko ? `올해 ${nm()}이(가) 직접 간 ${n}경기`.replace(`${nm()}이(가)`, josa(nm(), '이', '가')) : `${n} races ${nmIn()} went to`; };

        if (isStatic) {
          cur = n - 1; arc = 1; if (gl) gl.show(list[n - 1]); $$('.gptip', box).forEach(x => x.remove());
          el.classList.add('lgstill'); blocks[blocks.length - 1].classList.add('on'); if (n > 1) { endHead(); zoomOut(); finaleAt(T2 + 2500); } else { pin.classList.add('in'); me.classList.add('in'); } return;
        }
        // 일시정지하면 같이 멈추는 자체 시계로 순서대로 실행
        const evs = [], at = (ms, f) => evs.push([ms, f]), root = el.closest('#story');
        let pos = 0, goBack = false; const leave = () => blocks.forEach(b => { if (b.classList.contains('on')) { b.classList.remove('on'); b.classList.add('off'); } }), enter = b => { b.classList.remove('off'); b.classList.add('on'); };
        list.forEach((rn, i) => { const t0 = start(i) + (i ? 0 : 150 + LEAD), spin = i ? 1700 : 1900;
          if (!i) at(t0 + 750, settle);
          at(t0, () => { if (i) settle(); const jb = goBack; goBack = false; cur = pos = i; arc = jb ? 1 : 0; leave(); pin.classList.remove('in'); if (gl) gl.spinTo(rn, spin, i > 0 || jb, true); sfx.whoosh(.07);
            if (i && !jb) { const s0 = performance.now(), st = () => { if (!el.isConnected || cur !== i) return; arc = Math.min(1, (performance.now() - s0) / (spin * .8)); if (arc < 1) requestAnimationFrame(st); }; st(); } });
          at(t0 + spin - 330, () => { pin.classList.add('in'); });
          at(t0 + spin - 130, () => { beep(150, .2, .26); beep(1320, .22, .06); navigator.vibrate && navigator.vibrate(18); });
          at(t0 + spin - 100, () => { enter(blocks[i]); [523, 659, 784].forEach((f, k) => el._cts.push(setTimeout(() => beep(f, .16, .06), k * 80))); });
          at(t0 + spin + 520, () => sfx.pop()); });
        if (n > 1) at(finale, () => { pos = n; cur = n - 1; arc = 1; leave(); enter(blocks[n]); pin.classList.remove('in'); endHead(); zoomOut(); sfx.whoosh(.08); });
        if (n > 1) { list.forEach((_, i) => at(finale + T0 + i * hop, () => { beep(523 * Math.pow(1.0595, [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24][i % 11]), .2, .08); if (i < n - 1) sfx.whoosh(.06); }));
          at(finale + T1 + 700, () => { [523, 659, 784, 1046].forEach((f, k) => el._cts.push(setTimeout(() => beep(f, .3, .07), k * 70))); navigator.vibrate && navigator.vibrate(24); }); }
        at(150, () => sfx.pop());
        // 한마디가 톡 튀어나옴
        at(n > 1 ? finale + T2 + 700 : 150 + LEAD + 1900 + 2100, () => { me.classList.add('in'); sfx.pop(); [392, 523].forEach((f, k) => el._cts.push(setTimeout(() => sfx.mallet(f, .06), 90 + k * 110))); });
        evs.sort((a, b) => a[0] - b[0]); el._cts = [];
        let clock = 0, last = 0, ep = 0; const tick = t => { if (!el.isConnected) return; if (last && !(root && root.classList.contains('spaused'))) clock += Math.min(100, t - last); last = t; while (ep < evs.length && evs[ep][0] <= clock) evs[ep++][1](); const e = clock - finale; if (n > 1 && e >= 0 && ft < T2 + 1600) finaleAt(e); requestAnimationFrame(tick); };
        // 나연: 누르면 다음 이야기가 아니라 다음 핀으로 (마지막 정리 화면 다음에야 다음 이야기). 뒤로도 한 핀씩
        const head0 = head.textContent, hop1 = j => {
          const pp = $('#story.spaused #pp'); if (pp) pp.click();
          const t = j < n ? start(j) + (j ? 0 : 150 + LEAD) : finale; goBack = j < pos; el._cts.forEach(clearTimeout); el._cts = [];
          if (ft >= 0) { ft = -1; zs = 1; head.textContent = head0; rows.forEach(r => r.classList.remove('in')); kmEl.classList.remove('in'); me.classList.remove('in'); box.style.transition = 'transform .6s cubic-bezier(.4,0,.2,1)'; box.style.transform = 'none'; place2(); }
          leave(); pin.classList.remove('in'); pos = j; clock = t; ep = evs.findIndex(e => e[0] >= t); if (el._seek) el._seek(t); return true; };
        if (n > 1) { el._next = () => pos < n && hop1(pos + 1); el._prev = () => pos > 0 && hop1(pos - 1); }
        requestAnimationFrame(tick);
      }
    };
  };
})();
