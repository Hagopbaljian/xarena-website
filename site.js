(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer: fine)').matches;
// reveal on scroll
const els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){const o=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{threshold:.12});els.forEach(el=>o.observe(el))}
else els.forEach(el=>el.classList.add('in'));
// header shrink + progress bar
const top=document.querySelector('.top'),bar=document.querySelector('.progress');
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;top.classList.toggle('scrolled',y>40);bar.style.transform=`scaleX(${h>0?y/h:0})`};
addEventListener('scroll',onScroll,{passive:true});onScroll();
// count-up stats
document.querySelectorAll('[data-count]').forEach(el=>{const end=+el.dataset.count,suf=el.dataset.suffix||'';if(reduce)return;
const t0=performance.now()+700,d=1400;el.textContent='0'+suf;
const step=now=>{const p=Math.min(1,Math.max(0,(now-t0)/d)),v=Math.round(end*(1-Math.pow(1-p,3)));el.textContent=v+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
if(reduce||!fine)return;
// cursor glow
const c=document.querySelector('.cursor');
addEventListener('mousemove',e=>{c.style.opacity=1;c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'},{passive:true});
// spotlight + 3D tilt on cards
document.querySelectorAll('.glowcard').forEach(card=>{
  card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    card.style.setProperty('--mx',x+'px');card.style.setProperty('--my',y+'px');
    if(card.classList.contains('tilt')){const rx=((y/r.height)-.5)*-8,ry=((x/r.width)-.5)*8;card.style.transform=`perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`}});
  card.addEventListener('mouseleave',()=>{card.style.transform=''})});
})();
