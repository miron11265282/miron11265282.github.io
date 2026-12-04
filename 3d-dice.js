// Miron1126Party: the button throws the 3D dice again and names a random mini-game.
(function(){
var b=document.getElementById('roll'),n=document.getElementById('rolln');
var G=['Открути винты','Шинкуй быстрее','Найди сигнал','Курьер по городу','Магнит для деталей','Бургер на скорость','Взломай пароль','Собери телефон'];
if(b)b.onclick=function(){if(window.__rollT&&performance.now()-window.__rollT<1300)return;window.__rollT=performance.now();
 n.textContent='';setTimeout(function(){n.textContent='Мини-игра: «'+G[Math.floor(Math.random()*G.length)]+'»'},1250)};
})();
