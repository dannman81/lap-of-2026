/* html-to-image 속도 개선: 노드마다 계산된 스타일 350여 개를 전부 복사하지 않고
   기본값과 같은 속성(상속 속성은 부모와 같은 값)은 건너뜀. 결과 그림은 같고 영상 만들기가 빨라짐. */
(() => {
  const INH = new Set(('azimuth border-collapse border-spacing caption-side color cursor direction empty-cells font font-family font-feature-settings font-kerning font-language-override font-optical-sizing font-palette font-size font-size-adjust font-stretch font-style font-synthesis font-synthesis-small-caps font-synthesis-style font-synthesis-weight font-variant font-variant-alternates font-variant-caps font-variant-east-asian font-variant-emoji font-variant-ligatures font-variant-numeric font-variant-position font-variation-settings font-weight hyphenate-character hyphens image-orientation image-rendering letter-spacing line-break line-height list-style list-style-image list-style-position list-style-type orphans overflow-wrap paint-order pointer-events quotes ruby-position speak tab-size text-align text-align-last text-anchor text-combine-upright text-decoration-skip-ink text-emphasis-color text-emphasis-position text-emphasis-style text-indent text-justify text-orientation text-rendering text-shadow text-size-adjust text-transform text-underline-offset text-underline-position text-wrap text-wrap-mode text-wrap-style visibility white-space white-space-collapse widows word-break word-spacing word-wrap writing-mode caret-color accent-color color-scheme forced-color-adjust print-color-adjust -webkit-text-fill-color -webkit-text-stroke -webkit-text-stroke-color -webkit-text-stroke-width -webkit-text-security -webkit-locale -webkit-rtl-ordering -webkit-user-modify -webkit-print-color-adjust -webkit-hyphenate-character -webkit-text-emphasis-color -webkit-text-emphasis-position -webkit-text-emphasis-style -webkit-text-orientation -webkit-writing-mode -webkit-line-break -webkit-font-smoothing -webkit-tap-highlight-color -webkit-border-horizontal-spacing -webkit-border-vertical-spacing user-select -webkit-user-select fill fill-opacity fill-rule stroke stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width clip-rule color-interpolation color-interpolation-filters color-rendering marker marker-end marker-mid marker-start shape-rendering dominant-baseline glyph-orientation-vertical math-depth math-shift math-style').split(' '));
  // 이 이름이 들어간 속성은 항상 복사(안전)
  const ALWAYS = new Set(['display', 'position', 'width', 'height', 'box-sizing', 'transform', 'transform-origin', 'opacity', 'content']);
  let frame = null; const defs = new Map();
  const defaults = tag => {
    let d = defs.get(tag); if (d) return d;
    if (!frame) { frame = document.createElement('iframe'); frame.setAttribute('aria-hidden', 'true'); frame.style.cssText = 'position:fixed;left:-9999px;top:0;width:10px;height:10px;border:0;visibility:hidden'; document.body.appendChild(frame); frame.contentDocument.open(); frame.contentDocument.write('<!DOCTYPE html><html><body></body></html>'); frame.contentDocument.close(); }
    const doc = frame.contentDocument; let el;
    try { el = doc.createElementNS(tag.ns, tag.name); } catch (e) { el = doc.createElement('div'); }
    (tag.ns === 'http://www.w3.org/2000/svg' && tag.name !== 'svg' ? (() => { const s = doc.createElementNS(tag.ns, 'svg'); doc.body.appendChild(s); s.appendChild(el); return s; })() : doc.body.appendChild(el));
    const cs = frame.contentWindow.getComputedStyle(el); d = {}; for (let i = 0; i < cs.length; i++) d[cs[i]] = cs.getPropertyValue(cs[i]);
    defs.set(tag, d); return d;
  };
  const tagKey = new Map();
  const keyOf = el => { const k = (el.namespaceURI || '') + '|' + el.localName; let t = tagKey.get(k); if (!t) { t = { ns: el.namespaceURI || 'http://www.w3.org/1999/xhtml', name: el.localName }; tagKey.set(k, t); } return t; };
  window.__h2iSlim = (el, cs, props) => {
    if (!window.H2I_SLIM) return props;
    const d = defaults(keyOf(el)), par = el.parentElement, root = !par || el === window.H2I_SLIM_ROOT;
    const pcs = root ? null : getComputedStyle(par);
    return props.filter(p => {
      if (ALWAYS.has(p)) return true;
      const v = cs.getPropertyValue(p);
      if (INH.has(p)) return root ? v !== d[p] : v !== pcs.getPropertyValue(p);
      return v !== d[p];
    });
  };
})();
