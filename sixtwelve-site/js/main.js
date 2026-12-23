// sixtwelve — site behavior. Content lives in the arrays below.
const CONFIG = {
  email: '612creativedesign@gmail.com',
  // Inquiries are emailed to the inbox that this Web3Forms access key was created with.
  // The key is meant to be public. While it is empty, the form offers the visitor an email brief.
  inquiryEndpoint: 'https://api.web3forms.com/submit',
  inquiryKey: '0ea8e2f3-42fc-409b-8d80-51fa40619b9f',
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
root.classList.add('js');
if (reduced) root.classList.add('reduced');

/* ------------------------------------------------------------------ content */
const PROJECTS = [
  { id: 'maison', name: 'Maison Vére', cat: 'Luxury fashion', url: 'maisonvere.example', file: 'concepts/maison.html',
    desc: 'An editorial storefront for a Paris ready-to-wear house. Collections unfold like a printed lookbook, and every product page reads like a campaign spread.',
    tags: ['Art direction', 'E-commerce', 'Motion'] },
  { id: 'ostra', name: 'Ostra', cat: 'Restaurant & hospitality', url: 'ostra.example', file: 'concepts/ostra.html',
    desc: 'A coastal seafood restaurant built around one job: getting the table booked. A live menu, private dining and a two-tap reservation flow.',
    tags: ['Web design', 'Reservations', 'Mobile first'] },
  { id: 'halden', name: 'Halden & Moor', cat: 'Real estate', url: 'haldenmoor.example', file: 'concepts/halden.html',
    desc: 'A boutique property agency with search that starts from how people live, listings set like architectural monographs, and valuation requests that qualify every lead.',
    tags: ['UI/UX', 'Development', 'Lead capture'] },
  { id: 'orbiq', name: 'Orbiq', cat: 'Technology startup', url: 'orbiq.example', file: 'concepts/orbiq.html',
    desc: 'Launch site for an infrastructure startup: the product working in the hero, pricing that explains itself, and a signup path with no dead ends.',
    tags: ['Landing page', 'Product design', 'Interaction'] },
  { id: 'kiln', name: 'Kiln Supply', cat: 'E-commerce', url: 'kilnsupply.example', file: 'concepts/kiln.html',
    desc: 'A direct-to-consumer ceramics brand with fast product discovery, rich product pages and a checkout reduced to three steps.',
    tags: ['E-commerce', 'Branding', 'Conversion'] },
];

const SERVICES = [
  { n: 'Custom Website Design', c: 'Design', d: 'A site designed from a blank page around your brand, your customers and the one action you need them to take.', x: ['Art direction', 'Page design', 'Interactive prototype', 'Design system'] },
  { n: 'Website Development', c: 'Build', d: 'Hand-built, fast and accessible front ends on a CMS your team can actually use, tested on every screen size.', x: ['Webflow, Next.js or Astro', 'CMS setup', 'Animation', 'Analytics'] },
  { n: 'E-commerce Development', c: 'Build', d: 'Stores that make buying feel effortless: product discovery, rich product pages and checkout that converts.', x: ['Shopify', 'Product pages', 'Checkout optimization', 'Payments'] },
  { n: 'Website Redesigns', c: 'Design', d: 'We keep what works, rebuild what doesn\u2019t, and protect your search rankings through the move.', x: ['Site audit', 'Content migration', 'SEO redirects', 'Before/after metrics'] },
  { n: 'Landing Pages', c: 'Build', d: 'Campaign and launch pages designed to do one job extremely well, live in days rather than months.', x: ['Launch pages', 'Paid campaign pages', 'A/B variants', 'Lead capture'] },
  { n: 'UI/UX Design', c: 'Design', d: 'Research-led interface design for products, portals and booking flows, validated with real users before build.', x: ['User flows', 'Wireframes', 'Usability testing', 'Figma handoff'] },
  { n: 'Branding & Digital Identity', c: 'Design', d: 'Logo, type, color and motion systems built for screens first, so your brand looks deliberate everywhere it appears.', x: ['Logo & wordmark', 'Visual identity', 'Social templates', 'Brand guidelines'] },
  { n: 'Creative Design', c: 'Design', d: 'Campaign, social and print design that carries your brand beyond the website and keeps every piece looking like it came from the same place.', x: ['Campaign visuals', 'Social graphics', 'Print & packaging', 'Presentations'] },
  { n: 'Brand Management', c: 'Care', d: 'Ongoing care for your brand after launch, so it stays consistent across your website, social channels and marketing as you grow.', x: ['Brand consistency', 'Content direction', 'Asset library', 'Regular check-ins'] },
  { n: 'Website Optimization', c: 'Care', d: 'Speed, search and conversion tuning for an existing site, measured before and after so you can see the difference.', x: ['Core Web Vitals', 'Technical SEO', 'Conversion review', 'Accessibility'] },
  { n: 'Website Maintenance', c: 'Care', d: 'A monthly care plan: updates, backups, monitoring and small changes handled by the team who built it.', x: ['Updates & backups', 'Uptime monitoring', 'Content changes', 'Monthly report'] },
];

const STEPS = [
  { t: 'Discover', w: 'Days 1\u20132', d: 'A strategy session by call or email, a review of your current site and competitors, and clear goals for what the new site must achieve.', o: 'Project brief and sitemap' },
  { t: 'Design', w: 'Days 3\u20136', d: 'Art direction first, then every page designed in Figma. You review a clickable prototype before a line of code is written.', o: 'Interactive prototype' },
  { t: 'Build', w: 'Days 7\u201312', d: 'Development, CMS, animation and content. Tested on real devices, tuned for speed, accessibility and search.', o: 'Staging site to review' },
  { t: 'Launch & grow', w: 'By day 14', d: 'Launch, analytics and training for your team. Then we measure, refine and keep the site performing.', o: 'Live site and 30 days of support' },
];

const FAQ = [
  ['How much does a website cost?', 'Every project is quoted on scope after a short call or a few emails. Landing pages sit at the lower end, full custom sites and online stores higher. Choose a budget range in the form and we\u2019ll tell you honestly what it can achieve.'],
  ['How long does a project take?', 'Two weeks at the latest, from kickoff to launch. That covers custom websites, redesigns, online stores and landing pages. You get a dated schedule at kickoff, and we keep to it.'],
  ['Do you use templates or themes?', 'No. Every site is designed from a blank page for your business. We do build on proven tools such as Webflow, Shopify and Next.js so your site is reliable and easy to run.'],
  ['Will I be able to update the site myself?', 'Yes. We set up a content management system around how your team works and train you on it before launch. Text, images, products and blog posts are all yours to change.'],
  ['Can you redesign my existing website?', 'Yes. We audit what you have, keep what performs, and handle content migration and search redirects so you don\u2019t lose rankings in the move.'],
  ['What do you need from me to start?', 'A 30-minute call or an email with the details, access to your current site and brand files if you have them, and one decision-maker for feedback. We guide you through the rest.'],
  ['Do you offer hosting and ongoing support?', 'Every launch includes 30 days of support. After that, an optional monthly care plan covers hosting, updates, monitoring and small changes.'],
  ['Who owns the website when it\u2019s finished?', 'You do. Design files, code and content are handed over in full on final payment.'],
];

const BUDGETS = ['Under $500', '$500 \u2013 $1k', '$1k \u2013 $2.5k', '$2.5k \u2013 $5k', '$5k+'];
const TIMELINES = ['As soon as possible', '1 \u2013 3 months', '3 \u2013 6 months', 'Flexible'];
const FORM_SERVICES = ['Website design', 'Development', 'E-commerce', 'Redesign', 'Landing page', 'UI/UX', 'Branding', 'Creative design', 'Brand management', 'Optimization', 'Maintenance'];

/* ---------------------------------------------------------------- utilities */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const splitChars = (el) => {
  const text = el.textContent;
  el.textContent = '';
  const frag = document.createDocumentFragment();
  for (const word of text.split(/(\s+)/)) {
    if (/^\s+$/.test(word)) { frag.append(' '); continue; }
    const w = document.createElement('span');
    w.style.display = 'inline-block'; w.style.whiteSpace = 'nowrap';
    for (const ch of word) { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; w.append(s); }
    frag.append(w);
  }
  el.append(frag);
  return $$('.ch', el);
};

/* ------------------------------------------------------------------- render */
function renderWork() {
  $('#workList').innerHTML = PROJECTS.map((p, i) => `
    <article class="proj" data-id="${p.id}">
      <div class="proj__info rv">
        <div class="proj__idx"><span class="tag">Concept</span><span class="mono">${esc(p.cat)}</span></div>
        <h3 class="proj__name">${esc(p.name)}</h3>
        <p class="proj__desc">${esc(p.desc)}</p>
        <div class="proj__meta">${p.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        <button class="btn btn--line proj__open magnetic" type="button" data-open="${i}"><span>Explore the concept</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>
      </div>
      <div class="proj__stage" data-open="${i}" data-cursor="view" role="button" tabindex="0" aria-label="Open ${esc(p.name)} concept in the device preview">
        <div class="dev dev--desk">
          <div class="dev__bar"><i></i><i></i><i></i><span>${esc(p.url)}</span></div>
          <div class="dev__screen"><img class="dev__shot" src="img/previews/${p.id}-desk.jpg" alt="" loading="lazy" decoding="async"></div>
          <div class="proj__shade"></div>
        </div>
        <div class="dev dev--phone"><div class="dev__screen"><img class="dev__shot" src="img/previews/${p.id}-phone.jpg" alt="" loading="lazy" decoding="async"></div></div>
      </div>
    </article>`).join('');
}

function renderServices() {
  $('#svcList').innerHTML = SERVICES.map((s, i) => `
    <li>
      <button class="svc__btn" type="button" aria-expanded="false" aria-controls="svc-${i}" id="svcb-${i}">
        <span class="mono">${String(i + 1).padStart(2, '0')}</span>
        <span class="svc__name">${esc(s.n)}</span>
        <span class="svc__cat">${esc(s.c)}</span>
        <span class="svc__plus" aria-hidden="true"></span>
      </button>
      <div class="svc__panel" id="svc-${i}" role="region" aria-labelledby="svcb-${i}"><div><div class="svc__body">
        <p>${esc(s.d)}</p><ul>${s.x.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div></div></div>
    </li>`).join('');
  $$('.svc__btn').forEach((b) => b.addEventListener('click', () => {
    const li = b.parentElement, open = !li.classList.contains('is-open');
    li.classList.toggle('is-open', open);
    b.setAttribute('aria-expanded', open);
    setTimeout(() => window.ScrollTrigger?.refresh(), 600);
  }));
  $$('.svc__panel').forEach((p) => p.setAttribute('inert', ''));
  $$('.svc__btn').forEach((b) => b.addEventListener('click', () => {
    const p = b.nextElementSibling; b.getAttribute('aria-expanded') === 'true' ? p.removeAttribute('inert') : p.setAttribute('inert', '');
  }));
}

function renderSteps() {
  $('#steps').innerHTML = '<span class="steps__line" aria-hidden="true"></span>' + STEPS.map((s, i) => `
    <li class="step">
      <span class="step__n">${String(i + 1).padStart(2, '0')} \u00b7 ${esc(s.w)}</span>
      <h3>${esc(s.t)}</h3>
      <p>${esc(s.d)}</p>
      <div class="step__out"><b>You receive</b>${esc(s.o)}</div>
    </li>`).join('');
}

function renderFaq() {
  $('#faqList').innerHTML = FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
}

function renderChips() {
  const make = (id, name, items, type) => {
    const fs = $(id);
    fs.insertAdjacentHTML('beforeend', `<div class="chips__opts">${items.map((x, i) =>
      `<label><input type="${type}" name="${name}" value="${esc(x)}" id="${name}-${i}"><span>${esc(x)}</span></label>`).join('')}</div>`);
  };
  make('#f-services', 'services', FORM_SERVICES, 'checkbox');
  make('#f-budget', 'budget', BUDGETS, 'radio');
  make('#f-timeline', 'timeline', TIMELINES, 'radio');
}

/* -------------------------------------------------------------------- intro */
function runIntro() {
  const intro = $('#intro');
  // plays on every visit (click to skip); reduced-motion visitors go straight in
  if (reduced) { root.classList.add('no-intro'); return Promise.resolve(); }
  return new Promise((resolve) => {
    const clockEl = $('#introClock'), bar = $('#introBar');
    const total = 372; // 06:12 in minutes
    const dur = 1500, HOLD = 1800, t0 = performance.now();
    const step = (now) => {
      const p = clamp((now - t0) / dur, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      const m = Math.round(total * e);
      clockEl.textContent = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
      bar.style.transform = `scaleX(${e})`;
      if (p < 1) requestAnimationFrame(step);
      // hold on 06:12 for a beat before the screen opens
      else setTimeout(() => { intro.classList.add('is-done'); resolve(); setTimeout(() => intro.remove(), 1000); }, HOLD);
    };
    requestAnimationFrame(step);
    intro.addEventListener('click', () => { intro.classList.add('is-done'); resolve(); }, { once: true });
  });
}

/* -------------------------------------------------------------- hero motion */
function heroIn() {
  const g = window.gsap;
  const wm = $('[data-wordmark]');
  const chars = splitChars(wm);
  if (!g || reduced) return;
  g.from('.hero__title .line__in', { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: 0.09 });
  g.from(chars, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.035, delay: 0.1 });
  g.from(['.hero__lede', '.hero__cta'], { opacity: 0, y: 18, duration: 1, ease: 'expo.out', stagger: 0.08, delay: 0.45 });
  g.from('.hero__foot > *', { opacity: 0, duration: 1, stagger: 0.08, delay: 0.7 });
  g.from('.nav__links a, .nav__right > *', { opacity: 0, y: -10, duration: 0.8, ease: 'expo.out', stagger: 0.04, delay: 0.3 });
}

/* ----------------------------------------------------------- scroll system */
let lenis = null;
function scrollSystem() {
  const g = window.gsap, ST = window.ScrollTrigger;
  if (!g || !ST) return;
  g.registerPlugin(ST);
  if (!reduced && window.Lenis) {
    // lerp follows the wheel/trackpad closely; a long eased duration felt like input lag
    lenis = new window.Lenis({ lerp: 0.16, wheelMultiplier: 1, smoothWheel: true });
    lenis.on('scroll', ST.update);
    g.ticker.add((t) => lenis.raf(t * 1000));
    g.ticker.lagSmoothing(0);
  }
  // in-page anchors through Lenis
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = id === '#top' ? 0 : $(id);
    if (t === null) return;
    e.preventDefault();
    closeMenu();
    if (lenis) lenis.scrollTo(t, { offset: id === '#top' ? 0 : -8, duration: 1.1, easing: (x) => 1 - Math.pow(1 - x, 4) });
    else (t === 0 ? scrollTo({ top: 0 }) : t.scrollIntoView());
    if (t !== 0) { history.replaceState(null, '', id); }
  }));

  if (reduced) return;

  // Hero exit: type drifts up and fades as the next section arrives
  g.to('.hero__grid', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: true } });

  // Statement: words light up as you read
  const st = $('[data-wordlight]');
  const words = st.textContent.split(' ');
  st.innerHTML = words.map((w) => `<span class="w">${esc(w)}</span>`).join(' ');
  const ws = $$('.w', st);
  let lit = -1;
  ST.create({ trigger: st, start: 'top 78%', end: 'bottom 45%', scrub: true,
    onUpdate: (s) => { const n = Math.round(s.progress * ws.length); if (n === lit) return; lit = n; ws.forEach((w, i) => w.classList.toggle('is-lit', i < n)); } });
  g.from('.statement__meta > div', { opacity: 0, y: 30, duration: 1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.statement__meta', start: 'top 85%' } });

  // Section headings: masked rise
  $$('.h2, .contact__title').forEach((h) => {
    g.from(h, { clipPath: 'inset(0 0 100% 0)', y: 40, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
  });

  // Work: info slides, device frames parallax at different speeds
  $$('.proj').forEach((p) => {
    g.to($('.proj__info', p), { opacity: 1, y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 75%' } });
    g.from($('.dev--desk', p), { clipPath: 'inset(12% 8% 12% 8%)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 80%' } });
    g.fromTo($('.dev--phone', p), { yPercent: 18 }, { yPercent: -12, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Services rows enter as a cascade, once
  g.from('.svc > li', { opacity: 0, y: 24, duration: 0.9, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: '.svc', start: 'top 80%' } });

  // Process: the line draws itself, nodes switch on as it passes
  const steps = $$('.step');
  let stepsOn = -1;
  ST.create({ trigger: '.steps', start: 'top 70%', end: 'bottom 60%', scrub: true,
    onUpdate: (s) => {
      $('.steps__line').style.setProperty('--p', s.progress.toFixed(3));
      const on = steps.filter((el, i) => s.progress >= i / steps.length).length;
      if (on !== stepsOn) { stepsOn = on; steps.forEach((el, i) => el.classList.toggle('is-on', i < on)); }
    } });
  g.from('.step', { opacity: 0, y: 30, duration: 1, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.steps', start: 'top 80%' } });

  // Founders: portraits unmask, then the text settles
  $$('.founder').forEach((f, i) => {
    const st = { trigger: f, start: 'top 82%' };
    g.from($('.founder__img', f), { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'expo.out', delay: i * 0.1, scrollTrigger: st });
    g.from($$('h3, p', f), { opacity: 0, y: 20, duration: 1, ease: 'expo.out', stagger: 0.06, delay: 0.25 + i * 0.1, scrollTrigger: st });
  });

  // Footer wordmark rises from the floor
  g.from('.foot__mark span', { yPercent: 60, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  ST.refresh();
}

/* -------------------------------------------------------------- nav + menu */
const menu = $('#menu'), menuBtn = $('#menuBtn');
let updateDock = () => {};
function closeMenu() {
  if (menuBtn.getAttribute('aria-expanded') !== 'true') return;
  menuBtn.setAttribute('aria-expanded', 'false');
  menu.classList.remove('is-open');
  lenis?.start();
  updateDock();
  setTimeout(() => { if (menuBtn.getAttribute('aria-expanded') === 'false') menu.hidden = true; }, 600);
}
function navSetup() {
  menuBtn.addEventListener('click', () => {
    if (menuBtn.getAttribute('aria-expanded') === 'true') return closeMenu();
    menu.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
    menuBtn.setAttribute('aria-expanded', 'true');
    lenis?.stop();
    updateDock();
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeMenu(); closeViewer(); } });

  const nav = $('#nav');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    nav.classList.toggle('is-hidden', y > lastY && y > innerHeight * 0.9 && menuBtn.getAttribute('aria-expanded') !== 'true');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // floating "Book a consultation": on once the hero is behind you, off while
  // the contact band or footer is in view, or the menu or viewer is open
  const dock = $('#dock');
  const inView = new Set();
  updateDock = () => {
    const on = scrollY > innerHeight * 0.8 && !inView.size && menuBtn.getAttribute('aria-expanded') !== 'true' && viewer.hidden;
    if (dock.classList.contains('is-on') !== on) dock.classList.toggle('is-on', on);
  };
  const dockIo = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
    updateDock();
  }, { rootMargin: '0px 0px -15% 0px' });
  dockIo.observe($('#contact')); dockIo.observe($('.foot'));
  addEventListener('scroll', updateDock, { passive: true });
  updateDock();

  // active link
  const links = $$('.nav__links a');
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  // contact has no nav link, so reaching it clears the highlight
  ['work', 'services', 'process', 'about', 'faq', 'contact'].forEach((id) => io.observe($('#' + id)));

  // live clock
  const c = $('#clock');
  const tick = () => { const d = new Date(); c.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  tick(); setInterval(tick, 15000);
  $('#year').textContent = new Date().getFullYear();
}

/* ------------------------------------------------------- cursor + magnetic */
function cursorSetup() {
  if (!fine || reduced) return;
  root.classList.add('has-cursor');
  const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), label = $('.cursor__label');
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, shown = false;
  let looping = false;
  addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    if (!shown) { rx = x; ry = y; shown = true; cur.classList.add('is-on'); }
    if (!looping) { looping = true; requestAnimationFrame(loop); }
  }, { passive: true });
  document.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => cur.classList.remove('is-hidden'));
  const loop = () => {
    rx += (x - rx) * 0.22; ry += (y - ry) * 0.22;
    dot.style.transform = `translate3d(${x + 100}px,${y + 100}px,0)`;
    ring.style.transform = `translate3d(${rx + 100}px,${ry + 100}px,0)`;
    if (Math.abs(x - rx) + Math.abs(y - ry) > 0.3) requestAnimationFrame(loop);
    else looping = false;
  };
  document.addEventListener('pointerover', (e) => {
    const v = e.target.closest('[data-cursor="view"]');
    const l = e.target.closest('a, button, label, summary, input, select, textarea, [role="button"]');
    cur.classList.toggle('on-light', !!e.target.closest('.process'));
    cur.classList.toggle('is-view', !!v);
    cur.classList.toggle('is-link', !v && !!l);
    label.textContent = v ? 'Explore' : '';
  });

  $$('.magnetic').forEach((el) => {
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { el.style.transform = `translate(${dx * 0.22}px, ${dy * 0.3}px)`; });
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform .6s cubic-bezier(.23,1,.32,1)';
      el.style.transform = '';
      setTimeout(() => (el.style.transition = ''), 600);
    });
  });
}

/* ------------------------------------------- project previews: screenshots */
// The cards show screenshots of each concept, not live pages: twelve live
// pages laid out their text while you scrolled, and each one froze the page.
// The live site opens in the device viewer.
function framesSetup() {
  // hover a project: its pages scroll inside the devices
  $$('.proj__stage').forEach((st) => {
    const shots = $$('.dev__shot', st);
    const send = (to) => shots.forEach((img) => {
      const travel = Math.max(0, img.offsetHeight - img.parentElement.clientHeight);
      img.style.transform = `translate3d(0,${-Math.round(travel * to)}px,0)`;
    });
    st.addEventListener('pointerenter', () => send(0.55));
    st.addEventListener('pointerleave', () => send(0));
  });
}

/* ---------------------------------------------------------- device viewer */
const viewer = $('#viewer'), vFrame = $('#viewerFrame'), vDevice = $('#viewerDevice'), vStage = $('#viewerStage');
const DEVICES = { desktop: [1440, 900], tablet: [834, 1112], mobile: [390, 844] };
let vDev = 'desktop', lastFocus = null;
function layoutViewer() {
  const [w, h] = DEVICES[vDev];
  const sw = vStage.clientWidth - 48, sh = vStage.clientHeight - 48;
  const s = Math.min(1, sw / w, sh / h);
  vDevice.style.width = w * s + 'px';
  vDevice.style.height = h * s + 'px';
  vDevice.style.borderRadius = vDev === 'mobile' ? 36 * s + 'px' : vDev === 'tablet' ? 24 * s + 'px' : '0';
  vFrame.style.width = w + 'px'; vFrame.style.height = h + 'px';
  vFrame.style.transform = `scale(${s})`;
}
function openViewer(i) {
  const p = PROJECTS[i];
  lastFocus = document.activeElement;
  $('#viewerTitle').textContent = p.name;
  $('#viewerCat').textContent = p.cat;
  vDev = innerWidth < 700 ? 'mobile' : 'desktop';
  $$('.viewer__devices button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.device === vDev));
  vFrame.src = p.file;
  vFrame.title = `${p.name} concept website`;
  viewer.hidden = false;
  updateDock();
  layoutViewer();
  requestAnimationFrame(() => requestAnimationFrame(() => viewer.classList.add('is-open')));
  lenis?.stop();
  document.body.style.overflow = 'hidden';
  $('#viewerClose').focus();
}
function closeViewer() {
  if (viewer.hidden) return;
  viewer.classList.remove('is-open');
  lenis?.start();
  document.body.style.overflow = '';
  setTimeout(() => { viewer.hidden = true; vFrame.src = 'about:blank'; updateDock(); }, reduced ? 0 : 700);
  lastFocus?.focus?.({ preventScroll: true });
}
function viewerSetup() {
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (o) openViewer(+o.dataset.open);
  });
  document.addEventListener('keydown', (e) => {
    const o = e.target.closest?.('.proj__stage');
    if (o && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openViewer(+o.dataset.open); }
    if (!viewer.hidden && e.key === 'Tab') {
      const f = $$('button, iframe', viewer).filter((x) => x.offsetParent);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    }
  });
  $('#viewerClose').addEventListener('click', closeViewer);
  $$('.viewer__devices button').forEach((b) => b.addEventListener('click', () => {
    vDev = b.dataset.device;
    $$('.viewer__devices button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    layoutViewer();
  }));
  addEventListener('resize', () => { if (!viewer.hidden) layoutViewer(); });
}

/* ---------------------------------------------------- before/after compare */
function compareSetup() {
  const stage = $('.compare__stage'), range = $('#compareRange');
  const set = (v) => stage.style.setProperty('--pos', v + '%');
  range.addEventListener('input', () => set(range.value));
  set(range.value);
  // a short demonstration sweep when it first appears
  if (!reduced) {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      let t0 = performance.now();
      const sweep = (now) => {
        const p = Math.min(1, (now - t0) / 1800);
        const v = 50 + Math.sin(p * Math.PI * 2) * 28 * (1 - p);
        range.value = v; set(v);
        if (p < 1 && !stage.matches(':hover')) requestAnimationFrame(sweep);
      };
      setTimeout(() => requestAnimationFrame((n) => { t0 = n; sweep(n); }), 600);
    }, { threshold: 0.6 });
    io.observe(stage);
  }
}

/* ------------------------------------------------- direction selector demo */
const INDUSTRIES = {
  Fashion: { logo: 'MAISON NOIR', k: 'Autumn / Winter collection', t: 'Quiet luxury, cut with intent.', b: 'Shop the collection', hue: '#7c5a36' },
  Hospitality: { logo: 'Harbor House', k: 'Dinner from 6pm, Tuesday to Sunday', t: 'An evening worth the drive.', b: 'Book a table', hue: '#8f2a1c' },
  'Real estate': { logo: 'Ashcombe', k: 'Homes of distinction since 2004', t: 'Find the house that finds you.', b: 'View properties', hue: '#2e4a3b' },
  Technology: { logo: 'Lumen', k: 'Now in public beta', t: 'Ship infrastructure at the speed of thought.', b: 'Start free', hue: '#1d1d1f' },
  Professional: { logo: 'Carrow & Finch', k: 'Advisory for growing companies', t: 'Clear counsel for decisive moments.', b: 'Book a consultation', hue: '#22304a' },
};
const STYLES = {
  Editorial: { d: 'Serif display, generous margins and a calm, print-like rhythm. Reads as heritage and craft.', v: { bg: '#f3efe8', fg: '#16130f', df: '"Fraunces", Georgia, serif', dw: 400, dt: '-.02em', tt: 'none', r: '0px' }, ac: 'hue' },
  Minimal: { d: 'One typeface, strict grid, almost no color. Lets product and photography do the talking.', v: { bg: '#ffffff', fg: '#111111', df: 'Inter, sans-serif', dw: 500, dt: '-.045em', tt: 'none', r: '2px' }, ac: '#111111' },
  Bold: { d: 'Heavy condensed type, high contrast and one loud color. Built to be remembered from across a room.', v: { bg: '#111111', fg: '#f5f5f5', df: 'Manrope, sans-serif', dw: 800, dt: '-.05em', tt: 'uppercase', r: '0px' }, ac: '#ff5a1f' },
  Kinetic: { d: 'Type in motion, dark ground and a signal color. Feels like software from the near future.', v: { bg: '#0a0a0b', fg: '#ededed', df: '"JetBrains Mono", monospace', dw: 600, dt: '-.04em', tt: 'none', r: '999px' }, ac: '#d7ff3c' },
};
function directionsSetup() {
  const mk = (sel, name, keys, first) => {
    $(sel).insertAdjacentHTML('beforeend', `<div class="seg__opts">${keys.map((k, i) =>
      `<label><input type="radio" name="${name}" value="${esc(k)}" id="${name}-${i}" ${k === first ? 'checked' : ''}><span>${esc(k)}</span></label>`).join('')}</div>`);
  };
  mk('#dirIndustry', 'dind', Object.keys(INDUSTRIES), 'Hospitality');
  mk('#dirStyle', 'dsty', Object.keys(STYLES), 'Editorial');
  const dp = $('#dp');
  let kin = null;
  const apply = () => {
    const ind = INDUSTRIES[$('input[name=dind]:checked').value];
    const sty = STYLES[$('input[name=dsty]:checked').value];
    const s = dp.style;
    Object.entries(sty.v).forEach(([k, v]) => s.setProperty('--' + k, v));
    s.setProperty('--ac', sty.ac === 'hue' ? ind.hue : sty.ac);
    $('#dpLogo').textContent = ind.logo;
    $('#dpKicker').textContent = ind.k;
    $('#dpBtn').textContent = ind.b;
    $('#dpBtn').style.color = sty.ac === '#d7ff3c' ? '#000' : '';
    $('#dirDesc').textContent = sty.d;
    const title = $('#dpTitle');
    title.textContent = ind.t;
    const chars = splitChars(title);
    kin?.kill?.();
    const g = window.gsap;
    if (g && !reduced) {
      g.from(chars, { yPercent: 80, opacity: 0, duration: 0.7, ease: 'expo.out', stagger: 0.012 });
      g.from('.dp__art i', { scale: 0.85, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 });
      if (sty === STYLES.Kinetic) kin = g.to(chars, { y: -6, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 0.04, from: 'start' }, delay: 0.8 });
    }
  };
  $$('#dirIndustry input, #dirStyle input').forEach((i) => i.addEventListener('change', apply));
  apply();
}

/* ------------------------------------------------------- discovery quiz */
const QUIZ = [
  { q: 'What are you looking for?', k: 'need', o: [
    ['new', 'A new website', 'You don\u2019t have one, or you\u2019re starting over'],
    ['redesign', 'A redesign', 'Your current site no longer represents you'],
    ['store', 'An online store', 'You sell, or want to sell, products online'],
    ['landing', 'A launch or campaign page', 'One focused page for a product, event or offer'] ] },
  { q: 'What is the website\u2019s main job?', k: 'goal', o: [
    ['leads', 'Win inquiries and bookings', 'Turn visitors into calls, bookings and quotes'],
    ['sales', 'Sell online', 'Product discovery, checkout and repeat customers'],
    ['brand', 'Build credibility', 'Look like the leader in your market'],
    ['launch', 'Launch something new', 'Get attention and sign-ups fast'] ] },
  { q: 'Where is your brand today?', k: 'brand', o: [
    ['ready', 'Fully defined', 'Logo, colors and type are set'],
    ['partial', 'Partly there', 'A logo, but nothing consistent'],
    ['none', 'Starting fresh', 'No real identity yet'] ] },
  { q: 'When do you want to launch?', k: 'when', o: [
    ['asap', 'Within a month', 'There\u2019s a date we need to hit'],
    ['q', 'In 1 \u2013 3 months', 'Soon, but done properly'],
    ['later', '3 months or more', 'Planning ahead'],
    ['flex', 'Flexible', 'Quality matters more than speed'] ] },
];
function recommend(a) {
  const r = { services: [], name: '', weeks: 'Up to 2 weeks', why: [] };
  if (a.need === 'store' || a.goal === 'sales') { r.name = 'E-commerce build'; r.services.push('E-commerce', 'Website design'); r.why.push('Custom product pages and a short checkout'); }
  else if (a.need === 'landing' || a.goal === 'launch') { r.name = 'Launch page sprint'; r.services.push('Landing page'); r.why.push('One focused page with a single, measurable action'); }
  else if (a.need === 'redesign') { r.name = 'Signature redesign'; r.services.push('Redesign', 'Website design', 'Development'); r.why.push('Keep what performs, rebuild what doesn\u2019t, protect your rankings'); }
  else { r.name = 'Signature website'; r.services.push('Website design', 'Development'); r.why.push('A custom site designed around your best customers'); }
  if (a.goal === 'leads') r.why.push('Inquiry and booking paths on every page');
  if (a.goal === 'brand') r.why.push('Art direction and motion that set you apart');
  if (a.brand !== 'ready') { r.services.push('Branding'); r.why.push(a.brand === 'none' ? 'A digital identity built first, so the site has something to stand on' : 'A tightened identity so every page feels consistent'); }
  r.services.push('Optimization');
  r.timeline = { asap: TIMELINES[0], q: TIMELINES[1], later: TIMELINES[2], flex: TIMELINES[3] }[a.when];
  return r;
}
function quizSetup() {
  const body = $('#quizBody'), stepEl = $('#quizStep'), bar = $('#quizBar');
  const ans = {}; let i = 0;
  const show = () => {
    if (i >= QUIZ.length) return result();
    const q = QUIZ[i];
    stepEl.textContent = i + 1; bar.style.transform = `scaleX(${(i + 1) / (QUIZ.length + 1)})`;
    body.innerHTML = `<div class="q"><h3>${esc(q.q)}</h3><div class="q__opts">${q.o.map(([v, t, s]) =>
      `<button type="button" class="q__opt" data-v="${v}" aria-pressed="${ans[q.k] === v}"><b>${esc(t)}</b><span>${esc(s)}</span></button>`).join('')}</div>
      <div class="q__nav">${i ? '<button type="button" class="q__back">\u2190 Back</button>' : '<span></span>'}<span class="mono">Takes about 30 seconds</span></div></div>`;
    $$('.q__opt', body).forEach((b) => b.addEventListener('click', () => {
      ans[q.k] = b.dataset.v; $$('.q__opt', body).forEach((x) => x.setAttribute('aria-pressed', x === b));
      setTimeout(() => { i++; show(); $('.q__opt, .rec h3', body)?.focus?.({ preventScroll: true }); }, reduced ? 0 : 220);
    }));
    $('.q__back', body)?.addEventListener('click', () => { i--; show(); });
  };
  const result = () => {
    const r = recommend(ans);
    stepEl.textContent = 4; bar.style.transform = 'scaleX(1)';
    body.innerHTML = `<div class="q rec"><span class="mono">Our recommendation</span><h3 tabindex="-1">${esc(r.name)}</h3>
      <div class="rec__grid"><div><span class="mono">Typical timeline</span><b>${esc(r.weeks)}</b></div><div><span class="mono">Services</span><b>${r.services.length}</b></div><div><span class="mono">Next step</span><b>Call or email</b></div></div>
      <ul>${r.why.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
      <div class="q__nav"><button type="button" class="q__back">Start again</button><a class="btn btn--solid magnetic" href="#contact" id="quizGo"><span>Use this in my inquiry</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></a></div></div>`;
    $('.q__back', body).addEventListener('click', () => { i = 0; for (const k in ans) delete ans[k]; show(); });
    $('#quizGo').addEventListener('click', (e) => {
      e.preventDefault();
      $$('#f-services input').forEach((c) => { c.checked = r.services.includes(c.value); });
      $$('#f-timeline input').forEach((c) => { c.checked = c.value === r.timeline; });
      const d = $('#f-desc');
      if (!d.value.trim()) d.value = `Recommended: ${r.name} (${r.weeks}).\n`;
      const t = $('#contact');
      lenis ? lenis.scrollTo(t, { duration: 1.4 }) : t.scrollIntoView();
      setTimeout(() => $('#f-name').focus({ preventScroll: true }), 1400);
    });
    $('.rec h3', body).focus({ preventScroll: true });
  };
  show();
}

/* ------------------------------------------------------------ inquiry form */
function formSetup() {
  const form = $('#inquiry'), err = $('#formErr'), sent = $('#sent');
  const fieldMsg = (el, msg) => {
    const f = el.closest('.field, .chips');
    f.classList.toggle('is-bad', !!msg);
    let m = $('.field__msg', f);
    if (msg && !m) { m = document.createElement('span'); m.className = 'field__msg'; m.id = el.id + '-msg'; f.append(m); }
    if (m) m.textContent = msg || '';
    if (el.matches('input, select, textarea')) { el.setAttribute('aria-invalid', !!msg); msg ? el.setAttribute('aria-describedby', el.id + '-msg') : el.removeAttribute('aria-describedby'); }
  };
  // Counts the visitor's own sentences: the quiz's "Recommended: …" line doesn't count,
  // and a sentence needs at least three words. The last one may skip its full stop.
  const sentences = (v) => v.split('\n').filter((l) => !/^\s*Recommended:/.test(l)).join(' ')
    .split(/[.!?]+(?:\s+|$)/).filter((x) => x.trim().split(/\s+/).filter(Boolean).length >= 3).length;
  const checks = {
    'f-name': (v) => v.trim().length < 2 && 'Add your name so we know who to reply to.',
    'f-email': (v) => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && 'Enter an email address like name@business.com.',
    'f-type': (v) => !v && 'Choose the closest business type.',
    'f-desc': (v) => sentences(v) < 2 && 'Write at least two full sentences: what your business does, and what the new site should achieve.',
  };
  Object.keys(checks).forEach((id) => {
    const el = $('#' + id);
    el.addEventListener('blur', () => { if (el.value) fieldMsg(el, checks[id](el.value)); });
    el.addEventListener('input', () => { if (el.closest('.is-bad')) fieldMsg(el, checks[id](el.value)); });
  });
  $('#f-services').addEventListener('change', () => fieldMsg($('#f-services'), ''));
  const submit = $('button[type="submit"]', form), submitLabel = $('span', submit);
  let sending = false;
  // Resolves true only when the service confirms it accepted the inquiry.
  const deliver = async (payload) => {
    if (!CONFIG.inquiryKey) return false;
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 15000);
    try {
      const res = await fetch(CONFIG.inquiryEndpoint, {
        method: 'POST', signal: ctl.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: CONFIG.inquiryKey, ...payload }),
      });
      const out = await res.json();
      return res.ok && out.success === true;
    } catch (e) { return false; }
    finally { clearTimeout(timer); }
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    let first = null;
    for (const [id, fn] of Object.entries(checks)) {
      const el = $('#' + id), m = fn(el.value);
      fieldMsg(el, m);
      if (m && !first) first = el;
    }
    const svcs = $$('#f-services input:checked').map((c) => c.value);
    if (!svcs.length) { fieldMsg($('#f-services'), 'Pick at least one service, even if you\u2019re not sure yet.'); first = first || $('#f-services input'); }
    if (first) { err.textContent = 'A few details need attention before we can send this.'; first.focus(); return; }
    err.textContent = '';
    const data = {
      Name: $('#f-name').value.trim(), Email: $('#f-email').value.trim(), Business: $('#f-company').value.trim() || '\u2014',
      Type: $('#f-type').value, Services: svcs.join(', '),
      Budget: $('#f-budget input:checked')?.value || 'Not sure yet', Timeline: $('#f-timeline input:checked')?.value || 'Not sure yet',
    };
    const brief = Object.entries(data).map(([k, v]) => `${k.padEnd(10)}${v}`).join('\n') + `\n\nProject\n${$('#f-desc').value.trim()}`;
    const subject = 'Project inquiry \u2014 ' + (data.Business !== '\u2014' ? data.Business : data.Name);
    sending = true; submit.setAttribute('aria-disabled', 'true'); submitLabel.textContent = 'Sending\u2026';
    const ok = await deliver({
      name: data.Name, email: data.Email, Business: data.Business, 'Business type': data.Type, Services: data.Services,
      Budget: data.Budget, Timeline: data.Timeline, Project: $('#f-desc').value.trim(),
      subject, from_name: 'sixtwelve website', replyto: data.Email, botcheck: $('#f-website').value,
    });
    sending = false; submit.removeAttribute('aria-disabled'); submitLabel.textContent = 'Send inquiry';
    const firstName = data.Name.split(' ')[0];
    $('#sentBrief').textContent = brief;
    $('#sentTitle').textContent = ok ? 'Your inquiry is in.' : 'One more step.';
    $('#sentMsg').textContent = ok
      ? `Thanks, ${firstName}. We\u2019ll reply to ${data.Email} within one business day. Here\u2019s a copy of what you sent.`
      : `Thanks, ${firstName}. We couldn\u2019t confirm that your inquiry was sent. Email this brief to ${CONFIG.email} and we\u2019ll reply within one business day. If the email button doesn\u2019t open your mail app, copy the brief and paste it into an email.`;
    $('#sentMail').hidden = ok;
    $('#sentMail').href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
    $('#sentReset span').textContent = ok ? 'Send another' : 'Edit and try again';
    if (ok) form.reset();
    form.hidden = true; sent.hidden = false; sent.focus();
  });
  $('#sentCopy').addEventListener('click', async () => {
    const b = $('#sentCopy span');
    try { await navigator.clipboard.writeText($('#sentBrief').textContent); b.textContent = 'Copied'; }
    catch (e) { b.textContent = 'Select the text above to copy'; }
    setTimeout(() => (b.textContent = 'Copy brief'), 2400);
  });
  $('#sentReset').addEventListener('click', () => { sent.hidden = true; form.hidden = false; $('#f-name').focus(); });
}

/* ----------------------------------------------------- line-wave pattern */
function waveSetup() {
  const c = $('#wave'); if (!c) return;
  const ctx = c.getContext('2d');
  let W = 0, H = 0, dpr = 1, t = 0, on = false, raf = 0;
  const size = () => { dpr = Math.min(2, devicePixelRatio); W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(); };
  // Each dot's opacity never changes, only its position. Dots are grouped into
  // 16 opacity bands so a frame is 16 fills instead of ~6,700 colour changes.
  const BANDS = 16;
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const lines = W < 700 ? 34 : 56, pts = W < 700 ? 70 : 120;
    const paths = Array.from({ length: BANDS }, () => new Path2D());
    for (let i = 0; i < lines; i++) {
      const f = i / lines, lineA = 0.18 + 0.5 * Math.sin(f * Math.PI);
      const yb = H * (0.05 + f * 0.9) + Math.cos(f * 6 + t * 0.6) * 20;
      for (let j = 0; j < pts; j++) {
        const u = j / (pts - 1);
        const a = Math.pow(u, 1.6) * lineA;
        const b = Math.round(a * (BANDS - 1) / 0.68);
        if (b <= 0) continue;
        const x = W * (0.35 + u * 0.75) + Math.sin(u * 3 + f * 4 + t * 0.4) * 30;
        const y = yb + Math.sin(u * 5.2 + f * 2.4 + t) * 60 * u;
        paths[Math.min(BANDS - 1, b)].rect(x, y, 1.3, 1.3);
      }
    }
    for (let b = 1; b < BANDS; b++) {
      ctx.fillStyle = `rgba(245,245,245,${(b * 0.68 / (BANDS - 1)).toFixed(3)})`;
      ctx.fill(paths[b]);
    }
  };
  const loop = () => { t += 0.008; draw(); raf = requestAnimationFrame(loop); };
  new ResizeObserver(size).observe(c);
  if (reduced) return;
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; loop(); } else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf); } }).observe(c);
}

/* ------------------------------------------------------------------- boot */
renderWork(); renderServices(); renderSteps(); renderFaq(); renderChips();
$$('[data-email]').forEach((a) => { a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; });
navSetup(); viewerSetup(); framesSetup(); compareSetup(); quizSetup(); formSetup(); waveSetup();

const ready = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
const libs = new Promise((r) => (window.gsap ? r() : addEventListener('DOMContentLoaded', r, { once: true })));

libs.then(async () => {
  directionsSetup();
  cursorSetup();
  scrollSystem();
  await runIntro();
  heroIn();
});

// WebGL after first paint, so the headline is never waiting on it
ready.then(() => {
  const host = $('#gl');
  const go = () => import('./hero-gl.js').then(({ initHero }) => {
    const h = initHero(host, { reduced });
    if (h) root.classList.add('gl-ready');
  }).catch(() => {});
  'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 800 }) : setTimeout(go, 200);
});
