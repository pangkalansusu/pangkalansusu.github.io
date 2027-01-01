(function(){var b=document.getElementById('btn-top');if(!b)return;
function t(){b.style.display=(window.scrollY>400)?'block':'none';}
window.addEventListener('scroll',t,{passive:true});t();
b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});})();
