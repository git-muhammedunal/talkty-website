// Ana sayfadaki ekran görüntüsü kaydırıcısı: oklar, noktalar, kendiliğinden geçiş.
(function () {
  const root = document.querySelector('.slider');
  if (!root) return;
  const track = root.querySelector('.slider-track');
  const slides = Array.from(root.querySelectorAll('.slide'));
  const dotsBox = root.querySelector('.slider-dots');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INTERVAL = 4000;
  let active = 0;
  let timer = null;
  let paused = false;

  const dots = slides.map((slide, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', (i + 1) + '. ekran');
    b.addEventListener('click', () => { go(i); stop(); });
    dotsBox.appendChild(b);
    return b;
  });

  function go(i) {
    const n = (i + slides.length) % slides.length;
    const s = slides[n];
    track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function update() {
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0, bestDist = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - center);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    active = best;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === best));
    dots.forEach((d, i) => d.setAttribute('aria-selected', i === best ? 'true' : 'false'));
  }

  function start() {
    if (reduceMotion || paused || timer) return;
    timer = setInterval(() => go(active + 1), INTERVAL);
  }
  function stop() { clearInterval(timer); timer = null; }

  root.querySelector('.prev').addEventListener('click', () => { go(active - 1); stop(); });
  root.querySelector('.next').addEventListener('click', () => { go(active + 1); stop(); });
  slides.forEach((s, i) => s.addEventListener('click', () => { if (i !== active) { go(i); stop(); } }));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { go(active + 1); stop(); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { go(active - 1); stop(); e.preventDefault(); }
  });
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  track.addEventListener('pointerdown', () => { paused = true; stop(); });
  track.addEventListener('touchstart', () => { paused = true; stop(); }, { passive: true });
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  window.addEventListener('resize', () => go(active));

  update();
  start();
})();
