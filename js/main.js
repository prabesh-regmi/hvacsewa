(function(){
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const nav=$('.nav'),burger=$('.burger'),menu=$('.menu'),top=$('.totop');
addEventListener('scroll',()=>{nav.classList.toggle('scrolled',scrollY>20);top&&top.classList.toggle('show',scrollY>600)},{passive:true});
burger&&burger.addEventListener('click',()=>{burger.classList.toggle('open');menu.classList.toggle('open')});
top&&top.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,end=+el.dataset.to,suf=el.dataset.suf||'';let t0;
const step=t=>{t0=t0||t;const p=Math.min((t-t0)/1600,1),v=Math.floor(end*(1-Math.pow(1-p,3)));el.textContent=v+suf;p<1&&requestAnimationFrame(step)};requestAnimationFrame(step);co.unobserve(el)}),{threshold:.5});
$$('[data-to]').forEach(el=>co.observe(el));
// project filter
const chips=$$('.chip');chips.forEach(c=>c.addEventListener('click',()=>{chips.forEach(x=>x.classList.remove('on'));c.classList.add('on');
$$('.proj').forEach(p=>{const show=c.dataset.f==='all'||p.dataset.cat===c.dataset.f;p.classList.toggle('hide',!show)})}));
// image fallback
$$('img[data-fallback]').forEach(img=>img.addEventListener('error',()=>{const d=document.createElement('div');d.className='init';d.textContent=img.dataset.fallback;img.replaceWith(d)}));
$$('.logo img').forEach(img=>img.addEventListener('error',()=>{img.style.display='none';img.nextElementSibling.style.display='block'}));
// hero slider (configured URLs, or auto-detects img/hero/hero-1.jpg, hero-2.jpg ...)
const hs=$('.hero-slides');
function initHero(imgs){if(!hs||!imgs.length)return;const slides=[],bs=[];const wrap=document.createElement('div');wrap.className='hero-dots';let cur=0,timer;
imgs.forEach((u,i)=>{const d=document.createElement('div');d.className='hero-slide';d.style.backgroundImage='url("'+u+'")';hs.appendChild(d);slides.push(d);
const bt=document.createElement('button');bt.setAttribute('aria-label','Show slide '+(i+1));bt.addEventListener('click',()=>{go(i);restart()});wrap.appendChild(bt);bs.push(bt)});
if(imgs.length>1)hs.parentElement.appendChild(wrap);
function go(i){slides[cur].classList.remove('active');bs[cur].classList.remove('on');cur=i;slides[cur].classList.add('active');bs[cur].classList.add('on')}
function restart(){clearInterval(timer);if(imgs.length>1)timer=setInterval(()=>go((cur+1)%imgs.length),window.HERO_INTERVAL||5500)}
go(0);restart();document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(timer):restart())}
if(hs){const cfg=(window.HERO_IMAGES||[]).filter(Boolean);
if(cfg.length)initHero(cfg);else{const exts=['jpg','jpeg','png','webp'],found=[];let n=1;
const test=u=>new Promise(r=>{const im=new Image();im.onload=()=>r(u);im.onerror=()=>r(null);im.src=u});
(async()=>{for(n=1;n<=10;n++){let hit=null;for(const e of exts){hit=await test('img/hero/hero-'+n+'.'+e);if(hit)break}
if(hit)found.push(hit);else if(n>1&&!found.length)break;else if(!hit&&found.length)break}
initHero(found)})()}}
// contact form
const f=$('#contactForm');
if(f){const msg=$('#message'),cnt=$('#count');msg.addEventListener('input',()=>cnt.textContent=msg.value.length+' / 500');
const bad=(el,ok)=>{el.closest('.field').classList.toggle('err',!ok);return ok};
f.addEventListener('submit',e=>{e.preventDefault();
const n=bad($('#name'),$('#name').value.trim().length>1),
m=bad($('#email'),/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($('#email').value)),
p=bad($('#phone'),!$('#phone').value||/^[+\d][\d\s-]{6,}$/.test($('#phone').value.trim()));
if(!(n&&m&&p))return;
const body=encodeURIComponent(`Name: ${$('#name').value}\nEmail: ${$('#email').value}\nPhone: ${$('#phone').value}\nService: ${$('#service').value}\n\n${msg.value}`);
$('.success').style.display='block';
setTimeout(()=>{location.href='https://wa.me/9779851148141?text='+body},900)})}
})();
