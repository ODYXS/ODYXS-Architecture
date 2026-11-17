// Momentum page-transition head script: names the glass boxes, the contact pill and the title capsule for cross-document view transitions (see the last section of site.css).
// Goes inline in <head>, after design.css and design.js. It has no dependencies; site.js reads window.blobVT, which this script sets.
// The '/' in the first block is the home page path (the back arrow and logo slide in only from home); change it if home lives elsewhere.
// the back arrow and logo slide in only when arriving from the home page, not when moving between inner pages
(() => {
  try {
    const from = new URL(document.referrer);
    if (from.origin === location.origin && from.pathname !== '/') document.documentElement.classList.add('no-intro');
  } catch (e) {}
})();
(() => {
  // page to page (site.css): the glass boxes on screen get box-1..box-8 in page order, so box i of the old page morphs into box i of the new one.
  // Only boxes wholly under the bar and title (a named snapshot paints over the live bar); the contact pill is lifted too, so no box covers it
  let named = [];
  const unname = () => { named.forEach(e => { e.style.removeProperty('view-transition-name'); e.style.removeProperty('view-transition-class'); }); named = []; };
  const nameBoxes = vt => {
    unname();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const top = Math.max(...[...document.querySelectorAll('.topbar, .blob > span')].map(e => e.getBoundingClientRect().bottom));
    named = [...document.querySelectorAll('main :is(.hero, .card, .skel)')].filter(e => { const r = e.getBoundingClientRect(); return r.height && r.top >= top && r.top < innerHeight; }).slice(0, 8);
    named.forEach((e, i) => { e.style.setProperty('view-transition-name', 'box-' + (i + 1)); e.style.setProperty('view-transition-class', 'box'); });
    const pill = named.length && document.querySelector('.float .pill');
    if (pill) { pill.style.setProperty('view-transition-name', 'float'); named.push(pill); }
    vt.finished.finally(unname);
  };
  addEventListener('pageshow', unname);   // back from the bfcache: no stale names
  // the title capsule morphs from the previous page's title: pageswap leaves its rect here, pagereveal hands it to the shell code in site.js
  addEventListener('pageswap', e => {
    try {
      const s = e.viewTransition && document.querySelector('.blob > span');
      if (s) { const r = s.getBoundingClientRect(); sessionStorage.setItem('blob-from', JSON.stringify([r.left, r.right, r.bottom, Date.now()])); }
      else sessionStorage.removeItem('blob-from');
    } catch (x) {}
    if (e.viewTransition) nameBoxes(e.viewTransition);
  });
  addEventListener('pagereveal', e => {
    const vt = e.viewTransition;
    try {
      const from = JSON.parse(sessionStorage.getItem('blob-from'));
      sessionStorage.removeItem('blob-from');
      window.blobVT = vt && { vt, from: from && Date.now() - from[3] < 5000 ? from : null };
    } catch (x) {}
    if (!vt) return;
    document.documentElement.classList.add('no-intro');   // the transition slides the logo and the arrow itself
    nameBoxes(vt);
    // an old box with no match here goes in the first 40% of the time: its empty shape must not linger over the new boxes
    vt.ready.then(() => {
      const anims = document.getAnimations(), here = new Set(anims.map(a => a.effect.pseudoElement));
      anims.forEach(a => {
        const m = /^::view-transition-image-pair\((box-\d+)\)$/.exec(a.effect.pseudoElement || '');
        if (m && !here.has('::view-transition-new(' + m[1] + ')')) a.effect.updateTiming({ duration: a.effect.getTiming().duration * .4 });
      });
    }, () => {});
  });
})();
