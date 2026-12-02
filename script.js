document.documentElement.classList.remove('no-js');
const button=document.querySelector('.menu');
const nav=document.querySelector('#navigation');
if(button&&nav){
  const setOpen=(open)=>{button.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);};
  button.addEventListener('click',()=>setOpen(button.getAttribute('aria-expanded')!=='true'));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){setOpen(false);button.focus();}});
  const desktop=window.matchMedia('(min-width:761px)');
  if(desktop.addEventListener)desktop.addEventListener('change',e=>{if(e.matches)setOpen(false);});
}
