const menu=document.querySelector('.nav-menu'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Open menu':'Close menu');menu.querySelector('span').textContent=open?'＋':'−';nav.classList.toggle('open',!open)});
nav.addEventListener('click',event=>{if(event.target.closest('a')&&nav.classList.contains('open'))menu.click()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open'))menu.click()});
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
  document.querySelectorAll('[data-tilt]').forEach(el=>{
    el.addEventListener('pointermove',e=>{const b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;el.style.setProperty('--rx',(-y*4)+'deg');el.style.setProperty('--ry',(x*4)+'deg');el.style.setProperty('--dx',(x*12)+'px');el.style.setProperty('--dy',(y*8)+'px');el.style.setProperty('--depth','4px');el.style.setProperty('--cut-opacity','.7')});
    el.addEventListener('pointerleave',()=>{['--rx','--ry','--dx','--dy','--depth','--cut-opacity'].forEach(v=>el.style.removeProperty(v))});
  });
}
const entries=[...document.querySelectorAll('[data-photo]')],viewer=document.querySelector('#lightbox'),picture=document.querySelector('#lightbox-image'),caption=document.querySelector('#lightbox-caption'),counter=document.querySelector('#photo-count');let active=0,lastFocus=null;
function show(i){active=(i+entries.length)%entries.length;const item=entries[active];picture.src=item.dataset.photo;picture.alt=item.querySelector('img').alt;caption.textContent=item.dataset.caption;counter.textContent=(active+1)+' / '+entries.length}
entries.forEach((entry,index)=>entry.addEventListener('click',()=>{lastFocus=entry;show(index);viewer.showModal();document.body.classList.add('no-scroll');document.querySelector('#close-lightbox').focus()}));
document.querySelector('.lightbox-prev').addEventListener('click',()=>show(active-1));document.querySelector('.lightbox-next').addEventListener('click',()=>show(active+1));
document.querySelector('#close-lightbox').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});
viewer.addEventListener('close',()=>{document.body.classList.remove('no-scroll');lastFocus?.focus({preventScroll:true})});
viewer.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();show(active-1)}if(event.key==='ArrowRight'){event.preventDefault();show(active+1)}});
let touchX=0;viewer.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].screenX},{passive:true});viewer.addEventListener('touchend',e=>{const delta=e.changedTouches[0].screenX-touchX;if(Math.abs(delta)>60)show(active+(delta<0?1:-1))},{passive:true});
