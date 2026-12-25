/* 연결 장면 그림: 장면마다 다른 그림 하나씩, 가운데 글 자리는 비워 둠. 좌표는 화면 크기 그대로(m = 세로 가운데) */
const tzArt = (cls, draw) => { const W = Math.min(innerWidth, 430), H = innerHeight; return `<svg class="tza ${cls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${draw(W, H, H / 2)}</svg>`; };

// 레이스: 굽은 트랙 두 토막. 차가 위에서 들어와 오른쪽으로 나갔다가, 왼쪽에서 다시 나와 아래로 빠짐
const tzTrack = () => tzArt('tza1', (W, H, m) => {
  const a = `M${W * .54} -40C${W * .58} ${m * .28} ${W * .4} ${m * .42} ${W * .62} ${m * .58}S${W * .92} ${m * .66} ${W + 60} ${m * .84}`;
  const b = `M-60 ${m * 1.24}C${W * .12} ${m * 1.25} ${W * .42} ${m * 1.27} ${W * .32} ${m * 1.46}S${W * .02} ${m * 1.62} ${W * .3} ${m * 1.8}S${W * .62} ${m * 1.92} ${W * .66} ${H + 60}`;
  const road = (d, k) => `<g class="rd rd${k}"><path class="kb" pathLength="1" d="${d}"/><path class="ed" pathLength="1" d="${d}"/><path class="as" pathLength="1" d="${d}"/><path class="cl" d="${d}"/></g>`;
  const car = (d, k) => `<g class="cr cr${k}" style="offset-path:path('${d}')"><g transform="scale(1.3)"><g fill="#6b6b76"><rect x="-21" y="-14" width="13" height="7" rx="2"/><rect x="-21" y="7" width="13" height="7" rx="2"/><rect x="9" y="-13" width="11" height="6" rx="2"/><rect x="9" y="7" width="11" height="6" rx="2"/></g><path d="M-26 -11h6v22h-6zM24 -12h6v24h-6zM-22 -4L-14 -8 2 -8 8 -4 30 -2.5V2.5L8 4 2 8 -14 8 -22 4z" fill="var(--c1)" stroke="#fff" stroke-width="1.2"/><circle r="3.6" fill="#fff"/></g></g>`;
  return road(a, 1) + road(b, 2) + car(a, 1) + car(b, 2);
});

// 팬 유형: 어두운 관중석을 조명이 훑다가 한 명 위에 멈추고, 그 사람만 밝아지며 물음표
const tzCrowd = () => tzArt('tza3', (W, H, m) => {
  const fan = (x, y, s, c, hat, i) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})"><g class="fn" style="animation-delay:${(-(x / W) * 1.4 - i * .13).toFixed(2)}s"><path d="M-27 260V34C-27 16-16 9 0 9S27 16 27 34V260z" fill="${c}"/><circle cy="-8" r="17" fill="${c}"/>${hat ? `<path d="M-18 -10C-18 -32 18 -32 18 -10L27 -8 26 -5H-18z" fill="${hat}"/>` : ''}</g></g>`;
  const cx = W / 2, base = Math.min(H - 215, m * 1.42), mix = k => `color-mix(in srgb,var(--c1) ${k}%,var(--c3))`, mix2 = k => `color-mix(in srgb,var(--c2) ${k}%,var(--c3))`;
  const row = (r, y, k) => { const n = 7, g = W / 6; let o = ''; for (let i = 0; i <= n; i++) { const x = (i - (r % 2 ? 0 : .5)) * g; if (r === 1 && Math.abs(x - cx) < g * .6) continue; o += fan(x, y + (i * 37 % 11), 1, (i + r) % 3 ? mix(k) : mix2(k), (i * 5 + r) % 3 === 1 ? `color-mix(in srgb,#fff ${k}%,var(--c3))` : '', i + r); } return o; };
  const hx = cx, hy = base + 62;
  return `<path class="bm" style="transform-origin:${cx}px -60px" d="M${cx - 16} -60H${cx + 16}L${cx + 92} ${H}H${cx - 92}z"/>${row(0, base, 15)}
    <g class="me">${fan(hx, hy, 1.22, 'var(--c1)', '#fff', 0)}</g>${row(1, base + 66, 22)}${row(2, base + 134, 30)}
    <g transform="translate(${hx} ${hy - 48})"><text class="qm ab" text-anchor="middle">?</text></g>`;
});

// 마무리: 위아래에서 펄럭이는 체커기. 세로줄마다 시차를 두고 오르내림
const tzFlags = () => tzArt('tza4', (W, H, m) => {
  const n = 16, q = (W + 80) / n, flag = (rows, k) => Array.from({ length: n }, (_, i) => `<g class="fc" style="animation-delay:${(-i * .13 - k * .7).toFixed(2)}s">${Array.from({ length: rows }, (_, j) => `<rect x="${(i * q - 40).toFixed(1)}" y="${(j * q).toFixed(1)}" width="${(q + .6).toFixed(1)}" height="${(q + .6).toFixed(1)}" fill="${(i + j) % 2 ? '#fff' : '#111'}"/>`).join('')}</g>`).join('');
  const r = Math.max(4, Math.round(m * .4 / q)), h = r * q;
  return `<g transform="translate(0 ${m * .53 - h / 2}) rotate(-9 ${W / 2} ${h / 2})"><g class="fl f1">${flag(r, 0)}</g></g><g transform="translate(0 ${m * 1.45 - h / 2}) rotate(-9 ${W / 2} ${h / 2})"><g class="fl f2">${flag(r, 1)}</g></g>`;
});
