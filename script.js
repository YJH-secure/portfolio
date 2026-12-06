document.documentElement.classList.remove('no-js');
const button=document.querySelector('.menu');
const nav=document.querySelector('#navigation');
if(button&&nav){
  const setOpen=(open)=>{button.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);};
  button.addEventListener('click',()=>setOpen(button.getAttribute('aria-expanded')!=='true'));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){setOpen(false);button.focus();}});
  const desktop=window.matchMedia(document.body.classList.contains('consultant-home')?'(min-width:1101px)':'(min-width:981px)');
  if(desktop.addEventListener)desktop.addEventListener('change',e=>{if(e.matches)setOpen(false);});
}

// Finite role introduction, with pause/replay and reduced-motion support.
(()=>{
 const target=document.getElementById('role-current'), control=document.getElementById('role-control');
 if(!target||!control)return;
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const roles=['보안 컨설턴트','Penetration Tester','Security Consultant','보안 컨설턴트'];
 let timer=0, index=0, count=Array.from(roles[0]).length, phase='hold', running=false, finished=false;
 const clear=()=>{window.clearTimeout(timer);};
 const label=()=>{control.textContent=finished?'애니메이션 다시 재생':running?'애니메이션 일시정지':'애니메이션 재생';};
 function schedule(delay){clear();if(running&&!motion.matches)timer=window.setTimeout(step,delay);}
 function step(){if(!running||motion.matches)return;const chars=Array.from(roles[index]);
  if(phase==='hold'){if(index===roles.length-1){running=false;finished=true;target.classList.remove('typing');label();return;}phase='erase';schedule(50);return;}
  if(phase==='erase'){count=Math.max(0,count-1);target.textContent=chars.slice(0,count).join('');if(!count){index++;phase='type';schedule(180);}else schedule(45);return;}
  count++;target.textContent=chars.slice(0,count).join('');if(count>=chars.length){phase='hold';schedule(1400);}else schedule(95);
 }
 function start(){clear();index=0;count=Array.from(roles[0]).length;phase='hold';finished=false;target.textContent=roles[0];running=true;target.classList.add('typing');label();schedule(1700);}
 function applyMotion(){clear();running=false;finished=false;target.textContent=roles[0];target.classList.remove('typing');control.hidden=motion.matches;if(!motion.matches)start();}
 control.addEventListener('click',()=>{if(motion.matches)return;if(finished){start();return;}running=!running;target.classList.toggle('typing',running);label();if(running)schedule(100);else clear();});
 if(motion.addEventListener)motion.addEventListener('change',applyMotion);applyMotion();
})();


// Technical Labs lightbox. Image links remain usable without dialog support or JS.
(()=>{
 const modal=document.getElementById('lab-lightbox');
 if(!modal||typeof modal.showModal!=='function')return;
 const photo=modal.querySelector('.lab-lightbox-image');
 const title=modal.querySelector('#lab-lightbox-title');
 const close=modal.querySelector('.lab-lightbox-close');
 if(!photo||!title||!close)return;
 let opener=null;
 document.querySelectorAll('#labs .lab-zoom').forEach(link=>{
  link.addEventListener('click',event=>{
   if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   const thumb=link.querySelector('img');
   const heading=link.closest('.lab-card')?.querySelector('h3');
   if(!thumb||!heading||modal.open)return;
   photo.src=link.href;photo.alt=thumb.alt;title.textContent=heading.textContent;
   try{modal.showModal();}catch(error){photo.removeAttribute('src');return;}
   event.preventDefault();opener=link;close.focus();
  });
 });
 close.addEventListener('click',()=>modal.close());
 modal.addEventListener('click',event=>{if(event.target===modal){const r=modal.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)modal.close();}});
 modal.addEventListener('close',()=>{photo.removeAttribute('src');photo.alt='';if(opener){opener.focus();opener=null;}});
})();
