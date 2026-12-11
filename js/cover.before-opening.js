(()=>{'use strict';const hero=document.querySelector('.portfolio-cover'),video=hero?.querySelector('video');if(!video)return;
let revealed=false,lastTime=-1,lastProgress=performance.now();
function reveal(){revealed=true;hero.classList.remove('is-playing');hero.classList.add('copy-visible')}
function fallback(){video.pause();video.style.visibility='hidden';reveal()}
function check(){if(video.currentTime!==lastTime){lastTime=video.currentTime;lastProgress=performance.now()}if(video.ended||(Number.isFinite(video.duration)&&video.currentTime>=video.duration-1.5))reveal();if(!revealed&&performance.now()-lastProgress>8000)fallback()}
video.muted=true;video.loop=false;video.addEventListener('ended',reveal);video.addEventListener('error',fallback);video.querySelector('source')?.addEventListener('error',fallback);video.addEventListener('timeupdate',check);video.addEventListener('loadedmetadata',check);video.addEventListener('pause',()=>{if(!video.ended)reveal()});document.addEventListener('visibilitychange',check);
if(matchMedia('(prefers-reduced-motion: reduce)').matches){fallback();return}hero.classList.add('is-playing');const poll=setInterval(()=>{check();if(revealed)clearInterval(poll)},100);setTimeout(()=>{if(!revealed)fallback()},18000);try{const attempt=video.play();if(attempt)attempt.catch(fallback)}catch(e){fallback()}
})();
