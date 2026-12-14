(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const SZ = { half: '(max-width: 860px) 100vw, 50vw', wide: '(max-width: 860px) 100vw, 60vw' };
  const im = (n, sizes = SZ.half) => `src="img/${n}-800.avif" srcset="img/${n}-800.avif 800w, img/${n}-1600.avif 1600w" sizes="${sizes}"`;
  const setIm = (el, n, sizes = SZ.half) => { el.sizes = sizes; el.srcset = `img/${n}-800.avif 800w, img/${n}-1600.avif 1600w`; el.src = `img/${n}-800.avif`; };
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  /* nav */
  const nav = $('#nav'), menu = $('.menu');
  const onScroll = () => {
    nav.classList.toggle('scrolled', scrollY > 8);
    $('#callbar').classList.toggle('show', scrollY > 600 && !nearContact());
  };
  const nearContact = () => $('#contact').getBoundingClientRect().top < innerHeight;
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('#nav-links a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

  /* projects */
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

  const byId = Object.fromEntries(projects.map(p => [p.id, p]));
  const specs = sp => `<dl class="specs">${sp.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  $('#features').innerHTML = ['alley', 'fire', 'oreilly'].map((id, i) => {
    const p = byId[id];
    return `<article class="feature rv${i % 2 ? ' flip' : ''}">
      <div class="ph"><img ${im(id === 'alley' ? p.imgs[1] : p.imgs[0], SZ.wide)} alt="${esc(p.title)}" loading="lazy"></div>
      <div>
        <span class="label">${p.badge} · ${p.loc}</span>
        <h3 class="d3">${p.title}</h3>
        <p>${p.blurb}</p>
        ${specs(p.spec.slice(0, 3))}
        <button class="more" data-p="${p.id}">View project ${arrow}</button>
      </div>
    </article>`;
  }).join('');
  $('#minor').innerHTML = ['drive', 'brick', 'bww'].slice(0, 2).map(id => {
    const p = byId[id];
    return `<button class="rv" data-p="${p.id}">
      <div class="ph"><img ${im(p.imgs[0])} alt="" loading="lazy"></div>
      <span class="label">${p.badge} · ${p.loc}</span>
      <h3 class="h">${p.title}</h3>
      <p>${p.blurb}</p>
    </button>`;
  }).join('');

  const dlg = $('#dlg'), main = $('.main', dlg), thumbs = $('.thumbs', dlg);
  let opener = null;
  const show = (p, i) => {
    setIm(main, p.imgs[i], SZ.wide); main.alt = `${p.title}, photo ${i + 1} of ${p.imgs.length}`;
    $$('button', thumbs).forEach((b, j) => b.setAttribute('aria-current', j === i));
  };
  const openProject = (id, btn) => {
    const p = byId[id]; opener = btn;
    thumbs.innerHTML = p.imgs.map((x, j) => `<button aria-label="Photo ${j + 1}"><img src="img/${x}-800.avif" alt="" loading="lazy"></button>`).join('');
    $$('button', thumbs).forEach((b, j) => b.addEventListener('click', () => show(p, j)));
    thumbs.hidden = p.imgs.length < 2;
    $('.dlg-text', dlg).innerHTML = `<span class="label">${p.badge} · ${p.loc} · ${p.date}</span>
      <h3 class="d3" id="dlg-title">${p.title}</h3>${p.body.map(t => `<p>${t}</p>`).join('')}${specs(p.spec)}
      <a class="btn btn-primary" href="#contact">Start a similar project ${arrow}</a>`;
    show(p, 0); dlg.showModal(); $('.dlg-text', dlg).scrollTop = 0;
  };
  $$('[data-p]').forEach(b => b.addEventListener('click', () => openProject(b.dataset.p, b)));
  $('.dlg-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => opener && opener.focus());
  $('.dlg-text', dlg).addEventListener('click', e => { if (e.target.closest('a[href="#contact"]')) dlg.close(); });

  /* services */
  const services = [
    ['Residential', [
      ['Driveways', 'Broom finish or decorative, poured on a compacted stone base with proper slope.', 'sp-drive1'],
      ['Patios & walkways', 'Outdoor living space, steps and paths, graded so water runs away from the house.', 'patio-after'],
      ['Stamped & decorative', 'Ashlar stone, brick, slate and wood patterns, integral color and antiquing.', 'ashlar-walk'],
      ['Pool decks', 'New decks and restoration of failing older pools other contractors pass on.', 'pooldeck-jc'],
      ['Masonry & walls', 'Brick, block and retaining walls, including matching or salvaging original brick.', 'brick-after']
    ]],
    ['Commercial', [
      ['Parking lots & curbs', 'Reinforced lots, curbs and flumes, phased or poured at night to keep you open.', 'oreilly-2026'],
      ['Foundations & slabs', 'Footings, slabs, anchor bolts and vapor barriers built to the drawings.', 'foundation'],
      ['Sidewalks & ADA ramps', 'Code-compliant ramps with truncated domes for municipalities and businesses.', 'ada-knox'],
      ['Turnkey buildings', 'Site prep through CMU masonry, as on the Centerview fire station.', 'fire-complete']
    ]]
  ];
  const prev = $('#svc-preview');
  prev.innerHTML = services.flatMap(g => g[1]).map((s, i) => `<img ${im(s[2], '40vw')} alt="" loading="lazy" class="${i ? '' : 'on'}">`).join('');
  let n = 0;
  $('#svc-list').innerHTML = services.map(([g, items]) => `<div class="svc-group"><span class="label">${g}</span>${items.map(([t, d]) =>
    `<a class="svc-row" href="#contact" data-i="${n++}"><h3 class="h">${t}</h3><p>${d}</p>${arrow}</a>`).join('')}</div>`).join('');
  const pick = i => {
    $$('img', prev).forEach((im, j) => im.classList.toggle('on', j === i));
    $$('.svc-row').forEach((r, j) => r.classList.toggle('on', j === i));
  };
  $$('.svc-row').forEach(r => ['mouseenter', 'focus'].forEach(ev => r.addEventListener(ev, () => pick(+r.dataset.i))));
  pick(0);

  /* before / after */
  const cases = [
    ['Retaining wall rebuild', 'Fountain City', 'A cracked block wall rebuilt to hold back the hillside, with drainage behind it so it is not fighting water pressure.', 'wall'],
    ['Structural brick wall', 'Morristown', "A collapsing carport wall rebuilt with the home's salvaged original brick, which is no longer made.", 'brick'],
    ['1960s pool deck', 'Maryville', 'A failing decades-old pool deck restored. Most contractors turn these jobs down.', 'pool'],
    ['Patio drainage correction', '', 'Re-sloped so water sheds away from the house instead of into it.', 'patio']
  ];
  const ba = $('#ba'), range = $('input', ba);
  range.addEventListener('input', () => ba.style.setProperty('--pos', range.value + '%'));
  $('#cases').innerHTML = cases.map((c, i) => `<li><button aria-pressed="${!i}" data-c="${i}">${c[0]}${c[1] ? ' · ' + c[1] : ''}</button></li>`).join('');
  const setCase = i => {
    const c = cases[i];
    setIm($('.before', ba), c[3] + '-before', SZ.wide); setIm($('.after', ba), c[3] + '-after', SZ.wide);
    $('.before', ba).alt = `${c[0]}, before`; $('.after', ba).alt = `${c[0]}, after`;
    $('#case-title').textContent = c[0]; $('#case-text').textContent = c[2];
    range.value = 50; ba.style.setProperty('--pos', '50%');
    $$('#cases button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  };
  $$('#cases button').forEach(b => b.addEventListener('click', () => setCase(+b.dataset.c)));
  setCase(0);

  /* form */
  const f = $('#est');
  f.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    ['name', 'phone'].forEach(k => {
      const el = f.elements[k], bad = !el.value.trim();
      el.setAttribute('aria-invalid', bad); $('#e-' + k).hidden = !bad;
      if (bad && !first) first = el;
    });
    if (first) return first.focus();
    const types = $$('input[name=type]:checked', f).map(c => c.value).join(', ') || 'Not specified';
    const body = `Name: ${f.elements.name.value}\nPhone: ${f.elements.phone.value}\nTown: ${f.elements.town.value}\nProject: ${types}\n\n${f.elements.msg.value}`;
    location.href = `mailto:office@crescostone.com?subject=${encodeURIComponent('Estimate request: ' + types)}&body=${encodeURIComponent(body)}`;
    f.classList.add('sent');
  });
  $$('input[required]', f).forEach(el => el.addEventListener('input', () => {
    if (el.value.trim()) { el.removeAttribute('aria-invalid'); $('#e-' + el.name).hidden = true; }
  }));

  /* motion: headline word rise, image wipes, hero drift */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $$('.hero h1').forEach(h => {
    let k = 0;
    const wrap = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.append(t); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = t; s.style.transitionDelay = (k++ * 0.06) + 's';
          w.append(s); frag.append(w);
        });
        n.replaceWith(frag);
      } else wrap(n);
    });
    h.setAttribute('aria-label', h.textContent);
    wrap(h); h.classList.add('split'); h.classList.remove('rv');
    requestAnimationFrame(() => requestAnimationFrame(() => h.classList.add('in')));
  });
  $$('.feature .ph, .minor .ph, .hero-img .ph, .svc-preview').forEach(p => p.classList.add('wipe', 'rv'));
  const heroImg = $('.hero-img .ph img');
  if (heroImg && !reduce) {
    let tick = false;
    addEventListener('scroll', () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => { const y = Math.min(scrollY, 900); heroImg.style.transition = "transform .15s linear"; heroImg.style.transform = `translateY(${y * 0.06}px) scale(${1.04 + y * 0.00004})`; tick = false; });
    }, { passive: true });
  }

  /* reveal */
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));
})();
