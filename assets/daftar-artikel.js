/* Google Analytics 4 PangkalanSusu */
(function(){var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=G-CMQ8HVRMZN";document.head.appendChild(s);window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag("js",new Date());gtag("config","G-CMQ8HVRMZN");})();
(function(){
var q=document.getElementById('q'),cat=document.getElementById('cat'),result=document.getElementById('result'),empty=document.getElementById('empty');
function filter(){
 var kw=q.value.trim().toLowerCase(), c=cat.value, shown=0, cats=0;
 document.querySelectorAll('.grp').forEach(function(g){
   var matchCat=!c||g.getAttribute('data-cat')===c, visible=0;
   g.querySelectorAll('li').forEach(function(li){
     var ok=matchCat&&(!kw||li.getAttribute('data-t').indexOf(kw)>-1);
     li.style.display=ok?'':'none'; if(ok)visible++;
   });
   g.style.display=visible?'':'none';
   if(visible){shown+=visible;cats++;}
 });
 empty.style.display=shown?'none':'block';
 result.textContent=shown?('Menampilkan '+shown+' artikel dalam '+cats+' kategori.'):'Tidak ada artikel yang cocok.';
}
q.addEventListener('input',filter); cat.addEventListener('change',filter);
})();
(function(){var b=document.getElementById('btn-top');if(!b)return;
function t(){b.style.display=(window.scrollY>400)?'block':'none';}
window.addEventListener('scroll',t,{passive:true});t();
b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});})();
