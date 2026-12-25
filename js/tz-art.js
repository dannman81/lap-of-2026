/* 연결 장면 그림: 단색 도형과 선만. 장면마다 다르고, 모두 오른쪽 위와 왼쪽 아래에 놓아 가운데 글 자리를 비움. m = 세로 가운데 */
const tzArt = (cls, draw) => { const W = Math.min(innerWidth, 430), H = innerHeight; return `<svg class="tza ${cls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${draw(W, H, H / 2)}</svg>`; };

// 레이스: 굽은 길 두 토막(팀 컬러 + 흰 점선)
const tzTrack = () => tzArt('tza1', (W, H, m) => [
  `M${W * .5} -40C${W * .5} ${m * .34} ${W * .66} ${m * .46} ${W + 50} ${m * .56}`,
  `M-50 ${H - m * .56}C${W * .34} ${H - m * .46} ${W * .5} ${H - m * .34} ${W * .5} ${H + 40}`,
].map(d => `<path class="rd" pathLength="1" d="${d}"/><path class="cl" d="${d}"${S.team === 'cadillac' ? ' style="stroke:#111"' : ''}/>`).join(''));

// 팬 유형: 화면 밖으로 잘린 큰 물음표 두 개
const tzAsk = () => tzArt('tza3', (W, H, m) => [
  [W * .56, m * .8, Math.min(m * .92, W * .9), 10, 'var(--c1)'], [-W * .07, H - m * .2 - (document.documentElement.classList.contains('xiab') ? 44 : 0), Math.min(m * .74, W * .72), -10, 'var(--c2)'],
].map(([x, y, s, r, c]) => `<g transform="translate(${x} ${y}) rotate(${r})"><text class="ab" font-size="${s}" fill="${c}">?</text></g>`).join(''));

// 마무리: 비스듬한 체커 띠 두 줄
const tzFlags = () => tzArt('tza4', (W, H, m) => { const q = 15, n = Math.ceil(W / q) + 16;
  const strip = Array.from({ length: 3 }, (_, j) => Array.from({ length: n }, (_, i) => `<rect x="${(i - 8) * q}" y="${j * q}" width="${q + .4}" height="${q + .4}" fill="${(i + j) % 2 ? '#fff' : '#111'}"/>`).join('')).join('');
  return [m * .5, m * 1.44].map((y, k) => `<g transform="translate(0 ${y}) rotate(-9 ${W / 2} 0)"><g class="st s${k + 1}"><g class="dr">${strip}</g></g></g>`).join(''); });
