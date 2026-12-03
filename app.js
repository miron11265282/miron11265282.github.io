(function(){
var d=document.documentElement;
document.getElementById('lang').onclick=function(){var l=d.dataset.l==='ru'?'en':'ru';d.dataset.l=l;d.lang=l;localStorage.setItem('m_l',l)};
function ago(t){var n=Math.round((Date.now()-new Date(t))/864e5),ru=d.dataset.l==='ru';
 if(n<1)return ru?'обновлено сегодня':'updated today';return ru?'обновлено '+n+' дн. назад':'updated '+n+'d ago'}
fetch('https://api.github.com/users/miron11265282/repos?per_page=100').then(function(r){return r.ok?r.json():null}).then(function(list){
 if(!list||!list.length)return;
 var map={},stars=0;list.forEach(function(r){map[r.name.toLowerCase()]=r;stars+=r.stargazers_count||0});
 if(stars>8){document.getElementById('stars').textContent=stars;
  document.getElementById('starsL').innerHTML='<span class="ru">звёзд на GitHub</span><span class="en">stars on GitHub</span>'}
 document.querySelectorAll('.card[data-repo]').forEach(function(c){var r=map[c.dataset.repo.toLowerCase()];if(!r)return;var l=c.querySelector('.live');if(l)l.textContent=ago(r.pushed_at)});
}).catch(function(){});
})();
