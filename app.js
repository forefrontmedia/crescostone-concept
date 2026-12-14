(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- mobile menu ---------- */
  const mb = $('.menu-btn');
  mb.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    mb.setAttribute('aria-expanded', open);
  });
  $$('.nav a').forEach(a => a.addEventListener('click', () => {
    document.body.classList.remove('menu-open'); mb.setAttribute('aria-expanded', false);
  }));

  /* ---------- projects ---------- */
  const projects = [
    {
      id: 'alley', badge: 'Decorative · Commercial', title: 'Historic Downtown Knoxville Stamped Alleyway',
      loc: 'Downtown Knoxville', date: 'Aug 2026',
      blurb: 'Two feet of buried brick, asphalt and concrete removed and replaced with red herringbone stamped concrete near the Oarsman sculpture.',
      imgs: ['alley-herringbone', 'alley-closeup', 'alley-stamping', 'alley-demo'],
      body: [
        'Working for a long-standing commercial client near South Gay Street and Church Avenue, our crew turned deteriorated alleyways into red, herringbone brick-pattern stamped concrete with a custom antiqued finish that fits the surrounding historic architecture.',
        'The hardest part was underground. Decades of brick, asphalt and very hard concrete had been layered four to five deep, close to two feet in places. Removing it took heavy equipment and careful work around neighboring buildings, utilities and pedestrians.'
      ],
      spec: [['Scope', 'Demolition, excavation, grading, base prep, decorative placement, stamping, antiquing'], ['Pattern', 'Herringbone brick, brick-red with custom antiquing'], ['Demo depth', '4–5 layers, up to ~2 ft'], ['Completed', 'August 2026']]
    },
    {
      id: 'fire', badge: 'Municipal · Turnkey', title: 'Centerview Fire Department Garage Addition',
      loc: 'Bybee / Newport, Cocke Co.', date: '60 × 40 ft',
      blurb: 'A 2,400 sq ft, four-bay addition for our hometown fire department, built in-house from excavation through masonry.',
      imgs: ['fire-complete', 'fire-slab', 'fire-footers'],
      body: [
        'Centerview needed room for more apparatus. Crescostone added four tall garage bays to the existing three-bay station as a turnkey, in-house build.',
        'This one was personal. Centerview and Bybee are our hometown roots, and it was an honor to be trusted with a building that serves the people we grew up with.'
      ],
      spec: [['Size', '60 × 40 ft (≈2,400 sq ft), four new bays'], ['Scope', 'Site prep, excavation, grading, drainage, footings, slab, vapor barrier, CMU masonry, lintels'], ['Delivery', 'Turnkey, in-house'], ['Location', 'Centerview / Bybee, Cocke County']]
    },
    {
      id: 'oreilly', badge: 'Commercial · 11 years later', title: "O'Reilly Auto Parts Parking Lot",
      loc: 'Morristown, Hamblen Co.', date: '2015 → 2026',
      blurb: 'A full parking lot and curbs poured at night in phases so the store never closed. We went back in 2026 to photograph it.',
      imgs: ['oreilly-2026', 'oreilly-2026b'],
      body: [
        "We built the entire lot and curbing in November 2015 with a thicker reinforced slab. To keep the store open, most of the work happened at night in sections, with customers parking in one area while we poured another.",
        'In November 2026 we returned to photograph the same lot after more than a decade of daily commercial traffic. That is the clearest proof we have of how our work holds up.'
      ],
      spec: [['Scope', 'Complete parking lot and curbs with a thicker reinforced slab'], ['Schedule', 'Nighttime, phased construction'], ['Built', 'November 2015'], ['Revisited', 'November 2026']]
    },
    {
      id: 'bww', badge: 'Commercial · New build', title: 'Buffalo Wild Wings Restaurant Construction',
      loc: 'Sevierville, Sevier Co.', date: 'Subcontract',
      blurb: 'Concrete subcontractor from foundation and anchor bolts through sidewalks, curbs, flumes and ADA ramps.',
      imgs: ['bww-scope', 'bww-ada'],
      body: [
        "Crescostone was on site from the start for the project's general contractor. We built the restaurant foundation and set structural anchor bolts to the drawings.",
        'As construction moved along, we completed the sidewalks, curbs, drainage work, accessible ramps and truncated-dome warning surfaces in phases alongside the other trades. It was one of several Buffalo Wild Wings builds we completed in the region.'
      ],
      spec: [['Client', 'Commercial general contractor'], ['Scope', 'Foundation, anchor bolts, sidewalks, curbs, flumes, ADA ramps, truncated domes'], ['Approach', 'Phased, coordinated with the GC schedule']]
    },
    {
      id: 'drive', badge: 'Residential · Decorative', title: 'Stone-Stamped Driveway & Walkway',
      loc: 'Strawberry Plains', date: '2026',
      blurb: 'Ashlar cut-stone stamp with a dark gray antiqued release. We tore out and re-poured one section that missed our standard.',
      imgs: ['sp-drive2', 'sp-drive1', 'sp-drive3'],
      body: [
        "The homeowner, a longtime acquaintance and local business owner, wanted a decorative driveway but worried about how cracks would look. We talked honestly about what concrete does, and she chose a stone pattern whose irregular joints make minor cracks far less noticeable.",
        "One section didn't meet our finishing standard, so we removed it and poured it again."
      ],
      spec: [['Pattern', 'Ashlar cut-stone stamp'], ['Finish', 'Dark gray release agent, antiqued stone look'], ['Also', 'Connecting decorative walkway'], ['QC', 'Sub-standard section removed and replaced']]
    },
    {
      id: 'brick', badge: 'Structural · Masonry', title: 'Structural Brick Wall & Carport Rebuild',
      loc: 'Morristown, Hamblen Co.', date: 'Sep–Oct 2023',
      blurb: 'A collapsing wall under an elevated carport was rebuilt using hand-cleaned original brick that is no longer manufactured.',
      imgs: ['brick-after', 'brick-before', 'carport', 'thanks'],
      body: [
        'The masonry wall holding up this carport was failing and put the roof, and possibly the house, at risk. We braced the structure, removed the failed material, rebuilt the wall with CMU block backing, and replaced the carport slab with new drainage.',
        "Rather than use mismatched new brick, we cleaned and reused the home's original brick one piece at a time. The homeowners sent us a thank-you card when the job was done."
      ],
      spec: [['Masonry', 'CMU backing and rebuilt exterior brick wall'], ['Brick', 'Original discontinued brick, salvaged and reused'], ['Concrete', 'Carport slab replaced and graded to a new grated drain'], ['Completed', 'October 2023']]
    }
  ];

  const list = $('#projList');
  list.innerHTML = projects.map((p, i) => `
    <button class="proj rv ${['', 'd1', 'd2'][i % 3]}" data-p="${p.id}">
      <div class="ph"><img src="img/${p.imgs[0]}.jpg" alt="${p.title}" loading="lazy"><span class="badge">${p.badge}</span></div>
      <div class="body">
        <div class="meta mono"><span>${p.loc}</span><span>${p.date}</span></div>
        <h3>${p.title}</h3>
        <p>${p.blurb}</p>
        <span class="more">View project ${arrow}</span>
      </div>
    </button>`).join('');

  const dlg = $('#pd');
  const openProject = id => {
    const p = projects.find(x => x.id === id);
    $('#pdMeta').textContent = `${p.badge} · ${p.loc}`;
    $('#pdTitle').textContent = p.title;
    $('#pdBody').innerHTML = p.body.map(t => `<p>${t}</p>`).join('');
    $('#pdSpec').innerHTML = p.spec.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    const main = $('#pdMain');
    const setMain = (src, btn) => {
      main.src = `img/${src}.jpg`; main.alt = p.title;
      $$('#pdThumbs button').forEach(b => b.classList.toggle('on', b === btn));
    };
    $('#pdThumbs').innerHTML = p.imgs.map(s => `<button aria-label="Show photo"><img src="img/${s}.jpg" alt=""></button>`).join('');
    $$('#pdThumbs button').forEach((b, i) => b.addEventListener('click', () => setMain(p.imgs[i], b)));
    setMain(p.imgs[0], $('#pdThumbs button'));
    dlg.showModal();
  };
  list.addEventListener('click', e => { const b = e.target.closest('.proj'); if (b) openProject(b.dataset.p); });
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
  });

  /* ---------- before / after ---------- */
  const ba = $('#ba'), baIn = $('#ba input');
  const setPos = v => ba.style.setProperty('--pos', v + '%');
  baIn.addEventListener('input', () => setPos(baIn.value));
  $$('.ba-tab').forEach(t => t.addEventListener('click', () => {
    $$('.ba-tab').forEach(x => { x.classList.toggle('on', x === t); x.setAttribute('aria-selected', x === t); });
    $('#baBefore').src = t.dataset.b; $('#baAfter').src = t.dataset.a;
    baIn.value = 50; setPos(50);
  }));
  // gentle hint animation once visible
  let hinted = false;
  const hint = () => {
    if (hinted || matchMedia('(prefers-reduced-motion: reduce)').matches) return; hinted = true;
    const seq = [50, 28, 72, 50]; let i = 0;
    const step = () => {
      if (i >= seq.length - 1) return;
      const from = seq[i], to = seq[i + 1], t0 = performance.now();
      const tick = now => {
        const k = Math.min(1, (now - t0) / 700), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const v = from + (to - from) * e; setPos(v); baIn.value = v;
        if (k < 1) requestAnimationFrame(tick); else { i++; step(); }
      };
      requestAnimationFrame(tick);
    };
    step();
  };

  /* ---------- finishes ---------- */
  const finishes = [
    ['swatch-slate', 'Gray slate', "Slate texture with a matte sealer. It's understated, slip-conscious, and good for pool decks and patios."],
    ['swatch-redstone', 'Red stone', 'A red stone stamp with a medium-gloss sealer for warm, rich color.'],
    ['swatch-graystone', 'Gray-black stone', 'Cut-stone pattern with dark release. Its irregular joints help minor cracks blend in.'],
    ['swatch-brick', 'Brick stamp', 'A red-brown brick pattern that works for borders, walkways and historic settings.'],
    ['swatch-wood', 'Wood plank', 'A wood-grain stamp that looks like a deck without the rot or splinters.'],
    ['swatch-brownblack', 'Brown-black stamp', 'Layered brown and black tones with strong contrast. A statement finish.'],
    ['swatch-aggregate', 'Exposed aggregate', 'A pebble finish with a lot of texture and grip that holds up to heavy use.'],
    ['deco-closeup', 'Custom stain', 'Hand-applied stain with color variation, sealed to a high gloss.']
  ];
  const sw = $('#swatches'), fImg = $('#finImg');
  sw.innerHTML = finishes.map((f, i) => `<button class="sw${i ? '' : ' on'}" data-i="${i}" aria-label="${f[1]}"><img src="img/${f[0]}.jpg" alt="" loading="lazy"><span>${f[1]}</span></button>`).join('');
  sw.addEventListener('click', e => {
    const b = e.target.closest('.sw'); if (!b) return;
    const f = finishes[b.dataset.i];
    $$('.sw').forEach(x => x.classList.toggle('on', x === b));
    fImg.style.opacity = 0;
    setTimeout(() => { fImg.src = `img/${f[0]}.jpg`; $('#finName').textContent = f[1]; $('#finDesc').textContent = f[2]; fImg.onload = () => fImg.style.opacity = 1; }, 220);
  });

  /* ---------- map ---------- */
  const towns = [
    ['Knoxville', -83.92, 35.96, 1, 1], ['Oak Ridge', -84.27, 36.01], ['Maryville', -83.97, 35.76], ['Farragut', -84.15, 35.88],
    ['Louisville', -84.04, 35.82], ['Sevierville', -83.56, 35.87, 1], ['Gatlinburg', -83.51, 35.71], ['Seymour', -83.72, 35.89],
    ['Kodak', -83.62, 35.97], ['Strawberry Plains', -83.68, 36.05, 0, 1], ['Jefferson City', -83.49, 36.12, 1], ['Dandridge', -83.41, 36.02],
    ['Morristown', -83.29, 36.21, 1], ['Rutledge', -83.51, 36.28], ['Newport', -83.19, 35.97, 1]
  ];
  const X = lon => 30 + (lon + 84.35) / 1.25 * 540, Y = lat => 30 + (36.32 - lat) / 0.66 * 360;
  const left = new Set(['Oak Ridge', 'Farragut', 'Louisville', 'Maryville', 'Kodak', 'Dandridge']);
  $('#pins').innerHTML = towns.map(([n, lo, la, major, office]) => {
    const x = X(lo).toFixed(1), y = Y(la).toFixed(1), anchor = left.has(n) ? 'end' : 'start', dx = left.has(n) ? -11 : 11;
    return `<g class="pin${major ? ' major' : ''}${office ? ' office' : ''}" data-town="${n}"><circle class="pulse" cx="${x}" cy="${y}" r="6"/><circle class="c" cx="${x}" cy="${y}" r="${major ? 6 : 4}"/><text x="${+x + dx}" y="${+y + 4}" text-anchor="${anchor}">${n}</text></g>`;
  }).join('');
  const hot = n => {
    $$('.pin').forEach(p => p.classList.toggle('hot', p.dataset.town === n));
    $$('.town').forEach(t => t.classList.toggle('hot', t.dataset.town === n));
  };
  $$('.town').forEach(t => { t.addEventListener('mouseenter', () => hot(t.dataset.town)); t.addEventListener('mouseleave', () => hot(null)); });
  $$('.pin').forEach(p => { p.addEventListener('mouseenter', () => hot(p.dataset.town)); p.addEventListener('mouseleave', () => hot(null)); });

  /* ---------- estimate form ---------- */
  const svcSets = {
    Residential: ['Driveway', 'Patio / outdoor living', 'Walkways & steps', 'Pool deck', 'Fire pit / seating', 'Stamped / decorative', 'Foundation / slab', 'Retaining wall', 'Masonry', 'Drainage', 'Repair'],
    Commercial: ['Foundations', 'Parking lot', 'Curbs & sidewalks', 'ADA ramps', 'Retaining walls', 'Loading docks', 'Trenches / pits', 'Flumes & culverts', 'Structural repair']
  };
  let ptype = 'Residential'; const picked = new Set();
  const renderChips = () => {
    $('#chips').innerHTML = svcSets[ptype].map(s => `<button type="button" class="chip${picked.has(s) ? ' on' : ''}">${s}</button>`).join('');
  };
  renderChips();
  $('#chips').addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    picked.has(c.textContent) ? picked.delete(c.textContent) : picked.add(c.textContent);
    c.classList.toggle('on');
  });
  $$('.seg button').forEach(b => b.addEventListener('click', () => {
    ptype = b.dataset.type; picked.clear();
    $$('.seg button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
    renderChips();
  }));
  // service cards preselect a chip
  $$('.svc[data-svc]').forEach(a => a.addEventListener('click', () => {
    const map = { 'Decorative concrete': 'Stamped / decorative', 'Architectural concrete': 'Fire pit / seating', 'Driveways': 'Driveway', 'Masonry': 'Masonry', 'Residential concrete': 'Drainage' };
    if (a.dataset.svc === 'Commercial concrete') { $('.seg [data-type="Commercial"]').click(); return; }
    if (map[a.dataset.svc]) { if (ptype !== 'Residential') $('.seg [data-type="Residential"]').click(); picked.add(map[a.dataset.svc]); renderChips(); }
  }));
  $('#estForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f));
    if (!d.name || !d.email) { (d.name ? f.email : f.name).focus(); f.reportValidity(); return; }
    const body = `Name: ${d.name}\nPhone: ${d.phone || '-'}\nEmail: ${d.email}\nTown: ${d.town || '-'}\nProperty: ${ptype}\nServices: ${[...picked].join(', ') || '-'}\n\n${d.msg || ''}`;
    location.href = `mailto:office@crescostone.com?subject=${encodeURIComponent('Estimate request: ' + ptype + (d.town ? ' – ' + d.town : ''))}&body=${encodeURIComponent(body)}`;
    f.classList.add('sent');
  });

  /* ---------- reveal & triggers ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    if (en.target === ba) hint();
    io.unobserve(en.target);
  }), { threshold: .18, rootMargin: '0px 0px -40px 0px' });
  $$('.rv, #xsec, #steps, #tl').forEach(el => io.observe(el));

  /* ---------- mobile call bar ---------- */
  const cb = $('#callbar'), est = $('#estimate');
  const onScroll = () => {
    const r = est.getBoundingClientRect();
    cb.classList.toggle('show', scrollY > 600 && !(r.top < innerHeight && r.bottom > 0));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  $('#yr').textContent = new Date().getFullYear();
})();
