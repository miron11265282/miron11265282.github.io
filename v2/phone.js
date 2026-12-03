import * as THREE from './lib/three.module.js';
import {RoomEnvironment} from './lib/RoomEnvironment.js';
import {RoundedBoxGeometry} from './lib/RoundedBoxGeometry.js';

try{await Promise.all([document.fonts.load('800 40px Unbounded'),document.fonts.load('600 52px "Golos Text"'),document.fonts.load('400 30px "Golos Text"')])}catch(e){}
const cv=document.getElementById('gl');
let R;
try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){document.body.classList.add('nogl');cv.remove();throw e}
R.setPixelRatio(Math.min(devicePixelRatio,2));
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
R.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();
const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;
const cam=new THREE.PerspectiveCamera(28,1,0.1,50);cam.position.set(0,0,5.2);
const key=new THREE.DirectionalLight(0xffffff,1.6);key.position.set(-2,3,4);scene.add(key);
const warm=new THREE.PointLight(0xffa860,6,8);warm.position.set(2.2,-1,1.5);scene.add(warm);

const W=1.62,H=0.78,D=0.085;
const rig=new THREE.Group();scene.add(rig);
const ph=new THREE.Group();rig.add(ph);

function cnv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
function rr(x,w,h,r){const s=new THREE.Shape();s.moveTo(x-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return s}

// back cover
const backM=new THREE.MeshPhysicalMaterial({color:0x2c3138,roughness:.38,metalness:.2,clearcoat:1,clearcoatRoughness:.25});
const back=new THREE.Mesh(new RoundedBoxGeometry(W,H,0.014,4,0.1),backM);
const bump=new THREE.Mesh(new RoundedBoxGeometry(0.36,0.36,0.03,4,0.07),new THREE.MeshPhysicalMaterial({color:0x3a4048,roughness:.3,metalness:.5,clearcoat:1}));
bump.position.set(-W/2+0.26,H/2-0.26,-0.02);back.add(bump);
const lensM=new THREE.MeshPhysicalMaterial({color:0x05070a,roughness:.05,metalness:.2,clearcoat:1});
const ringM=new THREE.MeshStandardMaterial({color:0x9aa0a8,metalness:1,roughness:.25});
[[-0.08,0.08],[0.08,0.08],[-0.08,-0.08]].forEach(([x,y])=>{const g=new THREE.CylinderGeometry(0.058,0.058,0.02,40);g.rotateX(Math.PI/2);const ring=new THREE.Mesh(g,ringM);ring.position.set(bump.position.x+x,bump.position.y+y,-0.04);back.add(ring);const g2=new THREE.CylinderGeometry(0.044,0.044,0.022,40);g2.rotateX(Math.PI/2);const l=new THREE.Mesh(g2,lensM);l.position.copy(ring.position);l.position.z-=0.002;back.add(l)});
const logo=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.12),new THREE.MeshBasicMaterial({transparent:true,map:cnv(700,120,(c,w,h)=>{c.fillStyle='rgba(255,255,255,.22)';c.font='800 76px Unbounded';c.textAlign='center';c.textBaseline='middle';c.fillText('Miron1126',w/2,h/2+4)})}));
// wireless charging coil on the inner side
const copper=new THREE.MeshStandardMaterial({color:0xc07a3a,metalness:1,roughness:.35});
for(let i=0;i<9;i++){const tr=new THREE.Mesh(new THREE.TorusGeometry(0.06+i*0.018,0.005,8,64),copper);tr.position.set(0.25,0,0.01);back.add(tr)}
const nfc=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.46,0.002),new THREE.MeshStandardMaterial({color:0x1b1d21,roughness:.8}));nfc.position.set(0.25,0,0.0075);back.add(nfc);
logo.rotation.y=Math.PI;logo.position.set(0.2,-0.05,-0.0075);back.add(logo);

// battery
const battTex=cnv(640,520,(c,w,h)=>{c.fillStyle='#17191d';c.fillRect(0,0,w,h);c.fillStyle='#F2700C';c.fillRect(0,0,w,70);c.fillStyle='#17191d';c.font='800 40px Unbounded';c.fillText('Miron1126',28,50);c.fillStyle='#e8eaed';c.font='600 52px "Golos Text"';c.fillText('Li-ion 4500 mAh',28,170);c.font='400 30px "Golos Text"';c.fillStyle='#9aa0a8';c.fillText('Не разбирать. Разве что в игре.',28,230);
 for(let i=0;i<60;i++){c.fillStyle='#e8eaed';c.fillRect(28+i*6,h-120,(i*7%3)+1,80)}c.strokeStyle='#F2700C';c.lineWidth=6;c.beginPath();c.moveTo(w-130,h-130);c.lineTo(w-80,h-200);c.lineTo(w-30,h-130);c.closePath();c.stroke()});
const batt=new THREE.Mesh(new RoundedBoxGeometry(0.72,0.6,0.03,3,0.02),[0,0,0,0,new THREE.MeshStandardMaterial({map:battTex,roughness:.5}),new THREE.MeshStandardMaterial({color:0x17191d})].map(m=>m||new THREE.MeshStandardMaterial({color:0x22252a,roughness:.6})));
batt.position.set(0.3,-0.02,0);

// board
const pcbTex=cnv(1024,1024,(c,w,h)=>{c.fillStyle='#0f4d33';c.fillRect(0,0,w,h);let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
 c.strokeStyle='#2f8a5c';c.lineWidth=3;for(let i=0;i<140;i++){let x=r()*w,y=r()*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<4;k++){r()<.5?x+=(r()-.5)*260:y+=(r()-.5)*260;c.lineTo(x,y)}c.stroke()}
 c.fillStyle='#c9a64a';for(let i=0;i<220;i++){c.beginPath();c.arc(r()*w,r()*h,4,0,7);c.fill()}
 c.fillStyle='#e6e6e6';c.font='26px "Golos Text"';c.fillText('MIRON1126 MAIN REV 15',40,h-40)});
const pcbM=new THREE.MeshStandardMaterial({map:pcbTex,roughness:.55,metalness:.1});
const board=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.66,0.016),pcbM);board.position.set(-0.42,0,0);
const shieldM=new THREE.MeshStandardMaterial({color:0xc8ccd2,metalness:1,roughness:.32});
[[-0.09,0.12,0.26,0.22],[0.12,-0.12,0.2,0.24],[-0.14,-0.17,0.16,0.14],[0.16,0.18,0.14,0.12]].forEach(([x,y,w,h])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.022),shieldM);m.position.set(x,y,0.018);board.add(m)});
const chip=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.12,0.012),new THREE.MeshStandardMaterial({color:0x101114,roughness:.4}));chip.position.set(0.18,0.0,0.014);board.add(chip);
const flexM=new THREE.MeshStandardMaterial({color:0xd98a1e,roughness:.4,metalness:.3});
const flex=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.05,0.004),flexM);flex.position.set(0.3,0.25,0.012);board.add(flex);
const inner=new THREE.Group();inner.add(board,batt);

// frame
const fs=rr(0,W,H,0.1);fs.holes.push(rr(0,W-0.05,H-0.05,0.08));
const frame=new THREE.Mesh(new THREE.ExtrudeGeometry(fs,{depth:0.05,bevelEnabled:true,bevelSize:0.006,bevelThickness:0.006,bevelSegments:3,curveSegments:16}),new THREE.MeshStandardMaterial({color:0xb9bec6,metalness:1,roughness:.28}));
frame.geometry.translate(0,0,-0.025);
const btn=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.012,0.022),frame.material);btn.position.set(0.35,H/2+0.006,0);frame.add(btn);

// display
const loader=new THREE.TextureLoader();
const tex=P.map(p=>{const t=loader.load('img/'+p.id+'.jpg');t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t});
const scrM=new THREE.MeshBasicMaterial({map:tex[0],toneMapped:false});
const panel=new THREE.Mesh(new RoundedBoxGeometry(W-0.03,H-0.03,0.01,3,0.08),new THREE.MeshStandardMaterial({color:0x050608,roughness:.3}));
const scr=new THREE.Mesh(new THREE.PlaneGeometry(W-0.09,H-0.09),scrM);scr.position.z=0.0055;panel.add(scr);
const glass=new THREE.Mesh(new RoundedBoxGeometry(W-0.01,H-0.01,0.008,3,0.09),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.12,roughness:0,metalness:0,clearcoat:1,envMapIntensity:1.6}));
const layers=[[glass,0.05],[panel,0.035],[frame,0],[inner,-0.012],[back,-0.042]];
const spread=[0.8,0.52,0.17,-0.24,-0.72];
layers.forEach(([m])=>ph.add(m));

// contact shadow
const sh=new THREE.Mesh(new THREE.PlaneGeometry(3.4,1.4),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:cnv(256,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,4,w/2,h/2,w/2);g.addColorStop(0,'rgba(20,24,30,.42)');g.addColorStop(1,'rgba(20,24,30,0)');c.fillStyle=g;c.fillRect(0,0,w,h)})}));
sh.rotation.x=-Math.PI/2;sh.position.y=-0.85;scene.add(sh);

// scroll state
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
let sp=0,tsp=0,mx=0,my=0,cur=0,flip=0,mobile=false;
const secs=()=>[...document.querySelectorAll('.ch,.end')];
function measure(){const s=secs(),y=scrollY+innerHeight*.5;let f=0;for(let k=0;k<s.length;k++){const e=s[k];if(y>=e.offsetTop){f=k+cl((y-e.offsetTop)/e.offsetHeight)}}return f}
addEventListener('scroll',()=>{tsp=measure()},{passive:true});
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){const w=innerWidth,h=innerHeight;mobile=w<820;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=mobile?44:28;cam.updateProjectionMatrix();tsp=measure()}
addEventListener('resize',size);size();sp=tsp;

const rail=[...document.querySelectorAll('#rail button')];
const N=P.length,FIRST=2;// section index of first project
let shown=0,fade=1;
function loop(t){
 sp+=(tsp-sp)*0.09;
 // phases: 0 intro, 0.5..1.6 open, 2..2+N projects, end close
 const open=ease(cl((sp-0.45)/1.1));
 const close=ease(cl(sp-(FIRST+N-0.45)));
 const e=open*(1-close);
 const pi=cl(Math.floor(sp-FIRST+0.5),0,N-1);
 document.body.classList.toggle('deep',sp>1.3&&sp<FIRST+N-0.2);
 rail.forEach((b,i)=>b.classList.toggle('on',i===pi&&sp>1.5));
 if(pi!==shown){fade-=0.12;if(fade<=0){shown=pi;scrM.map=tex[shown];fade=0.01}}else fade=Math.min(1,fade+0.08);
 scrM.color.setScalar(0.25+0.75*fade);
 // explode
 layers.forEach(([m,z],i)=>{m.position.z=z+spread[i]*e});
 inner.position.x=0;
 // pose
 const tt=t*0.001;
 const idle=Math.sin(tt*0.8)*0.05;
 const baseX=mobile?0:0.62;
 rig.position.set(baseX*(1-0.3*e),(mobile?0.5+0.9*close:0.02)+Math.sin(tt*1.1)*0.025,0);
 const ry=THREE.MathUtils.lerp(-0.32,-1.02,e)+mx*0.35+idle;
 const rx=THREE.MathUtils.lerp(0.16,0.42,e)+my*0.2;
 ph.rotation.set(rx,ry,THREE.MathUtils.lerp(-0.08,-0.12,e));
 const s=(mobile?0.78*(1-0.45*close):1)*THREE.MathUtils.lerp(1.08,0.92,e);ph.scale.setScalar(s);
 sh.position.x=rig.position.x;sh.scale.setScalar(1-0.3*e);sh.material.opacity=1-0.5*e;sh.position.y=-0.8;sh.visible=!mobile;
 R.render(scene,cam);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
