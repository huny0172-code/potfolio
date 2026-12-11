(()=>{'use strict';
const hero=document.querySelector('.portfolio-cover'),video=hero?.querySelector('video');if(!video)return;
const thought=hero.querySelector('.opening-thought'),name=hero.querySelector('.opening-name'),role=hero.querySelector('.opening-role');
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
let done=false,handle,lastTime=-1,lastProgress=performance.now();
function paint(el,a,y,spacing){el.style.opacity=String(a);el.style.transform=`translate3d(0,${y}px,0)`;if(spacing!==undefined)el.style.letterSpacing=spacing+'em'}
function draw(t){const a=ease((t-1)/1.2)*(1-ease((t-6.1)/.9));paint(thought,a,(1-a)*7,.15+(1-a)*.035);const n=ease((t-11.2)/1.6),r=ease((t-12.1)/1.5);paint(name,n,(1-n)*10,.08+(1-n)*.045);paint(role,r,(1-r)*6,.32+(1-r)*.06)}
function finish(failed=false){done=true;hero.classList.remove('is-running');draw(15);if(failed){video.pause();video.style.visibility='hidden'}clearInterval(watch)}
function update(){if(done)return;const t=video.currentTime;if(t!==lastTime){lastTime=t;lastProgress=performance.now()}draw(t);if('requestVideoFrameCallback' in video)handle=video.requestVideoFrameCallback(update);else handle=requestAnimationFrame(update)}
video.muted=true;video.loop=true;
const watch=setInterval(()=>{if(done)return;if(!document.hidden&&!video.paused&&performance.now()-lastProgress>10000)finish(true)},250);
video.addEventListener('ended',()=>{if(done)return;video.currentTime=0;draw(0);lastProgress=performance.now();video.play()?.catch(()=>finish(true))});video.addEventListener('error',()=>finish(true));video.querySelector('source')?.addEventListener('error',()=>finish(true));video.addEventListener('seeking',()=>{if(!done)draw(video.currentTime)});
if(matchMedia('(prefers-reduced-motion: reduce)').matches){finish(true);return}
document.addEventListener('visibilitychange',()=>{lastProgress=performance.now()});
hero.classList.add('is-running');draw(0);update();try{video.play()?.catch(()=>finish(true))}catch(e){finish(true)}
})();
