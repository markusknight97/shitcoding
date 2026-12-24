'use strict';
(()=>{
 const screen=document.getElementById('startupScreen');
 if(!screen)return;
 let finished=false;
 const fail=()=>{
  if(finished)return;
  document.getElementById('startupStatus').textContent='Nie udało się uruchomić karty. Odśwież stronę. Jeśli problem się powtarza, zgłoś błąd. Twoje zapisy nie zostały usunięte.';
 };
 const timeout=setTimeout(fail,15000);
 const onError=event=>{if(event instanceof ErrorEvent||event.target?.tagName==='SCRIPT')fail();};
 window.addEventListener('error',onError,true);
 window.addEventListener('warcraft-ready',()=>{
  finished=true;clearTimeout(timeout);window.removeEventListener('error',onError,true);
  screen.classList.add('is-ready');
  screen.addEventListener('transitionend',()=>screen.remove(),{once:true});
  setTimeout(()=>screen.remove(),250);
 },{once:true});
})();
