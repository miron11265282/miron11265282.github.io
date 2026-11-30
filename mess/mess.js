(function(){
var d=document.documentElement,$=function(s){return document.querySelector(s)},L=function(){return d.dataset.l};
function t(ru,en){return L()==='ru'?ru:en}
function now(){var x=new Date();return ('0'+x.getHours()).slice(-2)+':'+('0'+x.getMinutes()).slice(-2)}

// theme + lang
$('#theme').onclick=function(){d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';localStorage.setItem('ms_t',d.dataset.theme)};
$('#lang').onclick=function(){var l=L()==='ru'?'en':'ru';d.dataset.l=l;d.lang=l;localStorage.setItem('ms_l',l);applyL()};
function applyL(){$('#inp').placeholder=t('Сообщение…','Message…');fillList()}

// pivot highlight
var links=[].slice.call(document.querySelectorAll('#pivot a'));
var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
function spy(){var y=scrollY+140,i=0;secs.forEach(function(s,k){if(s&&s.offsetTop<=y)i=k});links.forEach(function(a,k){a.classList.toggle('on',k===i)})}
addEventListener('scroll',spy,{passive:true});spy();

// device mock list
var people=[
 ['Ф','#1aa0e0',['Фоня','Fonya'],['напиши мне ниже 👇','write to me below 👇'],2],
 ['М','#e0457b',['Мирон','Miron'],['завтра выкладываю обнову','new update tomorrow'],0],
 ['T','#7a3df0',['TechVerse','TechVerse'],['📢 вышла 5.3.2','📢 5.3.2 is out'],5],
 ['P','#00a37a',['PhoneLogy','PhoneLogy'],['кто починил 100 телефонов?','who fixed 100 phones?'],1],
 ['К','#f08a24',['Кодеры','Coders'],['🎙 голосовое 0:14','🎙 voice note 0:14'],12],
 ['А','#5a6270',['Аня','Anya'],['😂😂😂','😂😂😂'],0],
 ['N','#e3a21a',['Нумерология','Numerology'],['число дня: 7','number of the day: 7'],0]
];
var li=0;
function fillList(){var ul=$('#list'),en=L()==='en'?1:0;ul.innerHTML='';people.forEach(function(p,i){var r=people[(i+li)%people.length],e=document.createElement('li');e.style.animationDelay=(i*60)+'ms';e.innerHTML='<span class="av" style="--c:'+r[1]+'">'+r[0]+'</span><div><b>'+r[2][en]+'</b><small>'+r[3][en]+'</small></div>'+(r[4]?'<em>'+r[4]+'</em>':'');ul.appendChild(e)})}
fillList();
setInterval(function(){if(document.hidden)return;li=(li+people.length-1)%people.length;people[li][4]++;fillList()},4200);
var apiv=[].slice.call(document.querySelectorAll('.apiv>span')),ab=[].slice.call(document.querySelectorAll('.abar i'));
apiv.forEach(function(s,i){s.style.cursor='pointer';s.onclick=function(){apiv.forEach(function(x){x.classList.remove('on')});s.classList.add('on');ab.forEach(function(x,k){x.classList.toggle('on',k===i)});li=(li+2)%people.length;fillList()}});

// demo chat
var msgs=$('#msgs');
function add(txt,me,st){var m=document.createElement('div');m.className='m'+(me?' me':'')+(st?' st':'');m.textContent=txt;if(!st){var tm=document.createElement('time');tm.textContent=now()+(me?' ✓✓':'');m.appendChild(tm)}msgs.appendChild(m);msgs.scrollTop=msgs.scrollHeight;return m}
function typing(cb){var s=$('#status');s.innerHTML=t('печатает…','typing…');var ty=document.createElement('div');ty.className='m typing';ty.innerHTML='<i></i><i></i><i></i>';msgs.appendChild(ty);msgs.scrollTop=msgs.scrollHeight;setTimeout(function(){ty.remove();s.innerHTML='<span class="ru">в сети</span><span class="en">online</span>';cb();blip()},700+Math.random()*700)}
var R=[
 [/прив|здрав|hi\b|hello|hey|хай|ку\b/i,['Привет! Я Фоня, бот miron1126mess 👋','Hi! I\'m Fonya, the miron1126mess bot 👋']],
 [/умее|можеш|what can|help|помощ/i,['Я умею: болтать, ловить стикеры, звонить (жми трубку сверху), рассказать про мессенджер. Спроси «группы», «каналы», «звонки», «скачать».','I can chat, catch stickers, ring you (tap the phone above) and tell you about the messenger. Ask “groups”, “channels”, “calls”, “download”.']],
 [/групп|group/i,['Группы: создаёшь чат, зовёшь друзей, кидаешь голосовые и стикеры. Всё как надо.','Groups: make a chat, invite friends, send voice notes and stickers. As it should be.']],
 [/канал|channel/i,['Каналы: публикуешь посты, люди подписываются, посты попадают в ленту.','Channels: you post, people subscribe, posts show up in the feed.']],
 [/звон|call|ring/i,['Жми на трубку в шапке чата или на «Позвонить Фоне» ниже 📞','Tap the phone in the chat header or “Call Fonya” below 📞'],ring],
 [/скач|download|windows|android|iphone|mac/i,['Windows, Mac, Android и iPhone: раздел «скачать» внизу страницы ⬇️','Windows, Mac, Android and iPhone: see “download” at the bottom ⬇️']],
 [/тем|dark|темн|light|theme/i,['Переключаю тему 🌗','Switching theme 🌗'],function(){$('#theme').click()}],
 [/кто|who|мирон|miron|автор/i,['Меня сделал Miron1126. Ещё у него есть PhoneLogy, Flash Lab, TechShop, TechVerse и Нумерология.','Miron1126 made me. He also made PhoneLogy, Flash Lab, TechShop, TechVerse and Numerology.']],
 [/спас|thank|thx|сяб/i,['Обращайся 🙂','Any time 🙂']],
 [/как дел|how are/i,['Отлично, сервер не упал 😎','Great, the server is still up 😎']],
 [/шутк|joke|анекдот/i,['Почему программисты путают Хэллоуин и Рождество? Потому что Oct 31 = Dec 25.','Why do programmers mix up Halloween and Christmas? Because Oct 31 = Dec 25.']],
 [/пока|bye|ciao/i,['Пока! Заходи ещё 👋','Bye! Come back soon 👋']]
];
var ST={'👋':['И тебе привет!','Hello to you too!'],'😂':['Ха-ха, сам смеюсь','Haha, same'],'🔥':['Огонь!','Fire!'],'☕':['Кофе-брейк ☕','Coffee break ☕'],'🐈':['Мяу 🐈','Meow 🐈'],'🤖':['Свои 🤖','One of us 🤖'],'🎮':['Сыграй в PhoneLogy!','Go play PhoneLogy!'],'❤️':['❤️❤️','❤️❤️']};
var fall=[['Интересно! Попробуй спросить «что умеешь?»','Interesting! Try asking “what can you do?”'],['Записал 📝','Noted 📝'],['Ага, понял тебя','Got it'],['Хм, а расскажи подробнее?','Hmm, tell me more?']],fi=0;
function reply(txt){for(var i=0;i<R.length;i++)if(R[i][0].test(txt)){var r=R[i];typing(function(){add(t(r[1][0],r[1][1]));if(r[2])setTimeout(r[2],400)});return}var f=fall[fi++%fall.length];typing(function(){add(t(f[0],f[1]))})}
$('#send').onsubmit=function(e){e.preventDefault();var v=$('#inp').value.trim();if(!v)return;add(v,1);$('#inp').value='';reply(v)};
[].forEach.call(document.querySelectorAll('#stickers button'),function(b){b.onclick=function(){var s=b.textContent;add(s,1,1);var a=ST[s];typing(function(){add(t(a[0],a[1]))})}});
setTimeout(function(){add(t('Привет! Это демо miron1126mess. Напиши мне что-нибудь 🙂','Hi! This is the miron1126mess demo. Write me something 🙂'))},600);
applyL();

// sound
var ac;function ctx(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C}if(ac.state==='suspended')ac.resume();return ac}
function tone(f,st,dur,v){var c=ctx();if(!c)return;var o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,c.currentTime+st);g.gain.linearRampToValueAtTime(v||.12,c.currentTime+st+.02);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+st+dur);o.connect(g).connect(c.destination);o.start(c.currentTime+st);o.stop(c.currentTime+st+dur+.05)}
function blip(){if(ac)tone(880,0,.12,.06)}

// call
var card=$('#callcard'),cs=$('#callState'),rt=null,tt=null,sec=0;
function ringOnce(){tone(660,0,.35);tone(880,.4,.35);tone(660,.8,.35)}
function ring(){hang(1);card.classList.add('ringing');cs.textContent=t('вызов…','calling…');ringOnce();rt=setInterval(ringOnce,2200);
 card.scrollIntoView({behavior:'smooth',block:'center'});
 tt=setTimeout(function(){clearInterval(rt);card.classList.remove('ringing');tone(1046,0,.15);sec=0;cs.textContent='00:00';tt=setInterval(function(){sec++;cs.textContent=('0'+(sec/60|0)).slice(-2)+':'+('0'+sec%60).slice(-2);if(sec===3)say()},1000)},6600)}
function say(){cs.textContent+=' · '+t('Фоня: «Алло! Связь отличная»','Fonya: “Hello! Great connection”')}
function hang(silent){clearInterval(rt);clearTimeout(tt);clearInterval(tt);card.classList.remove('ringing');if(!silent){tone(440,0,.25);cs.textContent=t('звонок завершён','call ended')}}
$('#ring').onclick=ring;$('#callBtn').onclick=ring;$('#hang').onclick=function(){hang()};

// tiles flip
var tiles=[].slice.call(document.querySelectorAll('.tile'));
setInterval(function(){if(document.hidden)return;var x=tiles[Math.random()*tiles.length|0];x.classList.remove('flip');void x.offsetWidth;x.classList.add('flip')},2500);
})();
