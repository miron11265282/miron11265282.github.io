(function(){
var d=document.documentElement;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
$('#lang').onclick=function(){var l=d.dataset.l==='ru'?'en':'ru';d.dataset.l=l;d.lang=l;localStorage.setItem('m_l',l)};
$('#theme').onclick=function(){var t=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=t;localStorage.setItem('m_t',t)};

// reveal on scroll
var els=$$('.stamp,.case,.line li,.page,.sheet,.card');
if('IntersectionObserver' in window){
 els.forEach(function(e){e.classList.add('rv')});
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
 els.forEach(function(e){io.observe(e)});
 var bars=$('.bars'),bo=new IntersectionObserver(function(es){if(es[0].isIntersecting){bars.classList.add('on');bo.disconnect()}},{threshold:.4});bo.observe(bars);
}else{$('.bars').classList.add('on')}

// live GitHub stats
function ago(t){var s=(Date.now()-new Date(t))/864e5,ru=d.dataset.l==='ru';if(s<1)return ru?'сегодня':'today';s=Math.round(s);return ru?s+' дн. назад':s+'d ago'}
fetch('https://api.github.com/users/miron11265282/repos?per_page=100').then(function(r){return r.ok?r.json():null}).then(function(list){
 if(!list||!list.length)return;
 var map={},stars=0;list.forEach(function(r){map[r.name.toLowerCase()]=r;stars+=r.stargazers_count||0});
 var s=$('[data-live=stars]');if(s)s.textContent=stars;
 $$('.case[data-repo]').forEach(function(c){var r=map[c.dataset.repo.toLowerCase()];if(!r)return;var l=$('.live',c);if(l)l.textContent='★ '+r.stargazers_count+' · '+ago(r.pushed_at)});
}).catch(function(){});
})();
