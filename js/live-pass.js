/* Lap of 2026 — 직관 장면: 지구본이 돌아 핀이 꽂히면 목걸이에 걸린 패독 패스가 내려오고, 누르면 휙 돌아 뒷면에 그날의 결과가 나옴 */
'use strict';
(() => {
  const W = 250, H = 372, D = '#121214'; // 패스 기준 크기(px)와 진한 글자색
  const ink = hex => { const n = parseInt(hex.slice(1), 16), f = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }, l = .2126 * f(n >> 16) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); return l > .19 ? D : '#fff'; };

  // 앞면: 큰 원 + 서킷 한 줄 + 큰 나라 이름 (카드팩·인트로 장면과 같은 구성)
  function front(rn) {
    const r = R(rn);
    return `<i class="lpc"></i>${window.CIRCUITS && CIRCUITS[rn] ? `<svg class="lpcirc" viewBox="-4 -4 108 108"><path d="${CIRCUITS[rn]}"/></svg>` : ''}
      <div class="lpft"><b>${esc(nm() + (S.lang === 'ko' ? '의 ' : "'s ") + raceName(r))}</b><div class="ab lpbig">${esc(r.en.toUpperCase()).split(/[ -]/).join('<br>')}</div><span class="ab">2026.${r.date}</span></div>`;
  }
  // 뒷면: 순위 하나만 아주 크게
  function back(rn) {
    const r = R(rn), ko = S.lang === 'ko', ln = raceLine(rn), dr = ln.find(x => !x.team), tm = ln.find(x => x.team), desc = raceDesc(rn) || '';
    return `<div class="lpgp">${esc(raceName(r))}</div>
      ${dr ? `<div class="lpdr">${esc(DRIVERS[S.driver].last)}</div><div class="lppos ${/^P\d/.test(dr.p) ? 'ab' : 'tx'}">${esc(dr.p)}</div>` : ''}
      <div class="lpbt">${desc ? `<p${desc.length > 42 ? ' class="s"' : ''}>${esc(desc)}</p>` : ''}${tm ? `<div class="lptm"><b class="ab">+${tm.pts}</b><span>${esc(L(TEAMS[S.team]))}${ko ? ' 포인트' : ' points'}</span></div>` : ''}</div>`;
  }
  function pass(rn, i) {
    const P = pal(), [A, B] = i % 2 ? [P.c2, P.c1] : [P.c1, P.c2];
    return `<div class="lp" data-i="${i}" style="--pa:${A};--pi:${ink(A)};--pb:${B};--pbi:${ink(B)}"><div class="lpstrap"></div>
      <div class="lpcard"><div class="lpf">${front(rn)}</div><div class="lpb">${back(rn)}</div></div><i class="lphole"></i></div>`;
  }

  window.liveSlide = () => {
    const ko = S.lang === 'ko', list = S.live.slice().sort((a, b) => a - b), n = list.length;
    return {
      dur: 0, sel: true, live: true,
      html: () => `<div class="slide lps" style="background:var(--c3)">${deco.speed(26)}
        <div class="sl-title fadeup lpttl">${ko ? '그리고 직접 가서\n본 경기' : 'And you were\nthere'}</div>
        <div class="abs lpglobe"><div class="lpg"></div><div class="lppin"><i></i><i></i><svg viewBox="0 0 40 52" width="40" height="52"><path d="M20 51C8 34 2 28 2 19a18 18 0 0 1 36 0c0 9-6 15-18 32Z" fill="#fff"/><text x="20" y="27" text-anchor="middle" font-size="19" fill="#121214">★</text></svg></div></div>
        <div class="abs lpstage">${list.map(pass).join('')}</div>
        <button class="lpbtn"></button></div>`,
      play(el, isStatic) {
        const vw = el.clientWidth || 360, vh = el.clientHeight || 640, xb = document.documentElement.classList.contains('xiab') ? 48 : 0;
        const top = 150, bot = 72 + xb, room = vh - top - bot, big = Math.max(.6, Math.min(1.3, room / H, (vw - 72) / W));
        const mainX = vw / 2 + Math.max(0, Math.min(24, (vw - W * big) / 2 - 20)); // 제목을 가리지 않게 목걸이를 살짝 오른쪽에
        const box = $('.lpglobe', el), btn = $('.lpbtn', el), title = $('.lpttl', el);
        el._cts = []; const later = (f, ms) => el._cts.push(setTimeout(f, ms));
        const gs = Math.min(vw - 24, room, 400);
        Object.assign(box.style, { width: gs + 'px', height: gs + 'px', left: (vw - gs) / 2 + 'px', top: top + (room - gs) / 2 + 'px' });
        const gl = window.d3 ? globe($('.lpg', box), { selected: () => [], onTap: () => {}, label: () => '', still: true }) : null;
        const label = t => { btn.innerHTML = t; btn.classList.add('on'); };

        const fit = () => $$('.lpbig', el).forEach(t => { let fs = 64; t.style.fontSize = fs + 'px'; while (fs > 24 && (t.scrollWidth > W - 40 || t.offsetHeight > 94)) t.style.fontSize = --fs + 'px'; });
        fit(); document.fonts.load('64px AB').then(fit, () => {}); // 글꼴이 늦게 오면 다시 맞춤

        // 패스마다 위치(x,y,s)·흔들림(a)·회전(f)을 용수철처럼 움직임. f가 반 바퀴 넘을 때마다 앞뒷면이 바뀜
        const ps = $$('.lp', el).map((e, i) => ({ e, i, card: $('.lpcard', e), x: mainX, y: -H * big - 60, s: big, a: 0, f: 0, vx: 0, vy: 0, vs: 0, va: 0, vf: 0, tx: mainX, ty: -H * big - 60, ts: big, ta: 0, tf: 0, on: false, side: null }));
        const paint = p => {
          const c = Math.cos(p.f), sd = c >= 0 ? 'f' : 'b';
          const oy = -p.y / p.s - 60; // 화면 맨 위에 매달린 것처럼 그 점을 중심으로 흔들림
          p.e.style.transform = `translate(${(p.x - W / 2 * p.s).toFixed(2)}px,${p.y.toFixed(2)}px) scale(${p.s.toFixed(4)}) translate(${W / 2}px,${oy.toFixed(1)}px) rotate(${p.a.toFixed(3)}deg) translate(${-W / 2}px,${(-oy).toFixed(1)}px)`;
          p.card.style.transform = `scaleX(${Math.max(.03, Math.abs(c)).toFixed(4)})`;
          if (sd !== p.side) { p.side = sd; p.card.classList.toggle('bk', sd === 'b'); }
        };
        let last = 0, raf0 = 0;
        const frame = t => {
          if (!el.isConnected) return; const dt = Math.min(.032, (t - (last || t)) / 1000); last = t;
          for (const p of ps) { if (!p.on) continue;
            for (let k = 0; k < 2; k++) { const h2 = dt / 2, sp = (v, vv, tg, K, C) => { p[vv] += ((p[tg] - p[v]) * K - p[vv] * C) * h2; p[v] += p[vv] * h2; };
              const vx0 = p.vx; sp('x', 'vx', 'tx', 90, 16); sp('y', 'vy', 'ty', 120, 13); sp('s', 'vs', 'ts', 110, 18); sp('f', 'vf', 'tf', 95, 13);
              p.va += ((p.vx - vx0) * .09); sp('a', 'va', 'ta', 22, 1.5); }
            const keep = p.a; p.a += Math.sin(t / 900 + p.i * 1.7) * .7; paint(p); p.a = keep; }
          raf0 = requestAnimationFrame(frame);
        };
        const spin = p => { p.tf += Math.PI; p.va += p.i % 2 ? 14 : -14; sfx.whoosh(.09); later(() => sfx.pop(), 260); };

        const gather = () => {
          el.classList.add('fan'); box.classList.add('dim'); btn.classList.remove('on');
          const rows = n <= 3 ? 1 : n <= 8 ? 2 : n <= 15 ? 3 : 4, cols = Math.ceil(n / rows), gt = 112, ch = vh - gt - 168 - xb; // 제목은 아래로 내려가고 패스는 위에 걸림
          const s = Math.min(.74, n <= 3 ? (vw - 30) / (W * (1 + (n - 1) * .66)) : (vw - 24) / (W * (1 + (cols - 1) * .92)), ch / rows / H * (rows > 1 ? 1.06 : 1));
          ps.forEach((p, i) => { const row = Math.floor(i / cols), inRow = Math.min(cols, n - row * cols), k = i % cols;
            const span = Math.min(W * s * (n <= 3 ? .82 : .98), inRow > 1 ? (vw - 26 - W * s) / (inRow - 1) : 0);
            const slack = Math.max(0, ch - rows * H * s);
            p.home = { x: vw / 2 + (k - (inRow - 1) / 2) * span, y: gt + row * (H * s + Math.min(14, slack / rows)) + (rows === 1 ? slack * .25 + (k % 2) * Math.min(56, slack * .5) : (k % 2) * 8), s, z: 40 - row * 10 + (k % 2) }; });
          title.textContent = ko ? `2026년,\n내가 모은 패스 ${n}장` : `My ${n} passes\nof 2026`;
        };
        const goHome = p => { p.tx = p.home.x; p.ty = p.home.y; p.ts = p.home.s; p.e.style.zIndex = p.home.z; p.up = false; };

        if (isStatic) {
          if (gl) gl.show(list[0]); $$('.gptip', box).forEach(x => x.remove()); box.classList.add('dim'); $('.lppin', el).style.display = 'none';
          if (n > 1) gather();
          ps.forEach(p => { p.e.classList.add('on'); if (n > 1) { goHome(p); p.x = p.tx; p.y = p.ty; p.s = p.ts; } else p.y = top; p.a = p.i % 2 ? 1.5 : -1.5; p.f = n <= 3 ? Math.PI : 0; paint(p); }); return;
        }
        ps.forEach(paint); raf0 = requestAnimationFrame(frame);

        const issue = i => {
          const p = ps[i]; box.classList.remove('dim', 'pinned'); btn.classList.remove('on');
          if (gl) gl.spinTo(list[i], 1700, i > 0, true); sfx.whoosh(.05);
          later(() => { box.classList.add('pinned'); beep(190, .16, .2); later(() => beep(1320, .22, .06), 70); }, 1600);
          later(() => { box.classList.add('dim'); p.on = true; p.e.classList.add('on'); p.ty = top; p.va = i % 2 ? -26 : 26; sfx.whoosh(.09); later(() => { beep(1900, .05, .06); beep(2500, .09, .05); }, 330); }, 2250);
          later(() => { p.ready = true; label(ko ? '탭해서 뒷면 보기' : 'Tap to flip'); btn.onclick = e => { e.stopPropagation(); flip(p); }; }, 3150);
        };
        const flip = p => {
          if (!p.ready) return; spin(p); if (p.seen) return; p.seen = true; btn.classList.remove('on'); btn.onclick = null; const i = p.i;
          later(() => {
            if (n === 1) return el._done && el._done(6500);
            label(i < n - 1 ? `${ko ? '다음 패스' : 'Next pass'} <small>${i + 1}/${n}</small>` : (ko ? '패스 모아 보기' : 'See them all'));
            btn.onclick = e => { e.stopPropagation(); btn.onclick = null; btn.classList.remove('on'); p.ready = false;
              p.ty = -H * big - 80; sfx.whoosh(.06);
              if (i < n - 1) return later(() => issue(i + 1), 350);
              later(() => { gather(); ps.forEach((q, k) => { q.on = true; q.x = q.home.x; q.s = q.home.s; q.y = -H * q.home.s - 60; q.vx = q.vy = q.vs = 0; q.f = q.tf = 0; q.vf = 0; q.ty = q.y; paint(q); later(() => { goHome(q); q.va = (k % 2 ? -1 : 1) * 30; sfx.whoosh(.04); beep(523 * Math.pow(1.122, k * 2 % 9), .16, .06); later(() => beep(2300, .06, .035), 300); }, 120 + k * 170); });
                later(() => { ps.forEach(q => q.ready = true); el._done && el._done(7500); }, 900 + n * 170); }, 420); };
          }, 1000);
        };
        ps.forEach(p => p.e.onclick = e => { e.stopPropagation();
          if (!el.classList.contains('fan')) return flip(p); if (!p.ready) return;
          window.storyAutoPause && storyAutoPause(); const up = p.up; title.style.opacity = up ? '' : 0; title.style.animation = 'none';
          ps.forEach(q => { if (q.up) { goHome(q); q.tf += Math.PI; } });
          if (!up) { p.up = true; p.e.style.zIndex = 60; p.tx = vw / 2; p.ty = top; p.ts = big; spin(p); } else sfx.whoosh(.05); });
        later(() => issue(0), 350);
      }
    };
  };
})();
