/* HandyMen · handymen.ph · interactions */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof gsap !== 'undefined';
  if (hasGsap && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const peso = (n, d = 2) => '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: d, maximumFractionDigits: d });

  /* Service categories (from the app's live category list) */
  const CATS = ["Aircon Cleaning","Aircon Technician","Auto Mechanic","Boat Technician","Carpentry","Cellphone Technician","Computer Technician","Cook","Dish Washer","Dog Walking","Driver","Electric Fan Technician","Electrician","Encoder","Foreman","Gardening","Generator Set Technician","Graphic Designer","Helper","House Cleaner","House Helper","IT Support","Laborer","Laundry Washing","Lineman","Locksmith","Masonry","Massage Therapist","Painter","Personal Assistant","Plumber","Printer Technician","Pump Technician","Sewer","Solar Panel Technician","Steelman","TV Technician","Welder","Wi-Fi Technician"];

  /* Nav + tape-measure progress */
  const nav = $('.nav'), fill = $('.tape-fill');
  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    fill.style.transform = `scaleX(${p})`;
    nav.classList.toggle('scrolled', h.scrollTop > 30);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Hero intro */
  if (hasGsap && !reduce) {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.mega .word', { yPercent: 115, rotate: 4, duration: 1.2, stagger: .08 })
      .to('.mega .hl', { '--u': 1, duration: .8, ease: 'power3.inOut' }, '-=.5')
      .from('.kicker', { y: 20, opacity: 0, duration: .8 }, 0.2)
      .from('.lede, .hero-cta, .hero-proof li', { y: 30, opacity: 0, duration: 1, stagger: .08 }, '-=.9')
      .from('.hero-stage .phone', { y: 120, rotateY: -40, opacity: 0, duration: 1.6 }, 0.25)
      .from('.ticket', { scale: .4, opacity: 0, duration: 1, stagger: .14, ease: 'back.out(1.8)' }, '-=1.1')
      .from('.stamp', { scale: 0, rotate: -180, duration: 1.2, ease: 'back.out(1.4)' }, '-=1');
    gsap.to('.t1', { y: -14, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.t2', { y: 12, duration: 3.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.t3', { y: -10, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  } else { $('.mega .hl').style.setProperty('--u', 1); }

  /* Rotating problem word */
  const swaps = ['leaking sink', 'dead outlet', 'warm aircon', 'stuck door lock', 'slow Wi-Fi', 'broken pump', 'peeling wall'];
  const sw = $('.swap-word'); let si = 0;
  setInterval(() => {
    si = (si + 1) % swaps.length;
    if (hasGsap && !reduce) {
      gsap.to(sw, { yPercent: -100, opacity: 0, duration: .35, ease: 'power2.in', onComplete: () => {
        sw.textContent = swaps[si];
        gsap.fromTo(sw, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .5, ease: 'back.out(2)' });
      }});
    } else sw.textContent = swaps[si];
  }, 2400);

  /* Hero parallax tilt */
  const stage = $('.hero-stage');
  if (stage && !reduce && matchMedia('(pointer:fine)').matches) {
    const layers = $$('[data-depth]', stage);
    addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      layers.forEach(l => {
        const d = +l.dataset.depth;
        const base = l.classList.contains('tilt') ? 'rotateY(-14deg) rotateX(6deg) rotateZ(2deg) ' : '';
        l.style.transform = `${base}translate3d(${x * d * 18}px, ${y * d * 18}px, 0)` + (l.classList.contains('tilt') ? ` rotateY(${x * 16}deg) rotateX(${-y * 12}deg)` : '');
      });
    }, { passive: true });
  }

  /* Hazard marquee, speeds up with scroll velocity */
  const track = $('#marquee');
  const items = CATS.map((c, i) => `<span>${c}</span><span class="sep">✦</span>`).join('');
  track.innerHTML = items + items;
  if (!reduce) {
    let x = 0, v = 1, last = scrollY;
    const tick = () => {
      const dy = scrollY - last; last = scrollY;
      v += ((1 + Math.min(Math.abs(dy) * .25, 8)) * Math.sign(dy || 1) - v) * .08;
      x -= v * 1.2;
      const w = track.scrollWidth / 2;
      if (x <= -w) x += w; if (x > 0) x -= w;
      track.style.transform = `translateX(${x}px)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* How it works: steps drive the sticky phone + tracker */
  const steps = $$('.step'), a = $('.swap-a'), b = $('.swap-b'), trk = $('.tracker-fill'), labels = $$('.tracker li');
  let front = a, back = b, current = -1;
  const show = i => {
    if (i === current) return; current = i;
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    labels.forEach((l, k) => l.classList.toggle('on', k <= i));
    trk.style.transform = `scaleX(${(i + 1) / 4})`;
    const src = steps[i].dataset.shot;
    if (front.getAttribute('src') === src) return;
    back.src = src;
    if (hasGsap && !reduce) {
      gsap.fromTo(back, { opacity: 0, scale: 1.06, filter: 'blur(6px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .6, ease: 'power3.out' });
      gsap.to(front, { opacity: 0, duration: .5 });
    } else { back.style.opacity = 1; front.style.opacity = 0; }
    [front, back] = [back, front];
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) show(steps.indexOf(e.target)); }), { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach(s => io.observe(s)); show(0);

  /* Two-sides segmented control (same as the app's login switch) */
  const seg = $('.seg');
  $$('.seg-btn').forEach(btn => btn.addEventListener('click', () => {
    const side = btn.dataset.side;
    seg.dataset.side = side;
    $$('.seg-btn').forEach(x => { const on = x === btn; x.classList.toggle('active', on); x.setAttribute('aria-selected', on); x.textContent = (on ? '✓ ' : '') + x.textContent.replace(/^✓ /, ''); });
    $$('.side-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === side));
    if (hasGsap && !reduce) gsap.from(`.side-panel[data-panel="${side}"] .checks li`, { y: 30, opacity: 0, stagger: .07, duration: .6, ease: 'power3.out' });
  }));

  /* Tool spotlight */
  $$('.tool').forEach(t => t.addEventListener('pointermove', e => {
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    t.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  /* Counter */
  const cnt = $('.count');
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (!e.isIntersecting) return; o.disconnect();
    const to = +cnt.dataset.to;
    if (hasGsap && !reduce) { const s = { v: 0 }; gsap.to(s, { v: to, duration: 1.8, ease: 'power3.out', onUpdate: () => cnt.textContent = Math.round(s.v) }); }
    else cnt.textContent = to;
  }), { threshold: .6 }).observe(cnt);

  /* Earnings calculator */
  const FEE = 0.05; // HandyMen service fee per completed job
  const price = $('#price'), jobs = $('#jobs'), days = $('#days');
  const out = { price: $('#o-price'), jobs: $('#o-jobs'), days: $('#o-days') };
  const r = { count: $('#r-count'), gross: $('#r-gross'), fee: $('#r-fee'), net: $('#r-net'), daily: $('#r-daily') };
  const shown = { count: 0, gross: 0, fee: 0, net: 0, daily: 0 };
  const receipt = $('#receipt');
  const paint = () => {
    r.count.textContent = Math.round(shown.count);
    r.gross.textContent = peso(shown.gross);
    r.fee.textContent = '−' + peso(shown.fee);
    r.net.textContent = peso(shown.net);
    r.daily.textContent = peso(shown.daily);
  };
  const setFill = el => el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%');
  const calc = (animate = true) => {
    const p = +price.value, j = +jobs.value, d = +days.value;
    out.price.textContent = peso(p, 0); out.jobs.textContent = j; out.days.textContent = d;
    [price, jobs, days].forEach(setFill);
    const count = j * d, gross = p * count, fee = Math.round(gross * FEE * 100) / 100, net = gross - fee;
    const target = { count, gross, fee, net, daily: net / d };
    if (hasGsap && animate && !reduce) {
      gsap.to(shown, { ...target, duration: .6, ease: 'power2.out', onUpdate: paint, overwrite: true });
      receipt.classList.remove('bump'); void receipt.offsetWidth; receipt.classList.add('bump');
    } else { Object.assign(shown, target); paint(); }
  };
  [price, jobs, days].forEach(el => el.addEventListener('input', () => calc()));
  calc(false);

  /* Receipt prints in when it scrolls into view */
  if (hasGsap && !reduce) {
    gsap.from(receipt, { clipPath: 'inset(0 0 100% 0)', y: -40, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: receipt, start: 'top 80%' } });
  }

  /* Screens reel: drag with inertia + slow auto drift */
  const reel = $('#reel'), rt = $('.reel-track');
  let rx = 0, vx = 0, dragging = false, sx = 0, lastX = 0, auto = !reduce;
  const maxX = () => Math.min(0, reel.clientWidth - rt.scrollWidth);
  reel.addEventListener('pointerdown', e => { dragging = true; auto = false; sx = e.clientX - rx; lastX = e.clientX; reel.classList.add('drag'); reel.setPointerCapture(e.pointerId); });
  reel.addEventListener('pointermove', e => { if (!dragging) return; vx = e.clientX - lastX; lastX = e.clientX; rx = e.clientX - sx; });
  const end = () => { dragging = false; reel.classList.remove('drag'); };
  reel.addEventListener('pointerup', end); reel.addEventListener('pointercancel', end);
  let dir = -1;
  const reelTick = () => {
    if (!dragging) { rx += vx; vx *= .94; if (auto) { rx += dir * .5; if (rx < maxX()) dir = 1; if (rx > 0) dir = -1; } }
    rx = Math.max(maxX() - 60, Math.min(60, rx));
    if (!dragging) { if (rx > 0) rx *= .9; if (rx < maxX()) rx = maxX() + (rx - maxX()) * .9; }
    rt.style.transform = `translateX(${rx}px)`;
    requestAnimationFrame(reelTick);
  };
  requestAnimationFrame(reelTick);

  /* Magnetic buttons */
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    $$('.magnetic').forEach(m => {
      m.addEventListener('pointermove', e => { const b = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .25}px, ${(e.clientY - b.top - b.height / 2) * .35}px)`; });
      m.addEventListener('pointerleave', () => m.style.transform = '');
    });
  }

  /* Scroll reveals */
  if (hasGsap && !reduce) {
    $$('.section-head').forEach(h => gsap.from(h.children, { y: 60, opacity: 0, duration: 1, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 82%' } }));
    gsap.from('.tool', { y: 80, opacity: 0, rotate: 2, duration: 1, stagger: .07, ease: 'expo.out', scrollTrigger: { trigger: '.toolbox', start: 'top 80%' } });
    gsap.from('.scn', { y: 80, opacity: 0, duration: 1, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.scenarios', start: 'top 85%' } });
    gsap.from('.rules li', { x: 60, opacity: 0, duration: .9, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.rules', start: 'top 80%' } });
    gsap.from('.faq details', { y: 30, opacity: 0, duration: .7, stagger: .06, ease: 'power3.out', scrollTrigger: { trigger: '.faq-list', start: 'top 85%' } });
    gsap.from('.giant span', { yPercent: 60, opacity: 0, duration: 1.2, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.cta', start: 'top 70%' } });
    gsap.from('.reel-track .phone', { y: 140, opacity: 0, rotate: 6, duration: 1.2, stagger: .06, ease: 'expo.out', scrollTrigger: { trigger: '.reel', start: 'top 85%' } });
    $$('.cta-tools span').forEach((t, i) => gsap.to(t, { y: i % 2 ? 30 : -30, rotate: i % 2 ? 20 : -20, duration: 2.4 + i * .3, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
    gsap.fromTo('.hazard', { rotate: -3 }, { rotate: 0, scale: 1.04, scrollTrigger: { trigger: '.hazard', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.blueprint', { yPercent: 25, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }
})();
