(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('#Artwork .awesome-img').forEach((card,order)=>{
 const popup=card.querySelector('a[href*="artwork-slides"]');if(!popup)return;
 const key=new URL(popup.href).searchParams.get('work'),slides=window.artworkAuto[key];if(!slides||slides.length<2)return;
 card.dataset.artwork=key;
 const base=card.querySelector('a:first-child>img'),host=base.parentElement,layer=document.createElement('img');
 layer.className='artwork-next';layer.alt='';layer.setAttribute('aria-hidden','true');host.appendChild(layer);
 let index=0,hover=false,visible=false,busy=false,last=performance.now()+order*700;
 const positions={thriller:['50% 55%','50% 25%','50% 20%','50% 25%','50% 25%'],music:['50% 40%','50% 15%','50% 20%','50% 20%','50% 20%'],skincare:['50% 75%','50% 20%','50% 20%','50% 20%'],detail:['50% 18%','50% 20%','50% 0%'],kakao:['50% 12%','50% 30%','50% 20%','50% 20%']};
 const position=n=>positions[key]?.[n]||'50% 20%';base.style.objectPosition=position(0);base.src=slides[0];
 card.addEventListener('mouseenter',()=>hover=true);card.addEventListener('mouseleave',()=>{hover=false;last=performance.now()});
 card.addEventListener('focusin',()=>hover=true);card.addEventListener('focusout',()=>{hover=false;last=performance.now()});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;last=performance.now()},{threshold:.25}).observe(card);
 setInterval(async()=>{
  if(busy||hover||!visible||document.hidden||reduced.matches||document.querySelector('.vbox-overlay')||performance.now()-last<5500)return;
  busy=true;const next=(index+1)%slides.length;
  try{layer.style.objectPosition=position(next);layer.src=slides[next];await layer.decode();
   if(hover||!visible||document.hidden){busy=false;last=performance.now();return}
   layer.classList.add('is-visible');
   setTimeout(()=>{base.style.objectPosition=position(next);base.src=slides[next];base.decode().catch(()=>{}).then(()=>{layer.classList.remove('is-visible');index=next;last=performance.now();busy=false})},1000);
  }catch(e){last=performance.now();busy=false}
 },350);
});})();
