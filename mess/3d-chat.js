// miron1126mess demo: type here, the chat runs on the 3D phone.
(function(){
var c=document.createElement('canvas');c.width=600;c.height=1260;var x=c.getContext('2d');window.WCANVAS=c;
var msgs=[{m:0,t:'Привет! Я Фоня. Напиши что-нибудь, я отвечу.'}],typing=false;
var R=[[/привет|здрав|хай|hello|hi/i,'Привет-привет! Как дела?'],[/дела|как ты/i,'Отлично, сижу в мессенджере, который Мирон написал сам.'],[/звон|call/i,'Звонки есть: голосовые, прямо из чата. Нажми трубку в приложении.'],[/скач|устан|где/i,'Ниже на сайте есть кнопки для Windows, Mac, Android и iPhone.'],[/канал|групп/i,'Можно делать группы и каналы, а ещё есть лента.'],[/стик|смайл/i,'Стикеры есть, свои тоже можно.'],[/кто|мирон/i,'Мирон делает игры про технику и вот этот мессенджер.'],[/спасиб|thanks/i,'Обращайся!']];
var D=['Интересно! Расскажи ещё.','Записал. А что ещё умеешь?','Ха, понял тебя.','Сообщение доставлено, галочки синие.'];
function wrap(t,W){var w=t.split(' '),L=[],l='';x.font='500 28px "Golos Text"';w.forEach(function(s){if(x.measureText(l+s).width>W&&l){L.push(l.trim());l=''}l+=s+' '});L.push(l.trim());return L}
function draw(){x.fillStyle='#eef2f6';x.fillRect(0,0,600,1260);x.fillStyle='#1aa0e0';x.fillRect(0,0,600,130);x.fillStyle='#fff';x.beginPath();x.arc(66,66,34,0,7);x.fill();
 x.fillStyle='#1aa0e0';x.font='800 34px Unbounded';x.fillText('Ф',52,80);x.fillStyle='#fff';x.font='600 34px "Golos Text"';x.fillText('Фоня',120,62);x.font='400 24px "Golos Text"';x.fillText(typing?'печатает…':'в сети',120,98);
 var y=1150,list=msgs.slice(-9);for(var i=list.length-1;i>=0;i--){var m=list[i],L=wrap(m.t,400),h=L.length*36+28,w=0;L.forEach(function(l){w=Math.max(w,x.measureText(l).width)});w+=36;y-=h;if(y<140)break;
  var X=m.m?600-24-w:24;x.fillStyle=m.m?'#1aa0e0':'#fff';x.beginPath();x.roundRect?x.roundRect(X,y,w,h,22):x.rect(X,y,w,h);x.fill();x.fillStyle=m.m?'#fff':'#15171B';L.forEach(function(l,j){x.fillText(l,X+18,y+42+j*36)});
  if(m.m){x.fillStyle='#fff';x.font='600 20px "Golos Text"';x.fillText('✓✓',X+w-46,y+h-8);x.font='500 28px "Golos Text"'}y-=16}
 x.fillStyle='#fff';x.fillRect(0,1180,600,80);x.fillStyle='#8b95a1';x.font='400 26px "Golos Text"';x.fillText('Сообщение',30,1230);x.fillStyle='#1aa0e0';x.beginPath();x.arc(550,1220,28,0,7);x.fill();window.WDIRTY=1}
var inp=document.getElementById('mi'),btn=document.getElementById('ms');
function send(){var t=inp.value.trim();if(!t)return;inp.value='';msgs.push({m:1,t:t.slice(0,140)});draw();typing=true;setTimeout(draw,300);
 var a=D[Math.random()*D.length|0];R.some(function(r){if(r[0].test(t)){a=r[1];return true}});setTimeout(function(){typing=false;msgs.push({m:0,t:a});draw()},900+Math.random()*700)}
btn.onclick=send;inp.onkeydown=function(e){if(e.key==='Enter')send()};
document.fonts&&document.fonts.ready.then(draw);draw();
})();
