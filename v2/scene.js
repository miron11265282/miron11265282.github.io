import * as THREE from './lib/three.module.js';
import {RoomEnvironment} from './lib/RoomEnvironment.js';
import {RoundedBoxGeometry} from './lib/RoundedBoxGeometry.js';

try{await Promise.all(['800 40px Unbounded','600 40px "Golos Text"','400 30px "Golos Text"','400 30px "PT Mono"'].map(f=>document.fonts.load(f)))}catch(e){}
const cv=document.getElementById('gl');
let R;
try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});if(!R.getContext())throw 0}catch(e){document.body.classList.add('nogl');throw e}
R.setPixelRatio(Math.min(devicePixelRatio,2));
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();
const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;
const cam=new THREE.PerspectiveCamera(28,1,0.05,50);cam.position.set(0,0,5.2);
const key=new THREE.DirectionalLight(0xffffff,1.6);key.position.set(-2,3,4);scene.add(key);
const warm=new THREE.PointLight(0xffa860,6,8);warm.position.set(2.2,-1,1.5);scene.add(warm);
const stage=new THREE.Group();scene.add(stage);

const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const lerp=THREE.MathUtils.lerp;
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return {c,x:c.getContext('2d'),t,key:''}}
function drawOnce(w,h,f){const o=canvas(w,h);f(o.x,w,h);o.t.needsUpdate=true;return o.t}
function rrect(x,X,Y,w,h,r){x.beginPath();x.roundRect(X,Y,w,h,r)}
function rrShape(w,h,r){const s=new THREE.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return s}
const loader=new THREE.TextureLoader();
const img=n=>{const t=loader.load('img/'+n);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const tvLogo=new Image();tvLogo.src='img/tv-logo.png';

/* ---------------- PHONE ---------------- */
const W=1.62,H=0.78;
const phRig=new THREE.Group();stage.add(phRig);
const ph=new THREE.Group();phRig.add(ph);
const backM=new THREE.MeshPhysicalMaterial({color:0x2c3138,roughness:.38,metalness:.2,clearcoat:1,clearcoatRoughness:.25});
const back=new THREE.Mesh(new RoundedBoxGeometry(W,H,0.014,4,0.1),backM);
const bump=new THREE.Mesh(new RoundedBoxGeometry(0.36,0.36,0.03,4,0.07),new THREE.MeshPhysicalMaterial({color:0x3a4048,roughness:.3,metalness:.5,clearcoat:1}));
bump.position.set(-W/2+0.26,H/2-0.26,-0.02);back.add(bump);
const lensM=new THREE.MeshPhysicalMaterial({color:0x05070a,roughness:.05,metalness:.2,clearcoat:1});
const ringM=new THREE.MeshStandardMaterial({color:0x9aa0a8,metalness:1,roughness:.25});
[[-0.08,0.08],[0.08,0.08],[-0.08,-0.08]].forEach(([x,y])=>{const g=new THREE.CylinderGeometry(0.058,0.058,0.02,40);g.rotateX(Math.PI/2);const ring=new THREE.Mesh(g,ringM);ring.position.set(bump.position.x+x,bump.position.y+y,-0.04);back.add(ring);const g2=new THREE.CylinderGeometry(0.044,0.044,0.022,40);g2.rotateX(Math.PI/2);const l=new THREE.Mesh(g2,lensM);l.position.copy(ring.position);l.position.z-=0.002;back.add(l)});
const copper=new THREE.MeshStandardMaterial({color:0xc07a3a,metalness:1,roughness:.35});
for(let i=0;i<9;i++){const tr=new THREE.Mesh(new THREE.TorusGeometry(0.06+i*0.018,0.005,8,64),copper);tr.position.set(0.25,0,0.01);back.add(tr)}
const nfc=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.46,0.002),new THREE.MeshStandardMaterial({color:0x1b1d21,roughness:.8}));nfc.position.set(0.25,0,0.0075);back.add(nfc);
const logo=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.12),new THREE.MeshBasicMaterial({transparent:true,map:drawOnce(700,120,(c,w,h)=>{c.fillStyle='rgba(255,255,255,.22)';c.font='800 76px Unbounded';c.textAlign='center';c.textBaseline='middle';c.fillText('Miron1126',w/2,h/2+4)})}));
logo.rotation.y=Math.PI;logo.position.set(0.2,-0.05,-0.0075);back.add(logo);
const battTex=drawOnce(640,520,(c,w,h)=>{c.fillStyle='#17191d';c.fillRect(0,0,w,h);c.fillStyle='#F2700C';c.fillRect(0,0,w,70);c.fillStyle='#17191d';c.font='800 40px Unbounded';c.fillText('Miron1126',28,50);c.fillStyle='#e8eaed';c.font='600 52px "Golos Text"';c.fillText('Li-ion 4500 mAh',28,170);c.font='400 30px "Golos Text"';c.fillStyle='#9aa0a8';c.fillText('Не разбирать. Разве что в игре.',28,230);for(let i=0;i<60;i++){c.fillStyle='#e8eaed';c.fillRect(28+i*6,h-120,(i*7%3)+1,80)}});
const darkM=new THREE.MeshStandardMaterial({color:0x22252a,roughness:.6});
const batt=new THREE.Mesh(new RoundedBoxGeometry(0.72,0.6,0.03,3,0.02),[darkM,darkM,darkM,darkM,new THREE.MeshStandardMaterial({map:battTex,roughness:.5}),darkM]);batt.position.set(0.3,-0.02,0);
const pcbTex=drawOnce(1024,1024,(c,w,h)=>{c.fillStyle='#0f4d33';c.fillRect(0,0,w,h);c.strokeStyle='#2f8a5c';c.lineWidth=3;for(let i=0;i<140;i++){let x=rnd()*w,y=rnd()*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<4;k++){rnd()<.5?x+=(rnd()-.5)*260:y+=(rnd()-.5)*260;c.lineTo(x,y)}c.stroke()}c.fillStyle='#c9a64a';for(let i=0;i<220;i++){c.beginPath();c.arc(rnd()*w,rnd()*h,4,0,7);c.fill()}});
const board=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.66,0.016),new THREE.MeshStandardMaterial({map:pcbTex,roughness:.55,metalness:.1}));board.position.set(-0.42,0,0);
const shieldM=new THREE.MeshStandardMaterial({color:0xc8ccd2,metalness:1,roughness:.32});
[[-0.09,0.12,0.26,0.22],[0.12,-0.12,0.2,0.24],[-0.14,-0.17,0.16,0.14],[0.16,0.18,0.14,0.12]].forEach(([x,y,w,h])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.022),shieldM);m.position.set(x,y,0.018);board.add(m)});
const flex=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.05,0.004),new THREE.MeshStandardMaterial({color:0xd98a1e,roughness:.4,metalness:.3}));flex.position.set(0.3,0.25,0.012);board.add(flex);
const inner=new THREE.Group();inner.add(board,batt);
const fsh=rrShape(W,H,0.1);fsh.holes.push(rrShape(W-0.05,H-0.05,0.08));
const metal=new THREE.MeshStandardMaterial({color:0xb9bec6,metalness:1,roughness:.28});
const frame=new THREE.Mesh(new THREE.ExtrudeGeometry(fsh,{depth:0.05,bevelEnabled:true,bevelSize:0.006,bevelThickness:0.006,bevelSegments:3,curveSegments:16}),metal);frame.geometry.translate(0,0,-0.025);
const sideBtn=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.012,0.022),metal);sideBtn.position.set(0.35,H/2+0.006,0);frame.add(sideBtn);
const port=new THREE.Mesh(new THREE.BoxGeometry(0.01,0.1,0.026),new THREE.MeshStandardMaterial({color:0x0a0a0a}));port.position.set(W/2+0.002,0,0);frame.add(port);
const scrM=new THREE.MeshBasicMaterial({toneMapped:false});
const panel=new THREE.Mesh(new RoundedBoxGeometry(W-0.03,H-0.03,0.01,3,0.08),new THREE.MeshStandardMaterial({color:0x050608,roughness:.3}));
const scr=new THREE.Mesh(new THREE.PlaneGeometry(W-0.09,H-0.09),scrM);scr.position.z=0.0055;panel.add(scr);
const glass=new THREE.Mesh(new RoundedBoxGeometry(W-0.01,H-0.01,0.008,3,0.09),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.12,roughness:0,clearcoat:1,envMapIntensity:1.6}));
const layers=[[glass,0.05,0.8],[panel,0.035,0.52],[frame,0,0.17],[inner,-0.012,-0.24],[back,-0.042,-0.72]];
layers.forEach(([m])=>ph.add(m));
// repair mat + cable (Flash Lab)
const matTex=drawOnce(1024,640,(c,w,h)=>{c.fillStyle='#1f7a72';c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=2;for(let x=0;x<w;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.fillStyle='rgba(255,255,255,.55)';for(let x=0;x<w;x+=16)c.fillRect(x,0,2,x%64?10:20);c.font='600 22px "Golos Text"';c.fillText('Flash Lab 7, коврик мастера',30,h-28)});
const mat=new THREE.Mesh(new THREE.PlaneGeometry(2.7,1.7),new THREE.MeshStandardMaterial({map:matTex,roughness:.9,transparent:true}));mat.position.z=-0.06;mat.userData.skip=1;ph.add(mat);
const cable=new THREE.Group();cable.userData.skip=1;ph.add(cable);
const cableM=new THREE.MeshStandardMaterial({color:0xf2f3f5,roughness:.5});
const plug=new THREE.Mesh(new RoundedBoxGeometry(0.16,0.09,0.05,2,0.015),cableM);plug.position.x=0.08;cable.add(plug);
const cord=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,1.3,12),cableM);cord.rotation.z=Math.PI/2;cord.position.x=0.8;cable.add(cord);
cable.position.set(W/2+0.01,0,0);

/* ---------------- PC ---------------- */
const pc=new THREE.Group();stage.add(pc);
const beige=new THREE.MeshStandardMaterial({color:0xd9d0b8,roughness:.55});
const beige2=new THREE.MeshStandardMaterial({color:0xc9bfa5,roughness:.6});
const blackM=new THREE.MeshStandardMaterial({color:0x1b1c1e,roughness:.5});
const mon=new THREE.Group();pc.add(mon);mon.position.set(-0.3,0.12,0);
mon.add(new THREE.Mesh(new RoundedBoxGeometry(1.12,0.92,0.14,4,0.05),beige));
const tube=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.6,0.6,4,1),beige2);tube.rotation.x=Math.PI/2;tube.rotation.y=Math.PI/4;tube.scale.set(1,1,0.8);tube.position.z=-0.36;mon.add(tube);
const monM=new THREE.MeshBasicMaterial({toneMapped:false});
const monScr=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.675),monM);monScr.position.set(0,0.03,0.0705);mon.add(monScr);
const monFrame=new THREE.Mesh(new THREE.PlaneGeometry(0.96,0.73),blackM);monFrame.position.set(0,0.03,0.0702);mon.add(monFrame);
const stand=new THREE.Mesh(new RoundedBoxGeometry(0.5,0.08,0.4,2,0.03),beige2);stand.position.set(0,-0.5,-0.1);mon.add(stand);
const led=new THREE.Mesh(new THREE.SphereGeometry(0.014,12,8),new THREE.MeshBasicMaterial({color:0x34d36a}));led.position.set(0.46,-0.38,0.072);mon.add(led);
const tower=new THREE.Group();pc.add(tower);tower.position.set(0.78,0.02,-0.05);
tower.add(new THREE.Mesh(new RoundedBoxGeometry(0.42,1.04,0.86,3,0.03),beige));
const bay=(y,h)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(0.32,h,0.01),beige2);m.position.set(0,y,0.432);tower.add(m);const s=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.012,0.012),blackM);s.position.set(0,y,0.438);tower.add(s)};
bay(0.36,0.1);bay(0.22,0.1);bay(0.08,0.07);
const pwr=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.02,24),beige2);pwr.rotation.x=Math.PI/2;pwr.position.set(0,-0.22,0.435);tower.add(pwr);
const tled=new THREE.Mesh(new THREE.SphereGeometry(0.012,12,8),new THREE.MeshBasicMaterial({color:0x34d36a}));tled.position.set(0.12,-0.22,0.435);tower.add(tled);
const keyTex=drawOnce(1024,320,(c,w,h)=>{c.fillStyle='#d9d0b8';c.fillRect(0,0,w,h);c.fillStyle='#ece5d2';for(let r=0;r<5;r++)for(let k=0;k<15;k++){c.fillRect(24+k*66,22+r*58,54,46)}c.fillRect(200,22+5*58-10,500,30)});
const kb=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.04,0.32),[beige,beige,new THREE.MeshStandardMaterial({map:keyTex,roughness:.6}),beige,beige,beige]);kb.position.set(-0.3,-0.48,0.55);kb.rotation.x=0.08;pc.add(kb);
pc.scale.setScalar(0.82);
const tsTex=img('ts-desk.jpg');

/* ---------------- screens ---------------- */
const shots={};window.P.forEach(p=>shots[p.id]=img(p.id+'.jpg'));
const fast=canvas(1260,600),boot=canvas(1024,768),reel=canvas(1260,600),chat=canvas(1260,600),numc=canvas(1260,600);
const OS=[["MS-DOS 1.25",1982,"l"],["Windows 98",1998,"u"],["Windows 10",2015,"u"],["Mac System 6",1988,"e"],["OS X El Capitan",2015,"u"],["iOS 5",2011,"r"],["Android 1.5 Cupcake",2009,"e"],["Android 12",2021,"c"],["Tizen",2018,"r"],["EMUI 5",2016,"c"],["ColorOS 13",2022,"c"],["Nothing OS 3.0",2024,"r"],["CyanogenMod 11",2013,"u"],["LineageOS 18.1",2021,"c"],["Firefox OS",2013,"e"],["Ubuntu 4.10",2004,"e"],["Debian 13",2025,"u"],["Zorin OS 17",2023,"c"],["FydeOS",2018,"r"],["HP-UX 11i",2000,"l"],["RISC OS 5",2002,"e"],["Palm webOS",2009,"e"],["KaiOS 2.5",2017,"r"],["Solaris 2.6",1997,"l"]];
const RC={c:'#9aa3ad',u:'#3ddc84',r:'#4aa3ff',e:'#b25cff',l:'#ffb020'};
function portrait(o,f){const x=o.x;x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,1260,600);x.translate(1260,0);x.rotate(Math.PI/2);f(x,600,1260);x.restore();o.t.needsUpdate=true}
function drawFast(p){const k='f'+Math.round(p*100);if(fast.key===k)return;fast.key=k;const x=fast.x,w=1260,h=600;
 x.fillStyle='#050a14';x.fillRect(0,0,w,h);x.fillStyle='#3ddc84';x.font='800 64px Unbounded';x.fillText('FASTBOOT',60,110);
 x.font='400 30px "PT Mono"';x.fillStyle='#9fb4c8';['PRODUCT_NAME - miron','BOOTLOADER - unlocked','SECURE BOOT - no','USB - '+(p>0?'connected':'waiting')].forEach((s,i)=>x.fillText(s,60,180+i*42));
 const st=p<=0?'Подключи кабель':p<1?"Writing 'system'  "+Math.round(p*100)+'%':'Прошивка установлена';
 x.fillStyle=p>=1?'#3ddc84':'#fff';x.font='600 40px "Golos Text"';x.fillText(st,60,430);
 x.fillStyle='#1a2533';rrect(x,60,470,w-120,26,13);x.fill();x.fillStyle='#3ddc84';if(p>0){rrect(x,60,470,(w-120)*p,26,13);x.fill()}fast.t.needsUpdate=true}
function drawBoot(q){// q: 0..1 kb test, then splash part via second arg
 const w=1024,h=768,x=boot.x;
 return (kbP,spl)=>{const k='b'+Math.round(kbP*200)+'_'+Math.round(spl*50);if(boot.key===k)return;boot.key=k;
  if(spl<=0){x.fillStyle='#000';x.fillRect(0,0,w,h);x.fillStyle='#c8c8c8';x.font='400 30px "PT Mono"';
   const L=['Miron BIOS v1.126, Energy Saving Edition','(C) 1995-2026 miron1126','','Main Processor : Pentium MMX 233MHz','Memory Testing : '+String(Math.round(kbP*65536)).padStart(5,' ')+'K'+(kbP>=1?' OK':''),'','Detecting IDE Primary Master  ... '+(kbP>0.6?'TECHVERSE HDD':''),'Detecting IDE Primary Slave   ... '+(kbP>0.8?'CD-ROM 52X':''),'',kbP>=1?'Loading TechVerse...':''];
   L.forEach((s,i)=>x.fillText(s,40,70+i*44));x.fillStyle='#c8c8c8';x.fillText('Press DEL to enter SETUP',40,h-40);if(kbP<1&&Math.round(kbP*40)%2)x.fillRect(40,70+10*44-26,18,30)}
  else{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0b1b3a');g.addColorStop(1,'#1d0b3a');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=Math.min(1,spl*2);
   if(tvLogo.complete)x.drawImage(tvLogo,w/2-96,h/2-170,192,192);x.fillStyle='#fff';x.font='800 72px Unbounded';x.textAlign='center';x.fillText('TechVerse',w/2,h/2+90);x.font='400 28px "Golos Text"';x.fillStyle='#b9c4ff';x.fillText('Открываем кейсы с операционками',w/2,h/2+140);
   x.fillStyle='#ffffff22';x.fillRect(w/2-200,h/2+190,400,8);x.fillStyle='#ffd34d';x.fillRect(w/2-200,h/2+190,400*spl,8);x.textAlign='left';x.globalAlpha=1}
  boot.t.needsUpdate=true}}
const drawBootF=drawBoot();
function drawReel(t){const x=reel.x,w=1260,h=600;x.fillStyle='#07070c';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='800 40px Unbounded';x.fillText('TechVerse',40,70);x.font='400 26px "Golos Text"';x.fillStyle='#9aa3ad';x.fillText('Кейс: «Все эпохи»',40,110);
 const cw=210,off=(t*420)%(cw*OS.length);for(let i=-1;i<8;i++){const n=Math.floor((off/cw))+i,o=OS[((n%OS.length)+OS.length)%OS.length],X=i*cw-(off%cw)+20,Y=170;
  x.fillStyle='#15151f';rrect(x,X,Y,cw-20,300,16);x.fill();x.fillStyle=RC[o[2]];x.fillRect(X,Y+290,cw-20,10);
  x.fillStyle=RC[o[2]];x.globalAlpha=.18;rrect(x,X+30,Y+30,cw-80,130,14);x.fill();x.globalAlpha=1;x.fillStyle='#fff';x.font='600 22px "Golos Text"';
  const words=o[0].split(' ');let line='',ly=Y+200;words.forEach(wd=>{if(x.measureText(line+wd).width>cw-50){x.fillText(line,X+16,ly);ly+=28;line=''}line+=wd+' '});x.fillText(line,X+16,ly);x.fillStyle='#9aa3ad';x.font='400 20px "Golos Text"';x.fillText(o[1],X+16,Y+270)}
 x.fillStyle='#ffd34d';x.fillRect(w/2-3,150,6,340);reel.t.needsUpdate=true}
function drawChat(q){const k='c'+Math.round(q*120);if(chat.key===k)return;chat.key=k;
 portrait(chat,(x,w,h)=>{const msg='Скачай miron1126mess, он бесплатный';
  if(q<0.66){x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#1aa0e0';x.fillRect(0,0,w,130);x.fillStyle='#fff';x.font='600 36px "Golos Text"';x.fillText('Фоня',120,80);x.beginPath();x.arc(66,66,34,0,7);x.fill();x.fillStyle='#1aa0e0';x.font='800 34px Unbounded';x.fillText('Ф',52,80);
   const bub=(t,y,me)=>{x.font='400 30px "Golos Text"';const lines=[];let l='';t.split(' ').forEach(wd=>{if(x.measureText(l+wd).width>360){lines.push(l);l=''}l+=wd+' '});lines.push(l);const bw=Math.min(420,Math.max(...lines.map(s=>x.measureText(s).width))+40),bh=lines.length*40+28,bx=me?w-bw-30:30;
    x.fillStyle=me?'#1aa0e0':'#eef1f5';rrect(x,bx,y,bw,bh,22);x.fill();x.fillStyle=me?'#fff':'#15171b';lines.forEach((s,i)=>x.fillText(s,bx+20,y+46+i*40));return y+bh+20};
   let y=bub('Привет! Я Фоня из miron1126mess',170,0);y=bub('Что умеешь?',y,1);y=bub('Чаты, группы, каналы, голосовые и звонки',y,0);
   const typed=msg.slice(0,Math.round(cl(q/0.42)*msg.length));if(q>0.45){y=bub(msg,y,1);x.fillStyle='#1aa0e0';x.font='400 24px "Golos Text"';x.fillText('доставлено ✓✓',w-230,y)}
   x.fillStyle='#f2f4f7';x.fillRect(0,h-130,w,130);x.fillStyle='#fff';rrect(x,24,h-105,w-150,80,40);x.fill();x.fillStyle='#15171b';x.font='400 30px "Golos Text"';x.fillText(q>0.45?'':typed+(Math.round(q*60)%2?'|':''),50,h-52);
   x.fillStyle='#1aa0e0';x.beginPath();x.arc(w-64,h-65,40,0,7);x.fill()}
  else{const a=cl((q-0.66)/0.15);x.fillStyle='#fff';x.fillRect(0,0,w,h);x.globalAlpha=a;x.fillStyle='#15171b';x.font='600 30px "Golos Text"';x.fillText('miron1126mess',40,80);x.font='300 70px "Golos Text"';x.fillText('чаты',40,190);x.fillStyle='#9aa3ad';x.fillText('  группы',190,190);
   [['Ф','#1aa0e0','Фоня','Скачай miron1126mess...'],['М','#e0457b','Мирон','завтра выкладываю обнову'],['T','#7a3df0','TechVerse','вышла 5.3.2'],['P','#00a37a','PhoneLogy','кто починил 100 телефонов?'],['К','#f08a24','Кодеры','голосовое 0:14'],['N','#e3a21a','Нумерология','число дня: 7']].forEach((r,i)=>{const y=260+i*150;x.fillStyle=r[1];x.fillRect(40,y,100,100);x.fillStyle='#fff';x.font='600 44px "Golos Text"';x.fillText(r[0],74,y+66);x.fillStyle='#15171b';x.font='600 34px "Golos Text"';x.fillText(r[2],170,y+40);x.fillStyle='#6b7280';x.font='400 28px "Golos Text"';x.fillText(r[3],170,y+86)});
   x.fillStyle='#1aa0e0';x.beginPath();x.arc(w-90,h-110,50,0,7);x.fill();x.fillStyle='#fff';x.font='300 64px "Golos Text"';x.fillText('+',w-110,h-88);x.globalAlpha=1}})}
// numerology for today
const today=new Date(),dd=today.getDate(),mm=today.getMonth()+1,yy=today.getFullYear();
const dsum=n=>String(n).split('').reduce((a,b)=>a+ +b,0);
const red=n=>{while(n>9&&n!==11&&n!==22)n=dsum(n);return n};
const dayNum=red(dsum(dd)+dsum(mm)+dsum(yy));
const MEAN={1:'День начинать новое',2:'День договариваться',3:'День творить',4:'День наводить порядок',5:'День перемен',6:'День помогать близким',7:'День подумать и разобраться',8:'День для денег и дел',9:'День закончить начатое',11:'День интуиции',22:'День больших планов'};
const ds=String(dd)+String(mm)+String(yy),a=dsum(ds),b=dsum(a),c=Math.abs(a-2*+String(dd)[0]),d=dsum(c);
const all=ds+a+b+c+d,cnt=[0,0,0,0,0,0,0,0,0,0];all.split('').forEach(ch=>cnt[+ch]++);
const CELL={1:'характер',2:'энергия',3:'интерес',4:'здоровье',5:'логика',6:'труд',7:'удача',8:'долг',9:'память'};
function drawNum(q){const k='n'+Math.round(q*60);if(numc.key===k)return;numc.key=k;portrait(numc,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f4f7fb');g.addColorStop(1,'#dfe9f7');x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle='#15171b';x.font='600 30px "Golos Text"';x.fillText('Нумерология',40,80);x.fillStyle='#6b7280';x.font='400 28px "Golos Text"';x.fillText('Сегодня, '+today.toLocaleDateString('ru-RU',{day:'numeric',month:'long'}),40,140);
 x.fillStyle='#1aa0e0';x.font='800 300px Unbounded';x.textAlign='center';x.fillText(String(dayNum),w/2,560);x.textAlign='left';x.fillStyle='#15171b';x.font='600 40px "Golos Text"';x.fillText('Число дня',40,660);x.font='400 32px "Golos Text"';x.fillStyle='#374151';
 const m=MEAN[dayNum];x.fillText(m,40,720);x.fillStyle='#1aa0e0';rrect(x,40,h-200,w-80,100,20);x.fill();x.fillStyle='#fff';x.font='600 32px "Golos Text"';x.fillText('Мой квадрат Пифагора',80,h-138)})}
// digit cards (Pythagorean square of today's date)
const digits=new THREE.Group();stage.add(digits);
const ORDER=[1,4,7,2,5,8,3,6,9];
ORDER.forEach((n,i)=>{const t=drawOnce(256,256,(x,w,h)=>{x.fillStyle='#ffffff';rrect(x,8,8,w-16,h-16,28);x.fill();x.strokeStyle='#d6dbe2';x.lineWidth=3;x.stroke();x.fillStyle=cnt[n]?'#15171b':'#b8bec7';x.font=(cnt[n]>3?'800 48px':'800 64px')+' Unbounded';x.textAlign='center';x.fillText(cnt[n]?String(n).repeat(cnt[n]):'—',w/2,138);x.fillStyle='#6b7280';x.font='500 26px "Golos Text"';x.fillText(CELL[n],w/2,204)});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.userData.grid=new THREE.Vector3((i%3-1)*0.36,(1-Math.floor(i/3))*0.36,0);s.userData.from=new THREE.Vector3((rnd()-.5)*0.4,(rnd()-.5)*0.4,-0.2);s.userData.d=i*0.04;digits.add(s)});

/* ---------------- morph cubes ---------------- */
const NC=1500;
const cubes=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:0xF2700C,emissive:0x6a2600,roughness:.45,metalness:.2}),NC);
cubes.frustumCulled=false;stage.add(cubes);cubes.visible=false;
const cr=[];for(let i=0;i<NC;i++)cr.push({d:rnd()*0.35,h:0.15+rnd()*0.5,s:0.018+rnd()*0.03,r:rnd()*6,sp:(rnd()-.5)*8});
function sample(root){root.updateMatrixWorld(true);stage.updateMatrixWorld(true);const inv=stage.matrixWorld.clone().invert(),parts=[];let tot=0;
 root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;let p=o;while(p&&p!==root){if(p.userData.skip)return;p=p.parent}if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,s=new THREE.Vector3();b.getSize(s);const ws=new THREE.Vector3();o.getWorldScale(ws);s.multiply(ws);const a=2*(s.x*s.y+s.y*s.z+s.x*s.z)+1e-4;tot+=a;parts.push({o,b,a})});
 const out=[];for(let i=0;i<NC;i++){let r=rnd()*tot,pp=parts[0];for(const p of parts){if((r-=p.a)<=0){pp=p;break}}const b=pp.b,v=new THREE.Vector3(lerp(b.min.x,b.max.x,rnd()),lerp(b.min.y,b.max.y,rnd()),lerp(b.min.z,b.max.z,rnd()));const ax=Math.floor(rnd()*3),k=['x','y','z'][ax];v[k]=rnd()<.5?b.min[k]:b.max[k];v.applyMatrix4(pp.o.matrixWorld).applyMatrix4(inv);out.push(v)}return out}
const dummy=new THREE.Object3D();
function morph(m,A,B,t){cubes.visible=m>0&&m<1;if(!cubes.visible)return;for(let i=0;i<NC;i++){const c=cr[i],u=cl((m-c.d)/0.65),e=ease(u);dummy.position.lerpVectors(A[i],B[i],e);dummy.position.y+=Math.sin(Math.PI*e)*c.h;dummy.position.x+=Math.sin(Math.PI*e)*Math.sin(c.r)*0.25;
 dummy.rotation.set(c.r+e*c.sp,c.r*2+e*c.sp,0);dummy.scale.setScalar(c.s*(0.35+0.9*Math.sin(Math.PI*u)));dummy.updateMatrix();cubes.setMatrixAt(i,dummy.matrix)}cubes.instanceMatrix.needsUpdate=true}

/* ---------------- poses ---------------- */
const POSE={front:{p:[0,0,0],r:[0.16,-0.32,-0.08],s:1.08},expl:{p:[-0.1,0,0],r:[0.42,-1.02,-0.12],s:0.92},mat:{p:[0,-0.1,0],r:[-1.05,0,0.05],s:1.05},spin:{p:[0,0,0],r:[0.12,0,0],s:1},chat:{p:[0,0.02,0],r:[0.08,-0.28,Math.PI/2],s:0.92},num:{p:[-0.55,0,0],r:[0.1,0.32,Math.PI/2],s:0.8},end:{p:[0,0,0],r:[0.16,-0.4,-0.08],s:1}};
function setPose(o,A,B,t){const a=POSE[A],b=POSE[B];o.position.set(lerp(a.p[0],b.p[0],t),lerp(a.p[1],b.p[1],t),lerp(a.p[2],b.p[2],t));o.rotation.set(lerp(a.r[0],b.r[0],t),lerp(a.r[1],b.r[1],t),lerp(a.r[2],b.r[2],t));o.scale.setScalar(lerp(a.s,b.s,t))}
const PCR={r:[0.08,-0.42,0]};
function pcPose(face){pc.rotation.set(lerp(PCR.r[0],0,face),lerp(PCR.r[1],0,face),0);pc.position.set(0,0,0)}
// reference samples
setPose(ph,'mat','mat',0);layers.forEach(([m,z])=>m.position.z=z);const S_PHONE_MAT=sample(ph);
pcPose(0);const S_PC=sample(pc);
setPose(ph,'spin','spin',0);const S_PHONE_SPIN=sample(ph);

/* ---------------- scroll ---------------- */
let sp=0,tsp=0,mx=0,my=0,mobile=false;
const secs=()=>[...document.querySelectorAll('.ch,.end')];
function measure(){const s=secs(),y=scrollY+innerHeight*.5;let f=0;for(let k=0;k<s.length;k++){const e=s[k];if(y>=e.offsetTop)f=k+cl((y-e.offsetTop)/e.offsetHeight)}return f}
addEventListener('scroll',()=>{tsp=measure()},{passive:true});
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){const w=innerWidth,h=innerHeight;mobile=w<820;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=mobile?44:28;cam.updateProjectionMatrix();tsp=measure()}
addEventListener('resize',size);size();sp=tsp;
const rail=[...document.querySelectorAll('#rail button')];
const sh=new THREE.Mesh(new THREE.PlaneGeometry(3.4,1.4),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:drawOnce(256,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,4,w/2,h/2,w/2);g.addColorStop(0,'rgba(20,24,30,.42)');g.addColorStop(1,'rgba(20,24,30,0)');c.fillStyle=g;c.fillRect(0,0,w,h)})}));
sh.rotation.x=-Math.PI/2;scene.add(sh);
const camT=new THREE.Vector3(),wp=new THREE.Vector3();

function loop(now){const t=now*0.001;
 sp+=(tsp-sp)*0.1;if(Math.abs(tsp-sp)<1e-4)sp=tsp;
 const k=Math.min(7,Math.floor(sp)),q=sp-Math.floor(sp);
 document.body.classList.toggle('deep',sp>0.9&&sp<7);document.body.classList.toggle('zoom',k===4&&q>0.1&&q<0.7);
 rail.forEach((b,i)=>b.classList.toggle('on',i===k-1));
 // defaults
 let phoneVis=true,pcVis=false,e=0,matA=0,cab=0,zoom=0,face=0,digitT=0;cubes.visible=false;
 scrM.map=shots.phonelogy;
 if(k===0){setPose(ph,'front','front',0)}
 else if(k===1){const u=ease(cl(q*1.7));setPose(ph,'front','expl',u);e=u}
 else if(k===2){const u=ease(cl(q/0.3));setPose(ph,'expl','mat',u);e=1-u;matA=cl((u-0.6)/0.4);cab=ease(cl((q-0.28)/0.14));const p=cl((q-0.42)/0.45);if(q>0.12){drawFast(cab<1?0:p);scrM.map=fast.t}}
 else if(k===3){const m=cl((q-0.04)/0.46);setPose(ph,'mat','mat',0);drawFast(1);scrM.map=fast.t;matA=1-cl(m*5);cab=matA;phoneVis=m<0.1;pcVis=m>0.9;pcPose(0);morph(m,S_PHONE_MAT,S_PC);monM.map=tsTex}
 else if(k===4){const zi=ease(cl(q/0.14)),zo=ease(cl((q-0.62)/0.1));zoom=zi*(1-zo);face=zoom;pcPose(face);const m=cl((q-0.72)/0.2);
  const kbP=cl((q-0.13)/0.3),spl=cl((q-0.46)/0.14);if(q<0.1){monM.map=tsTex}else{drawBootF(kbP,spl);monM.map=boot.t}
  pcVis=m<0.1;phoneVis=m>0.9;morph(m,S_PC,S_PHONE_SPIN);setPose(ph,'spin','spin',0);ph.rotation.y=m>=1?Math.sin(t*0.9)*0.6:0;drawReel(t);scrM.map=reel.t}
 else if(k===5){const u=ease(cl(q/0.22));setPose(ph,'spin','chat',u);if(q<0.12){drawReel(t);scrM.map=reel.t}else{drawChat(cl((q-0.14)/0.8));scrM.map=chat.t}}
 else if(k===6){const u=ease(cl(q/0.25));setPose(ph,'chat','num',u);if(q<0.1){drawChat(1);scrM.map=chat.t}else{drawNum(q);scrM.map=numc.t}digitT=cl((q-0.15)/0.5)}
 else{const u=ease(cl(q/0.35));setPose(ph,'num','end',u);digitT=1-cl(q/0.2);if(q<0.15){drawNum(1);scrM.map=numc.t}}
 layers.forEach(([m,z,s])=>m.position.z=z+s*e);
 mat.material.opacity=matA;mat.visible=matA>0.01;cable.visible=cab>0.01;cable.scale.x=Math.max(cab,0.001);cable.position.x=W/2+0.01+(1-cab)*0.6;
 ph.visible=phoneVis;pc.visible=pcVis;
 // digits
 digits.visible=digitT>0;digits.position.set(mobile?0.38:0.42,mobile?-0.15:0,0.1);digits.children.forEach(s=>{const u=ease(cl((digitT-s.userData.d)/0.6));s.position.lerpVectors(new THREE.Vector3(-0.55,0,-0.1).add(s.userData.from),s.userData.grid,u);s.scale.setScalar((mobile?0.26:0.3)*u);s.material.opacity=u});
 if(mobile&&k===6){digits.scale.setScalar(0.8)}else digits.scale.setScalar(1);
 // stage placement + idle
 const bx=mobile?0:0.62,by=mobile?0.78:0.02;
 stage.position.set(bx,by+Math.sin(t*1.1)*0.02*(1-zoom),0);
 stage.rotation.set(my*0.12*(1-zoom),mx*0.3*(1-zoom),0);
 stage.scale.setScalar(mobile?0.62:1);
 // camera zoom into the CRT
 cam.position.set(0,0,5.2);
 if(zoom>0){stage.updateMatrixWorld(true);monScr.getWorldPosition(wp);const sc=0.675*0.82*(mobile?0.62:1),vh=2*Math.tan(THREE.MathUtils.degToRad(cam.fov/2)),d=Math.max(sc/(0.62*vh),0.9*0.82*(mobile?0.62:1)/(0.94*vh*cam.aspect));
  camT.set(wp.x-(mobile?0:0.2*d*vh*cam.aspect),wp.y-(mobile?0.22*d*vh:0),wp.z+d);cam.position.lerp(camT,zoom)}
 sh.position.set(bx,-0.82,0);sh.visible=!mobile&&zoom<0.2&&k!==6;
 R.render(scene,cam);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.__sp=()=>sp;
