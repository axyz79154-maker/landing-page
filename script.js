// LOADER
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('done'), 1700);
  });

  // CURSOR
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function animCursor() {
    cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.width = '56px'; ring.style.height = '56px'; ring.style.borderColor = 'rgba(0,102,255,0.8)'; });
    el.addEventListener('mouseleave', () => { ring.style.width = '38px'; ring.style.height = '38px'; ring.style.borderColor = 'rgba(0,212,255,0.5)'; });
  });

  // NAV SCROLL
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
  });

  // INTERSECTION OBSERVER
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.stat-card, .service-card, .process-step, .reveal').forEach(el => obs.observe(el));

  // COUNTER ANIMATION
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = +el.dataset.target;
        const duration = 1600;
        const step = target / (duration / 16);
        let val = 0;
        const timer = setInterval(() => {
          val = Math.min(val + step, target);
          el.textContent = Math.floor(val);
          if (val >= target) clearInterval(timer);
        }, 16);
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach(el => counterObs.observe(el));

  // PARALLAX HERO
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    document.querySelector('.mesh-bg').style.transform = `translateY(${y * 0.25}px)`;
    document.querySelector('.grid-overlay').style.transform = `translateY(${y * 0.1}px)`;
  });

  // STAGGER SERVICE CARDS
  document.querySelectorAll('.service-card').forEach((el, i) => {
    el.style.transitionDelay = (i * 80) + 'ms';
  });
  document.querySelectorAll('.process-step').forEach((el, i) => {
    el.style.transitionDelay = (i * 100) + 'ms';
  });
