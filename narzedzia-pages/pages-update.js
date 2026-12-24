'use strict';
(()=>{
 const release=document.currentScript.dataset.release;
 let checking=false,shown=false;
 async function check(){
  if(checking||shown||document.hidden)return;
  checking=true;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
  try{
   const response=await fetch('/version.json?t='+Date.now(),{cache:'no-store',signal:controller.signal});if(!response.ok)return;
   const next=await response.json();if(shown||typeof next.release!=='string'||next.release===release)return;
   shown=true;if(document.getElementById('pagesUpdateNotice'))return;
   const box=document.createElement('aside');box.id='pagesUpdateNotice';box.setAttribute('role','status');
   box.style.cssText='position:fixed;bottom:18px;left:36px;right:18px;z-index:2000;background:#25342e;color:#f2ead4;border:1px solid #d8b571;border-radius:8px;padding:16px;box-shadow:0 4px 25px #0008;display:flex;gap:16px;flex-wrap:wrap;align-items:center';
   const text=document.createElement('span');text.textContent='Dostępna jest nowa wersja aplikacji. Zapisane postacie pozostają w tej przeglądarce.';
   const button=document.createElement('button');button.textContent='Odśwież aplikację';button.onclick=()=>location.assign('/?wydanie='+encodeURIComponent(next.release));
   box.append(text,button);document.body.append(box);
  }catch(e){/* Brak sieci nie zmienia kart postaci. Ponowimy próbę później. */}
  finally{checking=false;clearTimeout(timer);}
 }
 setInterval(check,60000);document.addEventListener('visibilitychange',check);
})();
