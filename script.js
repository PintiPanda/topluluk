const glow=document.querySelector('.cursor-glow');
window.addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});

const menu=document.querySelector('.menu-btn');
const nav=document.querySelector('.navbar');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const counters=document.querySelectorAll('[data-count]');
let counted=false;
const counterObs=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting && !counted){
    counted=true;
    counters.forEach(el=>{
      const target=+el.dataset.count; let n=0;
      const step=Math.max(1,Math.ceil(target/35));
      const timer=setInterval(()=>{
        n=Math.min(n+step,target); el.textContent=n;
        if(n>=target)clearInterval(timer);
      },35);
    });
  }
},{threshold:.5});
counterObs.observe(document.querySelector('.stats'));

document.querySelectorAll('.tilt').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(700px) rotateX(${-y*5}deg) rotateY(${x*5}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave',()=>card.style.transform='');
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')})
},{threshold:.12});
document.querySelectorAll('.glass-card,.project-card,.team-box').forEach(el=>observer.observe(el));
