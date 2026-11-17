// Momentum site behaviour: overlays (contact dialog and phone menu sheet), expandable cards and the glass shape of the top bar.
// Markup contract: a button with data-open="<overlay id>" opens that .share-ov; [data-close] inside it closes it.

// after the first frame the Night / Day switch may animate (until then site.css places it without a transition)
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('ready')));

// Night / Day: the kit eases every colour over 0.7s, which restyles and repaints the whole page on every frame. Here the mood swaps inside one
// view transition instead (a cross-fade the compositor runs); .mood-swap (site.css) switches the per-element easing off meanwhile.
(() => {
  const root = document.documentElement, set = window.setMood;
  if (!document.startViewTransition || !set) return;
  window.setMood = m => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || root.dataset.mood === m) return set(m);
    root.classList.add('mood-swap');
    document.startViewTransition(() => set(m)).finished.finally(() => root.classList.remove('mood-swap'));
  };
})();

// Night / Day switch feel: a press squeezes the thumb toward the other side (.press, site.css), a slide drags it with resistance and on release it
// springs to the side it is nearer. This replaces the kit's 1:1 slide, so its pointer handlers are stopped here (the click and the arrow keys stay the kit's).
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const RESIST = 0.45, root = document.documentElement;
  document.querySelectorAll('.seg.mode').forEach(seg => {
    const thumb = seg.querySelector('.thumb');
    let drag = null;
    const on = (type, fn) => seg.addEventListener(type, e => { e.stopImmediatePropagation(); fn(e); }, true);
    const rest = () => { drag = null; seg.classList.remove('press', 'sliding'); thumb.style.transform = ''; };
    const end = cancelled => {
      if (!drag) return;
      const { px, half } = drag, m = cancelled || px === null ? root.dataset.mood : px > half / 2 ? 'day' : 'night';
      if (px === null || m === root.dataset.mood) return rest();   // a plain press: the click that follows chooses
      drag = null;
      seg.classList.remove('press');
      addEventListener('rh:mood', rest, { once: true });   // let go once the mood has changed (a view transition applies it a moment later)
      window.setMood(m);
    };
    on('pointerdown', e => {
      if (e.button) return;
      drag = { x: e.clientX, half: seg.offsetWidth / 2, from: root.dataset.mood === 'day' ? 1 : 0, px: null };
      seg.classList.add('press');
    });
    on('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (drag.px === null) {
        if (Math.abs(dx) < 4) return;
        seg.classList.replace('press', 'sliding');
        try { seg.setPointerCapture(e.pointerId); } catch (_) {}
      }
      drag.px = Math.max(0, Math.min(drag.half, (drag.from * drag.half) + dx * RESIST));
      thumb.style.transform = `translateX(${drag.px}px)`;
    });
    on('pointerup', () => end(false));
    on('pointercancel', () => end(true));
    seg.addEventListener('pointerleave', () => { if (drag && drag.px === null) rest(); });   // pressed, then left sideways without sliding
  });
})();

// overlays: the box grows out of the button that opened it and shrinks back into it
(() => {
  const MS = 480;
  let current = null, opener = null;
  const overButton = box => {
    const r = opener.getBoundingClientRect(), b = box.getBoundingClientRect();
    const dx = (r.left + r.width / 2) - (b.left + b.width / 2);
    const dy = (r.top + r.height / 2) - (b.top + b.height / 2);
    return `translate(${dx}px, ${dy}px) scale(${r.width / b.width}, ${r.height / b.height})`;
  };
  const open = (ov, btn) => {
    const box = ov.querySelector('.share-box');
    current = ov; opener = btn;
    ov.hidden = false;
    box.style.transition = 'none';
    box.style.transform = overButton(box);
    ov.classList.add('is-open');
    void box.offsetWidth;
    box.style.transition = box.style.transform = '';
    ov.querySelector('[data-close]').focus();
  };
  const close = () => {
    const ov = current, box = ov.querySelector('.share-box');
    current = null;
    ov.classList.remove('is-open');
    box.style.transform = overButton(box);
    setTimeout(() => {
      if (ov.classList.contains('is-open')) return;   // reopened meanwhile
      ov.hidden = true;
      box.style.transform = '';
    }, MS);
    opener.focus();
  };
  document.querySelectorAll('[data-open]').forEach(btn =>
    btn.addEventListener('click', () => { if (!current) open(document.getElementById(btn.dataset.open), btn); }));
  document.querySelectorAll('.share-ov').forEach(ov =>
    ov.addEventListener('click', e => { if (current === ov && (e.target === ov || e.target.closest('[data-close]'))) close(); }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && current) close(); });
})();

// expandable cards and team bios: the card lifts out of its slot (a placeholder keeps the row as it was) and morphs, FLIP style, into a
// glass panel floating over its row while the row's height grows to hold it (what is below moves down); closing morphs it back. One panel at a time, so one per row.
// Markup contract: <details data-fold> with a <summary> and a body; the lifted element is the details itself (.card) or its .card parent (team card).
(() => {
  const MS = 560, EASE = getComputedStyle(document.documentElement).getPropertyValue('--ease').trim();
  const still = matchMedia('(prefers-reduced-motion: reduce)'), narrow = matchMedia('(max-width: 599px)');
  const label = (document.querySelector('.share-x') || document.body).getAttribute('aria-label');
  let cur = null, vw = innerWidth;
  const frame = (r, radius) => ({ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: radius });
  const now = el => { const c = getComputedStyle(el); return { left: c.left, top: c.top, width: c.width, height: c.height, borderRadius: c.borderTopLeftRadius }; };
  document.querySelectorAll('details[data-fold]').forEach(d => {
    const el = d.closest('.card'), sum = d.querySelector('summary'), body = sum.nextElementSibling, row = el.parentElement;
    const x = Object.assign(document.createElement('button'), { type: 'button', className: 'fold-x', textContent: '\u00d7' });
    x.setAttribute('aria-label', label);
    el.append(x);
    sum.setAttribute('aria-expanded', 'false');
    // runs the morph, or just ends it under reduced motion
    const morph = (from, to, done, pic) => {
      if (still.matches) return done();
      el.style.overflow = 'hidden';
      cur.anim = el.animate([from, to], { duration: MS, easing: EASE });
      if (pic) cur.picAnim = pic.animate(pic.tf, { duration: MS, easing: EASE });   // the photo only scales and moves, its box ratio never changes
      cur.anim.onfinish = done;
    };
    const open = () => {
      const slot = { left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight };
      const radius = getComputedStyle(el).borderTopLeftRadius, ph = document.createElement('div');
      const pic = el.querySelector(':scope > img'), er = el.getBoundingClientRect(), pr = pic && pic.getBoundingClientRect();
      ph.style.height = slot.height + 'px';
      el.before(ph);
      row.dataset.lift = '';
      d.open = true;
      el.classList.add('lifted');
      const wide = !narrow.matches;   // one card per line: the panel keeps the card's own width
      Object.assign(el.style, { left: (wide ? 0 : slot.left) + 'px', top: slot.top + 'px', width: (wide ? row.clientWidth : slot.width) + 'px', height: 'auto' });
      const to = now(el);
      let shrunk = 'none';   // the photo's transform that puts it back over its closed spot (relative to the panel box)
      if (pic) {
        const eo = el.getBoundingClientRect(), po = pic.getBoundingClientRect();
        shrunk = `translate(${(pr.left - er.left) - (po.left - eo.left)}px, ${(pr.top - er.top) - (po.top - eo.top)}px) scale(${pr.width / po.width})`;
      }
      const shut = row.getBoundingClientRect().height, wideH = Math.max(shut, slot.top + parseFloat(to.height));   // the row's closed and open heights
      const grow = (from, end) => { row.style.height = end + 'px'; if (!still.matches) cur.rowAnim = row.animate([{ height: from + 'px' }, { height: end + 'px' }], { duration: MS, easing: EASE }); };
      const settle = () => {
        ph.remove();
        delete row.dataset.lift;
        cur.rowAnim && cur.rowAnim.cancel();
        cur.picAnim && cur.picAnim.cancel();
        row.style.height = '';
        el.classList.remove('lifted', 'settled', 'closing');
        d.classList.remove('closing');
        el.style.cssText = '';
        d.open = false;
        cur = null;
      };
      const close = () => {
        if (cur.closing) return;
        cur.closing = true;
        const from = now(el), picNow = pic ? getComputedStyle(pic).transform : 'none', rowFrom = row.getBoundingClientRect().height;
        cur.anim && cur.anim.cancel();
        cur.rowAnim && cur.rowAnim.cancel();
        cur.picAnim && cur.picAnim.cancel();
        if (pic) pic.tf = [{ transform: picNow }, { transform: shrunk }];
        grow(rowFrom, shut);
        el.classList.add('closing');   // the glass fades back to the card's look
        d.classList.add('closing');    // the chevron turns back
        delete row.dataset.lift;       // the siblings come back
        sum.setAttribute('aria-expanded', 'false');
        sum.focus({ preventScroll: true });
        if (!still.matches) body.animate([{ opacity: 1 }, { opacity: 0 }], { duration: MS, easing: EASE });
        morph(from, frame({ left: ph.offsetLeft, top: ph.offsetTop, width: ph.offsetWidth, height: ph.offsetHeight }, radius), settle, pic);
      };
      cur = { d, el, close, settle, closing: false, anim: null, rowAnim: null };
      grow(shut, wideH);
      sum.setAttribute('aria-expanded', 'true');
      x.focus({ preventScroll: true });
      if (!still.matches) body.animate([{ opacity: 0 }, { opacity: 1 }], { duration: MS, easing: EASE });
      if (pic) pic.tf = [{ transform: shrunk }, { transform: 'none' }];
      morph(frame(slot, radius), to, () => { el.style.overflow = ''; el.classList.add('settled'); cur.anim = null; }, pic);
    };
    sum.addEventListener('click', e => {
      e.preventDefault();   // the card manages its own open state
      if (!cur) open();
      else if (cur.d === d) cur.close();
    });
    x.addEventListener('click', () => cur && cur.close());
  });
  document.addEventListener('click', e => { if (cur && !cur.el.contains(e.target)) cur.close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && cur) cur.close(); });
  // the panel's coordinates belong to one layout: when the width changes it closes at once
  addEventListener('resize', () => {
    if (cur && innerWidth !== vw) { cur.anim && cur.anim.cancel(); cur.settle(); }
    vw = innerWidth;
  });
})();

// inner pages: the top bar and the title blob are ONE glass shape. The glass, its shadow and its outline rim are drawn once in .shell
// from a path (bar pill + two concave necks + capsule) that follows the bar and the title; site.css then strips the pieces' own glass
(() => {
  const blob = document.querySelector('.blob > span'), bar = document.querySelector('.topbar');
  if (!blob) return;
  const NK = 18, CR = 22, root = document.documentElement;
  document.body.insertAdjacentHTML('afterbegin', '<div class="shell" aria-hidden="true"><div class="shell-sh"><svg><path fill="#000"/></svg></div>'
    + '<div class="shell-glass"><svg><linearGradient id="shell-rim" gradientUnits="userSpaceOnUse" x1="0" x2="0">'
    + '<stop offset="0" style="stop-color:var(--edge)"/><stop offset="1" style="stop-color:color-mix(in oklab, var(--edge) 55%, transparent)"/></linearGradient>'
    + '<path fill="none" stroke="url(#shell-rim)" stroke-width="2.4"/></svg></div></div>');   // stroke is clipped to its inner half: a 1.2px rim
  const shell = document.querySelector('.shell'), [sh, glass] = shell.children;
  let from = null, t = 1;   // while t < 1 the capsule is drawn t of the way from `from` (the previous title's capsule) to the title now on the page
  const draw = () => {
    const b = bar.getBoundingClientRect(), c = blob.getBoundingClientRect();
    const W = root.clientWidth, R = b.height / 2, y0 = b.top, y1 = b.bottom;
    let l = Math.max(c.left, b.left + R), r = Math.min(c.right, b.right - R), y2 = c.bottom;   // shortcut: a title wider than the bar's straight edge is narrowed to it
    if (t < 1) { l = from.l + (l - from.l) * t; r = from.r + (r - from.r) * t; y2 = from.y2 + (y2 - from.y2) * t; }
    const H = Math.ceil(y2 + 40), nk = Math.max(0, Math.min(NK, l - b.left - R, b.right - R - r, y2 - y1)), cr = Math.max(0, Math.min(CR, (r - l) / 2, y2 - y1 - nk));
    const d = `M${b.left + R} ${y0}H${b.right - R}A${R} ${R} 0 0 1 ${b.right} ${y0 + R}A${R} ${R} 0 0 1 ${b.right - R} ${y1}`
      + `H${r + nk}A${nk} ${nk} 0 0 0 ${r} ${y1 + nk}V${y2 - cr}A${cr} ${cr} 0 0 1 ${r - cr} ${y2}H${l + cr}A${cr} ${cr} 0 0 1 ${l} ${y2 - cr}`
      + `V${y1 + nk}A${nk} ${nk} 0 0 0 ${l - nk} ${y1}H${b.left + R}A${R} ${R} 0 0 1 ${b.left} ${y0 + R}A${R} ${R} 0 0 1 ${b.left + R} ${y0}Z`;
    shell.style.cssText = `width:${W}px;height:${H}px`;
    for (const el of [sh, glass]) el.style.cssText = `width:${W}px;height:${H}px`;
    sh.style.clipPath = `path(evenodd, "M0 0H${W}V${H}H0Z${d}")`;   // shadow only outside the shape
    glass.style.clipPath = `path("${d}")`;
    for (const svg of shell.querySelectorAll('svg')) svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    for (const p of shell.querySelectorAll('path')) p.setAttribute('d', d);
    glass.querySelector('linearGradient').setAttribute('y1', y0), glass.querySelector('linearGradient').setAttribute('y2', y0 + 14);
    shell.dataset.cap = Math.round(r - l);   // the capsule's current width (the tests read it)
    root.classList.add('shaped');
  };
  // arriving by a view transition: the capsule morphs from the previous title's (or grows out of the bar from home) over the transition's time and easing
  const morph = () => {
    const { vt, from: prev } = window.blobVT || {};
    if (!vt || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const b = bar.getBoundingClientRect(), c = blob.getBoundingClientRect(), cs = getComputedStyle(root), dur = cs.getPropertyValue('--dur-3').trim();
    const cx = (c.left + c.right) / 2;
    from = prev ? { l: Math.max(prev[0], b.left + b.height / 2), r: Math.min(prev[1], b.right - b.height / 2), y2: prev[2] } : { l: cx, r: cx, y2: b.bottom };
    t = 0;
    draw();   // the first frame of the transition shows the old capsule
    const clock = new Animation(new KeyframeEffect(null, null, { duration: parseFloat(dur) * (dur.endsWith('ms') ? 1 : 1000), easing: cs.getPropertyValue('--ease') }));
    const tick = () => {
      t = clock.playState === 'finished' ? 1 : clock.effect.getComputedTiming().progress || 0;
      draw();
      if (t < 1) requestAnimationFrame(tick);
    };
    vt.ready.then(() => { clock.play(); tick(); }, () => { t = 1; draw(); });
  };
  // pagereveal (head script in build.py) may fire before or after this script runs: undefined means not yet
  if (window.blobVT === undefined) addEventListener('pagereveal', morph); else morph();
  draw();   // the shape exists before the first frame, so a page transition captures it
  new ResizeObserver(draw).observe(blob);   // also fires at load, on resize and when the font arrives
  new ResizeObserver(draw).observe(bar);
})();
