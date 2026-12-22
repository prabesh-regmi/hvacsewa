(function(){
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const nav=$('.nav'),burger=$('.burger'),menu=$('.menu'),top=$('.totop');
addEventListener('scroll',()=>{nav.classList.toggle('scrolled',scrollY>20);top&&top.classList.toggle('show',scrollY>600)},{passive:true});
function toggleMenu(open) {
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    toggleMenu(false);
    burger.focus();
  }
});
document.addEventListener('click', event => {
  if (!nav.contains(event.target) || menu.contains(event.target)) toggleMenu(false);
});
top&&top.addEventListener('click',()=>scrollTo({top:0}));
// A local file preview has no server to resolve directory URLs to index.html.
if (location.protocol === 'file:') {
  for (const link of document.links) {
    const url = new URL(link.href);
    if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
      url.pathname += 'index.html';
      link.href = url.href;
    }
  }
}
// reveal
if ('IntersectionObserver' in window) {
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>{el.classList.add('reveal');io.observe(el)});
}
// Keep the final text available to screen readers while a visual counter runs once.
function countUp(value, motion) {
  const parts = value.textContent.trim().match(/^(\d+)(.*)$/);
  if (!parts || motion.matches) return;
  const total = Number(parts[1]), suffix = parts[2];
  const counter = document.createElement('i');
  counter.setAttribute('aria-hidden', 'true');
  counter.textContent = '0' + suffix;
  value.classList.add('counting');
  value.append(counter);

  function finish() {
    observer.disconnect();
    motion.removeEventListener('change', finish);
    value.classList.remove('counting');
    counter.remove();
  }
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.5) return;
    observer.disconnect();
    const start = performance.now();
    function tick(now) {
      if (!counter.isConnected) return;
      const progress = Math.max(0, (now - start) / 1400);
      if (progress >= 1) return finish();
      const eased = 1 - (1 - progress) ** 2;
      counter.textContent = Math.round(total * eased) + suffix;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, {threshold: 0.5});
  motion.addEventListener('change', finish);
  observer.observe(value);
}
if ('IntersectionObserver' in window) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  $$('.stats .stat b').forEach(value => countUp(value, motion));
}
// image fallback
$$('img[data-fallback]').forEach(img=>img.addEventListener('error',()=>{const d=document.createElement('div');d.className='init';d.textContent=img.dataset.fallback;img.replaceWith(d)}));
$$('.logo img').forEach(img=>img.addEventListener('error',()=>{img.style.display='none';img.nextElementSibling.style.display='block'}));
// Homepage background carousel
const hs = $('.hero-slides');
if (hs && window.HERO_IMAGES?.length) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches, current = 0, timer;
  const controls = document.createElement('div');
  controls.className = 'hero-dots';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Background photos');
  const play = document.createElement('button');
  play.className = 'hero-play';
  controls.append(play);

  const slides = window.HERO_IMAGES.map((url, index) => {
    const slide = document.createElement('div');
    slide.className = 'hero-slide';
    slide.style.backgroundImage = 'url("' + url + '")';
    hs.append(slide);
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', 'Show slide ' + (index + 1));
    dot.addEventListener('click', () => {show(index); restart()});
    controls.append(dot);
    return {slide, dot};
  });

  function show(index) {
    current = index;
    slides.forEach(({slide, dot}, i) => {
      slide.classList.toggle('active', i === current);
      dot.classList.toggle('on', i === current);
      dot.setAttribute('aria-current', String(i === current));
    });
  }

  function restart() {
    clearInterval(timer);
    play.classList.toggle('paused', paused);
    play.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    if (!document.hidden && !paused) {
      timer = setInterval(() => show((current + 1) % slides.length), window.HERO_INTERVAL);
    }
  }
  show(0);
  if (slides.length > 1) {
    hs.parentElement.append(controls);
    play.addEventListener('click', () => {paused = !paused; restart()});
    motion.addEventListener('change', () => {paused = motion.matches; restart()});
    document.addEventListener('visibilitychange', restart);
    restart();
  }
}

const tour = $('.process');
if (tour) {
  const stages = $$('.process-steps button', tour);
  const toggle = $('.tour-toggle', tour);
  const progress = $('.tour-progress', tour);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;

  function select(index) {
    current = index;
    tour.dataset.stage = stages[index].dataset.stage;
    stages.forEach((step, i) => step.setAttribute('aria-pressed', String(i === index)));
  }

  function pause(paused) {
    tour.classList.toggle('paused', paused);
    toggle.textContent = paused ? 'Play tour' : 'Pause tour';
  }

  function applyPreference() {
    toggle.hidden = motion.matches;
    tour.classList.toggle('playing', !motion.matches);
    pause(motion.matches);
  }

  // Choosing a stage lets its illustration play once and keeps it on screen.
  stages.forEach((step, i) => step.addEventListener('click', () => {
    tour.classList.remove('playing', 'paused');
    toggle.textContent = 'Play tour';
    select(i);
  }));
  toggle.addEventListener('click', () => {
    const running = tour.classList.contains('playing') && !tour.classList.contains('paused');
    tour.classList.add('playing');
    pause(running);
  });

  // The progress bar is the tour clock, so pausing also preserves time remaining.
  progress.addEventListener('animationiteration', event => {
    if (event.animationName !== 'tour-time') return;
    select((current + 1) % stages.length);
  });
  if ('IntersectionObserver' in window) {
    tour.classList.add('offscreen');
    new IntersectionObserver(([entry]) => {
      tour.classList.toggle('offscreen', !entry.isIntersecting);
    }).observe($('.process-scene', tour));
  }
  motion.addEventListener('change', applyPreference);
  applyPreference();
}

const room = $('.airflow');
if (room) {
  const buttons = $$('.air-modes button', room);
  const captions = $$('.air-description [data-mode]', room);
  buttons.forEach(button => button.addEventListener('click', () => {
    const mode = button.dataset.mode;
    room.dataset.mode = mode;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(button === item)));
    captions.forEach(item => item.hidden = item.dataset.mode !== mode);
  }));
  const pause = $('.air-pause', room);
  pause.addEventListener('click', () => {
    pause.textContent = room.classList.toggle('paused') ? 'Resume airflow' : 'Pause airflow';
  });
}

// contact form
const f=$('#contactForm');
if(f){
const service = $('#service');
const selected = new URLSearchParams(location.search).get('service');
if ([...service.options].some(option => option.value === selected)) service.value = selected;
const msg=$('#message'),cnt=$('#count');msg.addEventListener('input',()=>cnt.textContent=msg.value.length+' / 500');
const bad=(el,ok)=>{el.closest('.field').classList.toggle('err',!ok);return ok};
f.addEventListener('submit',e=>{e.preventDefault();
const n=bad($('#name'),$('#name').value.trim().length>1),
m=bad($('#email'),/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($('#email').value)),
p=bad($('#phone'),!$('#phone').value||/^[+\d][\d\s-]{6,}$/.test($('#phone').value.trim()));
if(!(n&&m&&p))return;
const body=encodeURIComponent(`Name: ${$('#name').value}\nEmail: ${$('#email').value}\nPhone: ${$('#phone').value}\nService: ${service.selectedOptions[0].textContent}\n\n${msg.value}`);
$('.success').style.display='block';
setTimeout(()=>{location.href='https://wa.me/9779851148141?text='+body},900)})}
})();
