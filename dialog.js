(() => {
  const model = document.querySelector('.model');
  if (!model) return;
  const levels = [...model.querySelectorAll('.floors button[data-note]')];
  const mobile = matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 500px)');
  const lv = document.documentElement.lang === 'lv';
  const panel = document.createElement('dialog');
  const supported = typeof panel.showModal === 'function';
  let index = 0;

  if (supported) {
    panel.className = 'floor-note';
    panel.setAttribute('aria-labelledby', 'floor-title');
    panel.setAttribute('aria-describedby', 'floor-copy');
    panel.innerHTML = `
      <div class="floor-card">
        <div class="floor-top">
          <span class="floor-position"></span>
          <button type="button" class="floor-close" autofocus aria-label="${lv ? 'Aizvērt' : 'Закрыть'}">×</button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h3 id="floor-title"></h3>
          <p id="floor-copy"></p>
        </div>
        <div class="floor-actions">
          <button type="button" class="floor-prev"><span aria-hidden="true">←</span> ${lv ? 'Atpakaļ' : 'Назад'}</button>
          <button type="button" class="floor-next">${lv ? 'Tālāk' : 'Далее'} <span aria-hidden="true">→</span></button>
        </div>
      </div>`;
    document.body.append(panel);
    panel.querySelector('.floor-close').onclick = () => panel.close();
    panel.onclick = event => { if (event.target === panel) panel.close(); };
    panel.querySelector('.floor-prev').onclick = () => select((index + levels.length - 1) % levels.length);
    panel.querySelector('.floor-next').onclick = () => select((index + 1) % levels.length);
    const syncMode = () => {
      if (!mobile.matches && panel.open) panel.close();
      levels.forEach(button => {
        if (mobile.matches) button.setAttribute('aria-haspopup', 'dialog');
        else button.removeAttribute('aria-haspopup');
      });
    };
    syncMode();
    mobile.addEventListener('change', syncMode);
  }

  function select(i) {
    index = i;
    const button = levels[i];
    levels.forEach((item, n) => item.setAttribute('aria-pressed', String(n === i)));
    model.querySelector('strong').textContent = button.textContent;
    model.querySelector('[aria-live] p').textContent = button.dataset.note;
    if (!supported || !mobile.matches) return;
    const wall = i >= 7;
    const number = wall ? i - 6 : i + 1;
    const label = wall ? (lv ? 'Siena' : 'Стена') : (lv ? 'Stāvs' : 'Этаж');
    panel.style.setProperty('--tone', button.style.getPropertyValue('--tone'));
    panel.querySelector('.floor-position').textContent = label + ' ' + number + ' / ' + (wall ? 2 : 7);
    panel.querySelector('h3').textContent = button.textContent;
    panel.querySelector('p').textContent = button.dataset.note;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
  }
  levels.forEach((button, i) => button.addEventListener('click', () => select(i)));
})();
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('seen');reveal.unobserve(e.target)}
}),{threshold:.12});
document.querySelectorAll('.model,.repair,.journey,.roads').forEach(n=>reveal.observe(n));

(() => {
  const pair = document.querySelector('.journey');
  if (!pair) return;
  const steps = [...pair.querySelectorAll('.pair-steps button')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const svg = pair.querySelector('.duet');
  if (!svg || !svg.getAnimations) return;
  const animations = svg.getAnimations({subtree:true});
  if (!animations.length) return;
  let manual = false, visible = false, timer;
  function select(step) {
    pair.dataset.step = step;
    steps.forEach((button, i) => button.setAttribute('aria-pressed', String(i === step)));
  }
  function show(step) {
    clearInterval(timer);
    pair.classList.remove('is-playing');
    animations.forEach(a => { a.currentTime = [1500, 3600, 6500][step]; });
    select(step);
  }
  function sync() {
    const t = animations[0].currentTime % 12000;
    const step = t < 2800 || t >= 9700 ? 0 : t < 5050 || t >= 8750 ? 1 : 2;
    if (Number(pair.dataset.step) !== step) select(step);
  }
  function update() {
    clearInterval(timer);
    if (manual) return;
    if (reduced.matches) return show(2);
    pair.classList.toggle('is-playing', visible);
    if (visible) timer = setInterval(sync, 150);
  }
  steps.forEach((button, i) => button.addEventListener('click', () => {
    manual = true;
    show(i);
  }));
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .25;
    update();
  }, {threshold:.25}).observe(pair);
  reduced.addEventListener('change', update);
  update();
})();
