/* Google Analytics 4 PangkalanSusu */
(function(){var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=G-CMQ8HVRMZN";document.head.appendChild(s);window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag("js",new Date());gtag("config","G-CMQ8HVRMZN");})();
(function(){
var play=document.getElementById('tts-play'),pause=document.getElementById('tts-pause'),stop=document.getElementById('tts-stop'),rate=document.getElementById('tts-rate'),status=document.getElementById('tts-status');
if(!('speechSynthesis' in window)){status.textContent='Maaf, peramban ini belum mendukung suara teks. Coba gunakan Chrome atau Edge terbaru.';play.disabled=true;return;}
var chunks=[],idx=0,playing=false,paused=false;
function collect(){
  var art=document.querySelector('article'); if(!art) return [];
  var parts=[];
  var title=art.querySelector('h1'); if(title) parts.push(title.innerText.trim()+'.');
  art.querySelectorAll('h2,p,li').forEach(function(el){
    if(el.closest('.blogbox')||el.closest('.refs')||el.closest('.ttsbox')) return;
    var t=el.innerText.replace(/\s+/g,' ').trim(); if(t) parts.push(t);
  });
  var text=parts.join(' ');
  var sentences=text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[text];
  var out=[],cur='';
  sentences.forEach(function(s){ s=s.trim(); if(!s) return;
    if((cur+' '+s).length>220){ if(cur) out.push(cur); cur=s; } else { cur=cur?cur+' '+s:s; } });
  if(cur) out.push(cur);
  return out;
}
function pickVoice(){
  var vs=speechSynthesis.getVoices();
  return vs.find(function(v){return /^id/i.test(v.lang);})||vs.find(function(v){return /indonesia/i.test(v.name);})||null;
}
function speakNext(){
  if(idx>=chunks.length){ finish('Selesai membacakan artikel. Tekan Dengarkan untuk mengulang.'); return; }
  var u=new SpeechSynthesisUtterance(chunks[idx]);
  u.lang='id-ID'; u.rate=parseFloat(rate.value)||1;
  var v=pickVoice(); if(v) u.voice=v;
  u.onend=function(){ if(playing&&!paused){ idx++; speakNext(); } };
  u.onerror=function(){ if(playing&&!paused){ idx++; speakNext(); } };
  status.textContent='Sedang membacakan artikel… bagian '+(idx+1)+' dari '+chunks.length+'.';
  speechSynthesis.speak(u);
}
function finish(msg){ playing=false;paused=false;idx=0;play.disabled=false;pause.disabled=true;stop.disabled=true;pause.textContent='⏸ Jeda';status.textContent=msg; }
play.addEventListener('click',function(){
  speechSynthesis.cancel();
  chunks=collect(); idx=0; playing=true; paused=false;
  play.disabled=true; pause.disabled=false; stop.disabled=false; pause.textContent='⏸ Jeda';
  speakNext();
});
pause.addEventListener('click',function(){
  if(!playing) return;
  if(paused){ paused=false; speechSynthesis.resume(); pause.textContent='⏸ Jeda'; status.textContent='Melanjutkan bacaan artikel…'; }
  else { paused=true; speechSynthesis.pause(); pause.textContent='▶ Lanjutkan'; status.textContent='Bacaan dijeda. Tekan Lanjutkan untuk meneruskan.'; }
});
stop.addEventListener('click',function(){ speechSynthesis.cancel(); finish('Bacaan dihentikan. Tekan Dengarkan untuk mulai lagi dari awal.'); });
rate.addEventListener('change',function(){ if(playing&&!paused){ speechSynthesis.cancel(); speakNext(); } });
if(speechSynthesis.onvoiceschanged!==undefined) speechSynthesis.onvoiceschanged=function(){};
window.addEventListener('beforeunload',function(){ speechSynthesis.cancel(); });
})();
(function(){
var banner=document.getElementById('cookie-banner');
try{
 if(!localStorage.getItem('pangkalansusu-cookie-consent')) banner.style.display='block';
}catch(e){ banner.style.display='block'; }
function choose(value){
 try{ localStorage.setItem('pangkalansusu-cookie-consent',value); }catch(e){}
 banner.style.display='none';
}
document.getElementById('cookie-accept').addEventListener('click',function(){choose('accepted');});
document.getElementById('cookie-reject').addEventListener('click',function(){choose('rejected');});
})();
(function(){var b=document.getElementById('btn-top');if(!b)return;
function t(){b.style.display=(window.scrollY>400)?'block':'none';}
window.addEventListener('scroll',t,{passive:true});t();
b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});})();
