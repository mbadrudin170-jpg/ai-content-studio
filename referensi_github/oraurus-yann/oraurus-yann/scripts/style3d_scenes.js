// ORAURUS-YANN - scene layer: reads a JSON script, builds characters/vehicles/worlds, renders frame f.
// Everything is deterministic from the frame number (no Math.random) so frames can be rendered in parallel.
'use strict';
let CFG=null;
const ID=x=>x;
// ---------- Indonesian names -> engine names ----------
const KENDARAAN={matic_retro:'retro',matic_sport:'sport',matic_bulat:'bulat',bebek:'bebek'};
const BESAR={mobil:{f:mobil,r:.33*VK,v:12,sz:2.6},angkot:{f:angkot,r:.34*VK,v:12,sz:2.8},bus:{f:bus,r:.52*VK,v:9,sz:6}};
const MOTOR_R={retro:.41,sport:.41,bulat:.38,bebek:.53};
const WARNA_KENDARAAN={mobil:'#c8262c',angkot:'#2f6fb5',bus:'#2f8f5a',speda:'#f0c030'};
const FACE_PRESET={
 SARI:{girl:1,mata:'besar',alis:'tipis',ciri:['lesung'],iris:'#6b3f26'},
 DEWI:{girl:1,mata:'sayu',alis:'tipis',mulut:'kecil',ciri:['tahi_lalat'],bibir:'#c94f6b',iris:'#2a1a17'},
 YUNA:{girl:1,mata:'bulat',alis:'naik',mulut:'kelinci',ciri:['bintik'],iris:'#8a5a30'},
 RINI:{girl:1,mata:'sipit',alis:'tipis',mulut:'lebar',kacamata:'oval',framewarna:'#c0506a',iris:'#2a1a17'},
 TARI:{girl:1,mata:'tajam',alis:'tajam',ciri:['tahi_lalat_dagu'],iris:'#4a2c22',bibir:'#b0405a'},
 MIRA:{girl:1,mata:'besar',alis:'sedih',mulut:'cemberut',ciri:['bintik'],iris:'#2a1a17'},
 OMA:{girl:1,mata:'sayu',alis:'tipis',kacamata:'bulat',ciri:['kerutan'],kantung:1,iris:'#4a2c22'},
 NANDA:{girl:1,mata:'normal',mulut:'lebar',ciri:['plester','alis_terbelah'],iris:'#6b3f26'},
 BUDI:{mata:'normal',alis:'tebal',hidung:'besar',mulut:'lebar',kumis:1,iris:'#2a1a17'},
 REZA:{mata:'tajam',alis:'tajam',hidung:'mancung',mulut:'kecil',ciri:['bekas_luka'],iris:'#2a1a17'},
 AGUS:{mata:'bulat',alis:'naik',hidung:'pesek',mulut:'kelinci',ciri:['bintik'],iris:'#2a1a17'},
 HADI:{mata:'sayu',kacamata:'kotak',jenggot:'tipis',jambang:1,kantung:1,iris:'#6b3f26'},
 JOKO:{mata:'sipit',alis:'tebal',jenggot:'penuh',kumis:1,iris:'#2a1a17'},
 KEVIN:{mata:'besar',alis:'naik',hidung:'kecil',mulut:'lebar',ciri:['perban_hidung'],iris:'#4a6b8f',behel:1},
 KAKEK:{mata:'sayu',alis:'tebal',hidung:'besar',mulut:'cemberut',kumis:1,hair_wajah:'#cfcfd4',ciri:['kerutan'],kantung:1,iris:'#4a2c22'},
 DODI:{mata:'normal',alis:'tebal',hidung:'pesek',mulut:'kecil',ciri:['bintik'],pipi:'tembem',jarak:'lebar',iris:'#2a1a17'}};
const GLOBAL_FACE=FACE_PRESET;
const SERAGAM={sd:{bawah:'#c8262c',dasi:'#c8262c',tas:'#2f6fb5'},smp:{bawah:'#27408b',dasi:'#27408b',tas:'#c8262c'},sma:{bawah:'#6b6f78',dasi:'#6b6f78',tas:'#2f3a4a'},pramuka:{atas:'#c49a5a',bawah:'#6b4a2a',dasi:'#c8262c',tas:'#3f5a3a',hijab:'#c49a5a'}};

function resolveChar(name,def){
 const base=Object.assign({},CAST[def.preset||(def.gender==='cewek'?'LIA':'GALIH')]);
 const m={gender:'girl',kulit:'skin',rambut:'hair',warna_rambut:'hairColor',baju:'top',dalaman:'inner',celana:'pants',sepatu:'shoes',kaus_kaki:'sock',tas:'pack',dasi:'tie',topi:'topi',helm:'helm',masker:'masker',syal:'syal'};
 if(def.seragam){const U=SERAGAM[def.seragam]||SERAGAM.smp,gl=def.gender?def.gender==='cewek':base.girl;base.seragam=1;base.top=U.atas||'#f4f4f0';base.inner='#ffffff';base.pants=U.bawah;base.tie=U.dasi;base.shoes=U.sepatu||'#1e1e22';base.sock='#f4f4f0';base.pack=U.tas||'#3f4b66';base.rok=gl?U.bawah:undefined;if(base.hair==='hijab')base.hairColor=U.hijab||'#f4f4f0'}
 for(const k of Object.keys(def)){if(k==='preset'||k==='wajah')continue;if(k==='gender'){base.girl=def[k]==='cewek'?1:0;continue}if(k==='payung'){continue}base[m[k]||k]=def[k]}
 if(def.seragam&&base.hair==='hijab'&&!def.warna_rambut){const U=SERAGAM[def.seragam]||SERAGAM.smp;base.hairColor=U.hijab||'#f4f4f0'}
 if(def.wajah!==undefined){let w=def.wajah;if(typeof w==='string')w=FACE_PRESET[w.toUpperCase()]||{};base.wajah=Object.assign({},w)}
 base.wajah=Object.assign({},base.wajah||{});base.wajah.girl=base.girl?1:0;
 if(!HAIR6[base.hair])base.hair=base.girl?'bob':'acak';
 if(def.payung&&typeof def.payung==='string'){const c=def.payung;base.umb=[c,shade(c,.85),shade(c,.6)]}
 base.name=name;return base}

function setup(cfg){CFG=cfg;CFG.fps=cfg.fps||30;let t0=0;
 CFG.adegan.forEach(a=>{a.start=t0;a.durasi=a.durasi||2;t0+=a.durasi});
 CFG.chars={};for(const[n,d]of Object.entries(cfg.karakter||{}))CFG.chars[n]=resolveChar(n,d);
 CFG.total=t0;return{frames:Math.round(t0*CFG.fps),fps:CFG.fps}}

// ---------- worlds ----------
const wrapK=(z,t)=>((z-V*t+50)%80+80)%80-50;
function kota(t,sc){const R=I(),hujan=sc.cuaca==='hujan',ground=hujan?'#3e434c':'#4a4d55',ex=eye[0],ez=eye[2];
 const near=(x,z,w,d)=>Math.abs(ex-x)<w/2+2.5&&Math.abs(ez-z)<d/2+2.5;
 box(R,[0,-.3,-10],[120,.6,130],hujan?'#6f8a5a':'#86a866',0,0);box(R,[0,-.29,-10],[8.4,.6,130],ground,0,0);
 for(const q of[-1,1]){box(R,[q*5.6,.07,-10],[2.4,.3,130],'#bdb7aa',.02,0);box(R,[q*4.3,.1,-10],[.2,.34,130],'#d8d2c4',.02,0);box(R,[q*7.1,.03,-10],[.6,.24,130],'#9aa58a',.02,0)}
 for(let i=0;i<32;i++){const z=wrapK(i*2.5,t);box(R,[0,.014,z],[.2,.02,1.1],'#ece8dc',0,0)}
 for(const q of[-1,1])box(R,[q*3.7,.012,-10],[.12,.02,130],'#ece8dc',0,0);
 // housing-complex houses, set back behind yards and low walls
 const WALL=['#f0e6d2','#e8d5b8','#dfe6d0','#d9e3ea','#f2dcd0','#e9e4ef'],ROOF=['#a8553f','#6b6f78','#8a4a3a','#555a66'];
 for(let i=0;i<8;i++)for(const q of[-1,1]){if(ex*q>8)continue;const j=i*2+(q>0?1:0),z=wrapK(i*10+(q>0?3:0),t),w=6.6,d=7,x=q*(14.6+H1(j)*.6),sgn=-q;
  const two=(j%3)===1,hh=two?5.6:3.2,wall=WALL[j%6],roof=ROOF[(j>>1)%4];
  if(!near(x,z,w+3,d+3)){
   box(R,[x,1.6,z],[w,3.2,d],wall,.1,.012);if(two){box(R,[x,4.4,z],[w-1.2,2.4,d-1],WALL[(j+2)%6],.1,.012)}
   for(const k of[-1,1])box(mul(tr(x+k*w*.26,hh+.55,z),rz(-k*.4)),[0,0,0],[w*.58,.24,d+1.4],roof,.06,.012);box(R,[x,hh+1.05,z],[.34,.24,d+1.4],shade(roof,.8),.05,.01);
   const xf=x+sgn*(w/2+.03);
   if(j%2===0){box(R,[xf,1.05,z-1.4],[.08,2.1,1.1],'#7a4a2a',.03,.01);box(R,[xf,1.9,z+1.5],[.08,1.0,1.6],'#6f8aa5',.03,.01);box(R,[xf+sgn*.05,1.9,z+1.5],[.05,1.08,1.7],'#f4f4f0',.02,0)}
   else{box(R,[xf,1.1,z+.9],[.08,2.2,2.8],'#b8bcc4',.03,.01);for(let r=0;r<4;r++)box(R,[xf+sgn*.04,.45+r*.5,z+.9],[.04,.06,2.8],'#9aa0aa',.01,0);box(R,[xf,1.05,z-2.2],[.08,2.1,.9],'#7a4a2a',.03,.01)}
   if(two)for(const dz of[-1.5,1.5])box(R,[x+sgn*(w/2-.6),4.4,z+dz],[.08,1.1,1.2],'#6f8aa5',.03,.01);
   box(R,[xf+sgn*.9,.08,z-1.2],[1.8,.16,3.2],'#cfc9bb',.03,0);
   // yard: low wall, pillars, hedge, tree
   const fx=q*9.4;box(R,[fx,.45,z],[.3,.9,d+2.2],'#e8dcc4',.04,.01);for(const k of[-1,1])box(R,[fx,.8,z+k*(d/2+1.1)],[.5,1.6,.5],'#cfc3a8',.05,.01);
   box(R,[q*10.1,.35,z],[.9,.7,d-1],'#4f8a48',.25,0);
   if(j%2===0){limb([q*11.6,0,z+d/2+.2],[q*11.6,2.0,z+d/2+.2],.2,'#8d7a4e');box(R,[q*11.6,2.6,z+d/2+.2],[1.8,1.4,1.8],'#4f8a48',.5,.01)}}}
 for(let i=0;i<7;i++){const z=wrapK(i*11+3,t),q=i%2?1:-1;if(ex*q>4.5||near(q*4.9,z,1,1))continue;box(R,[q*4.8,2.2,z],[.14,4.4,.14],'#5c5049',.04);box(R,[q*4.3,4.35,z],[1.1,.09,.09],'#5c5049',.02);box(R,[q*3.8,4.28,z],[.4,.14,.3],'#fff3b0',.05,0)}}
function studioFloor(sc){const R=I();box(R,[0,-.3,0],[160,.6,160],sc.lantai||'#c9c2b5',0,0)}
function skyFill(sc){const w=sc.waktu||'siang',hu=sc.cuaca==='hujan';let g;
 const P={pagi:['#7fb6e6','#cfe6f2','#ffe9c4'],siang:['#6fa6df','#bcd9ef','#eaf2f4'],sore:['#6f8fc9','#f3bfae','#ffd09a'],malam:['#141a35','#26305a','#414c7c']};
 const c=hu?['#3d4c63','#8697aa','#a9b7c4']:P[w]||P.siang;g=out.createLinearGradient(0,0,0,1100);g.addColorStop(0,c[0]);g.addColorStop(.6,c[1]);g.addColorStop(1,c[2]);out.fillStyle=g;out.fillRect(0,0,W,H)}
function clouds(t,sc){if(sc.cuaca!=='hujan')return;out.filter='blur(30px)';for(let i=0;i<22;i++){out.fillStyle=i%2?'rgba(45,56,76,.5)':'rgba(160,176,194,.3)';out.beginPath();out.ellipse((H1(i)*1400+t*14)%1400-150,H1(i+5)*520,190,60,0,0,7);out.fill()}out.filter='none'}

// ---------- classroom ----------
function kelas(t,sc){const R=I(),ak=subjects(sc);let x0=0,x1=0,z0=0,z1=0;ak.forEach(a=>{x0=Math.min(x0,a.x||0);x1=Math.max(x1,a.x||0);z0=Math.min(z0,a.z||0);z1=Math.max(z1,a.z||0)});
 const Wh=Math.max(9,Math.max(-x0,x1)+5),zb=z0-3.4,zf=z1+34,zm=(zb+zf)/2,zl=zf-zb,H=4.4;
 box(R,[0,-.3,zm],[Wh*2+1,.6,zl],sc.lantai||'#ecd9b0',0,0);
 for(let i=-Math.floor(Wh);i<=Math.floor(Wh);i++)box(R,[i*1,.004,zm],[.025,.01,zl],'#c9b58a',0,0);
 for(let z=Math.ceil(zb);z<zf;z+=1)box(R,[0,.004,z],[Wh*2,.01,.025],'#c9b58a',0,0);
 // walls: back, left, right
 const wc=sc.dinding||'#fff1cf',bc=sc.dinding_bawah||'#6fc79b';
 box(R,[0,H/2,zb-.15],[Wh*2+1,H,.3],wc,0,0);box(R,[0,.65,zb+.005],[Wh*2,1.3,.02],bc,0,0);box(R,[0,1.32,zb+.01],[Wh*2,.06,.03],'#fbf7ea',0,0);
 for(const q of[-1,1]){box(R,[q*(Wh+.15),H/2,zm],[.3,H,zl],wc,0,0);box(R,[q*(Wh-.005),.65,zm],[.02,1.3,zl],bc,0,0)}
 box(R,[0,H+.15,zm],[Wh*2+1,.3,zl],'#ffe6bd',0,0);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const lx=-Wh*.6+i*Wh*.4,lz=zb+3+j*((zf-zb-6)/3.4);box(R,[lx,H-.03,lz],[.22,.06,1.8],'#fffef4',.02,0)}
 // back wall decor
 const win=(x,y,w,h)=>{box(R,[x,y,zb+.03],[w+.24,h+.24,.06],'#f6f2e6',.02,.01);box(R,[x,y,zb+.07],[w,h,.03],'#a9d4f0',0,0);box(R,[x,y,zb+.1],[.06,h,.03],'#f6f2e6',0,0);box(R,[x,y,zb+.1],[w,.06,.03],'#f6f2e6',0,0);box(R,[x,y-h/2-.15,zb+.15],[w+.4,.07,.2],'#e7dfcc',.02,.006);box(R,[x-w*.42,y,zb+.16],[w*.2,h+.1,.07],'#e8a43a',.03,.008);box(R,[x+w*.42,y,zb+.16],[w*.2,h+.1,.07],'#e8a43a',.03,.008)};
 win(-4.7,2.6,2.8,2.1);win(-1.4,2.6,2.8,2.1);
 box(R,[2.2,2.6,zb+.05],[3.0,1.9,.07],'#c79a5e',.04,.012);box(R,[2.2,2.6,zb+.09],[2.76,1.66,.03],'#d9b27a',0,0);
 const PC=['#e8527a','#3a78c9','#e8b838','#3aa66a','#fbfbf4','#8a5ac9'];for(let i=0;i<9;i++)box(R,[1.3+(i%3)*.9+H1(i)*.1,3.15-Math.floor(i/3)*.62+H1(i+4)*.06,zb+.12],[.6,.46,.03],PC[i%6],0,.005);
 box(R,[4.6,1.95,zb+.04],[1.9,2.4,.06],'#cfe0d2',.03,.01);box(R,[4.6,2.4,zb+.08],[1.6,1.2,.02],'#5fa0d8',0,0);box(R,[4.6,1.4,zb+.08],[1.6,.9,.02],'#e6d9a8',0,0);
 {const cx=4.6,cy=3.65,cr=1.3;box(R,[cx,cy,zb+.07],[cr,cr,.09],'#fbfbf4',.65,.015);const a1=t/60*Math.PI*2,a2=t/720*Math.PI*2;for(const[ang,len,w]of[[a1,.5,.045],[a2,.34,.07]])limb([cx,cy,zb+.14],[cx+Math.sin(ang)*len,cy+Math.cos(ang)*len,zb+.14],w,'#23232a');box(R,[cx,cy,zb+.15],[.1,.1,.05],'#23232a',.05,0)}
 box(R,[-7.6,1.3,zb+.5],[2.6,2.6,.9],'#a6784a',.04,.012);box(R,[-7.6,1.9,zb+.96],[2.3,1.2,.04],'#5a3f26',.01,0);for(let i=0;i<7;i++)box(R,[-8.5+i*.3,.55,zb+.98],[.26,.55,.05],BUKU[i%5],.015,.005);box(R,[-7.6,1.3,zb+.96],[.04,2.6,.04],'#6b4a2a',0,0);
 box(R,[-5.9,.5,zb+.6],[.8,1.0,.8],'#e4a07a',.14,.012);box(R,[-5.9,1.6,zb+.6],[1.1,1.3,1.1],'#4f9a52',.4,.012);
 // side walls: door (left) and windows (right)
 box(R,[-Wh+.03,1.2,zb+5],[.06,2.4,1.2],'#a6784a',.02,.01);box(R,[-Wh+.07,1.2,zb+5.4],[.03,.06,.06],'#d8d8d8',.02,0);
 for(let i=0;i<3;i++){const z=zb+3+i*4.2;box(R,[Wh-.03,2.55,z],[.06,1.7,2.1],'#a9d4f0',0,0);box(R,[Wh-.06,2.55,z],[.03,.07,2.1],'#f6f2e6',0,0);box(R,[Wh-.06,2.55,z],[.03,1.7,.07],'#f6f2e6',0,0)}
 LIST.forEach(d=>d.nocast=1)}

// ---------- subtitle ----------
function wrapText(s,maxW){const words=s.split(' '),lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(out.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t}if(cur)lines.push(cur);return lines}
function subtitle(sc,t){const l=(sc.dialog||[]).find(l=>t>=l.mulai&&t<l.selesai);if(!l)return;out.save();out.translate(W/2,1540);out.textAlign='center';out.textBaseline='middle';out.lineJoin='round';
 let size=104;out.font=size+'px Os';let ls=wrapText(l.teks,W-140);while(ls.length>2){size-=6;out.font=size+'px Os';ls=wrapText(l.teks,W-140)}
 if(l.nama){out.font='38px Os';const bw=out.measureText(l.nama).width+38;out.fillStyle=l.warna||'#ffa23e';out.beginPath();out.roundRect(-bw/2,-108,bw,54,9);out.fill();out.fillStyle='#14121c';out.fillText(l.nama,0,-80)}
 out.font=size+'px Os';out.strokeStyle='#17131a';out.lineWidth=14;out.fillStyle='#fff';ls.forEach((s,i)=>{out.strokeText(s,0,12+i*(size+14));out.fillText(s,0,12+i*(size+14))});out.restore()}

// ---------- actors ----------
function actorSize(a){if(a._sz)return a._sz;let sz=1;if(a.kendaraan){const k=a.kendaraan;sz=BESAR[k]?BESAR[k].sz:(k==='speda'?1.3:1.3)}return a._sz=sz}
const GAYA={lari:{T:.66,swing:1.15,pantul:2.4,angkat:2.5,putar:1.2,goyang:1,condong:0,D:.4,bobOff:.45,lari:1,kepala:.2},santai:{T:1.35,swing:.8,pantul:.8,angkat:.9,putar:.8,goyang:1.2,condong:0},riang:{T:1.05,swing:1.3,pantul:1.5,angkat:1.2,putar:1.1,goyang:1,condong:.02},gagah:{T:1.2,swing:1.2,pantul:.9,angkat:1,putar:1.3,goyang:.7,condong:-.03},buru_buru:{T:.85,swing:1.5,pantul:1.1,angkat:1.1,putar:1,goyang:.8,condong:.1},loyo:{T:1.5,swing:.5,pantul:.7,angkat:.6,putar:.6,goyang:1,condong:.12}},GAYA_URUT=['santai','riang','gagah','buru_buru','loyo'];
function drawActor(a,t,sc,speed){const s0=LIST.length,pos=[a.x||0,0,a.z||0];const moving=a.aksi!=='diam',berlari=a.aksi==='lari';const kd=a.kendaraan;
 const seedPh=H1((a.x||0)*7+3);
 if(kd&&BESAR[kd]){const B=BESAR[kd];B.f(a.warna||WARNA_KENDARAAN[kd],moving?t*speed/B.r:0,a.warna2);moveItems(s0,mul(tr(pos[0],.012*Math.sin(t*23+pos[0])*(moving?1:0),pos[2]),mul(ry(a.arah||0),mul(rz(.006*Math.sin(t*1.7+pos[0])*(moving?1:0)),rx(.008*Math.sin(t*5.3)*(moving?1:0))))));return}
 const ch=Object.assign({},CFG.chars[a.nama]||CFG.chars[Object.keys(CFG.chars)[0]]);
 for(const k of['top','pants','shoes'])if(a[k])ch[k]=a[k];
 const emo=a.emosi||'netral',tt=t+seedPh*3;
 const st={yaw:(a.lihat||0)*.6+.08*Math.sin(t*1.7+seedPh*6),roll:0,nod:.04,happy:emo==='senang',blink:(tt%2.6)<.13,open:emo==='tawa'||emo==='kaget',look:a.lihat||0};
 ch.muddy=sc.cuaca==='hujan'&&sc.lokasi!=='studio'&&sc.lokasi!=='kota'&&sc.lokasi!=='kelas';
 if(kd&&KENDARAAN[kd]||kd==='speda'){
  const tp=KENDARAAN[kd];ch.walk=false;ch.umb=null;ch.x=0;if(tp){if(a.helm!==false&&!ch.helm&&ch.hair!=='hijab')ch.helm=a.helm_warna||'#d9382f';ch.ride=rideCfg(tp);scooter(tp,moving?t*speed/MOTOR_R[tp]:0,a.warna_kendaraan)}
  else{ch.ride=bikeRide(moving?t:0);speda(a.warna||WARNA_KENDARAAN.speda,moving?t:0,a.keranjang?'keranjang':null)}
  if(a.helm_warna&&tp)ch.helm=a.helm_warna;
  person(ch,t,st);moveItems(s0,mul(tr(pos[0],.014*Math.sin(t*27)*(moving?1:0),pos[2]),mul(ry(a.arah||0),mul(rz(.02*Math.sin(t*1.5+pos[0])*(moving?1:0)),rx(.012*Math.sin(t*6.1)*(moving?1:0))))));return}
 if(a.aksi==='duduk'){duduk(a,ch,pos,t,st,seedPh,s0);return}
 // pedestrian
 ch.walk=moving;ch.x=0;
 ch.D=ch.bobOff=ch.kepala=undefined;
 {const ni=Math.max(0,Object.keys(CFG.chars).indexOf(a.nama)),gn=berlari?'lari':(a.gaya||ch.gaya||GAYA_URUT[ni%5]),g=GAYA[gn]||GAYA.santai;
  if(!berlari&&(a.serentak||ch.serentak)){ch.ph=0;ch.T=1.2;ch.lari=0}else{Object.assign(ch,g);ch.lari=berlari?1:0;if(berlari){ch.T=.6+.12*H1(ni*5.3+2);ch.condong=.03*H1(ni*2.1);ch.tutup=!!a.tutup_kepala}else{ch.tutup=false}ch.ph=a.fase!==undefined?a.fase:H1(ni*3.7+1+(a.x||0)*.13)}}
 if(a.payung===true)ch.umb=ch.umb||CAST.GALIH.umb;else if(a.payung===false)ch.umb=null;else ch.umb=(sc.cuaca==='hujan'&&moving&&!berlari)?(ch.umb||CAST.GALIH.umb):null;
 if(typeof a.payung==='string'){ch.umb=[a.payung,shade(a.payung,.85),shade(a.payung,.6)]}
 ch.item=a.barang||null;ch.itemColor=a.warna_barang||ch.itemColor;if(a.helm_warna)ch.helm=a.helm_warna;
 person(ch,t,st);moveItems(s0,mul(tr(pos[0],0,pos[2]),ry(a.arah||0)));
 if(moving&&(ch.umb||sc.cuaca==='hujan'))PX.push({x:pos[0],T:ch.T||1.2,ph:ch.ph||0,z:pos[2]});if(ch.umb&&moving)UXS.push(pos[0])}

// ---------- sitting at a school desk ----------
const KURSI=['#ff8a3d','#3d8cf0','#38c07a','#f5b820','#e8504a'],BUKU=['#e8453f','#3d8cf0','#38c07a','#f5b820','#9a62e0'];
function bangku(a,ch,sd){const R=I(),mj=a.meja||'#e8b878',ks=a.kursi||KURSI[Math.floor(sd*97)%5],lg='#7d848f',K=(CFG.skala_properti||1.5);
 box(R,[0,.41,-.05],[.62,.08,.6],ks,.04,.01);box(R,[0,.8,-.36],[.6,.54,.07],ks,.04,.01);
 for(const x of[-.25,.25])for(const z of[-.29,.19])box(R,[x,.19,z],[.06,.38,.06],lg,.02,0);
 box(R,[0,.735,.74],[1.62,.08,1.0],mj,.035,.01);box(R,[0,.69,.74],[1.54,.03,.94],shade(mj,.75),0,0);
 for(const x of[-.74,.74])for(const z of[.3,1.18])box(R,[x,.36,z],[.07,.72,.07],lg,.025,0);
 box(R,[0,.5,1.18],[1.44,.32,.04],shade(mj,.8),.015,.008);
 const pk=ch.pack||'#3f5660';box(R,[0,.98,-.52],[.58,.64,.22],pk,.09,.012);box(R,[0,.88,-.65],[.42,.28,.07],shade(pk,.8),.04,.008);box(R,[0,1.24,-.52],[.3,.06,.06],shade(pk,.7),.02,.006);
 const bk=BUKU[Math.floor(sd*13)%5],bz=.56;
 box(R,[.06,.795,bz],[.3*K+.1,.04,.22*K+.1],bk,.015,.007);box(R,[.08,.82,bz],[.3*K+.05,.02,.22*K],'#fbf8ee',.005,0);box(R,[.08,.835,bz],[.012,.01,.22*K],'#9aa3ad',0,0);
 box(R,[.55,.82,bz-.02],[.045*K,.045*K,.2*K],'#e8b838',.02,.006);box(R,[.55,.82,bz-.02-.11*K],[.045*K,.045*K,.04*K],'#e8527a',.015,.004);
 box(R,[-.55,.84,.98],[.3*K,.1*K,.12*K],BUKU[Math.floor(sd*29)%5],.04,.008)}
function duduk(a,ch,pos,t,st,seedPh,s0){
 const sd=H1(pos[0]*3.1+pos[2]*1.7+9),kg=a.kegiatan||['menulis','dengar','ngobrol','menulis'][Math.floor(sd*4)];
 ch.walk=false;ch.umb=null;ch.x=0;ch.item=null;ch.muddy=false;ch.helm=null;
 const r={oy:-.3,oz:-.05,fy:.3,fz:.5,hx:.34,hy:1.09,hz:.42};let lean=.12;
 if(kg==='menulis'){r.hz+=.03*Math.sin(t*4.6+sd*6);r.hx+=.02*Math.sin(t*2.3+sd*5);st.nod=.3;lean=.2;st.look=0;st.yaw=.04*Math.sin(t*.8+sd*5)}
 else if(kg==='ngobrol'){const d=a.lihat||(sd>.5?1:-1);st.yaw=d*.7+.05*Math.sin(t*2+sd*7);st.look=d;st.open=Math.sin(t*7+sd*9)>.35;st.happy=true;ch.duduk={lean:.06};
  lean=.06;st.nod=.02}
 else if(kg==='angkat_tangan'){r.hyR=2.05;r.hxR=.44+.04*Math.sin(t*5+sd);r.hzR=.1;lean=.02;st.nod=-.05;st.happy=true}
 else if(kg==='tidur'){lean=.5;st.nod=.5;st.blink=true;r.hz=.3}
 else{st.nod=.05;st.yaw=.06*Math.sin(t*.7+sd*5)}
 ch.duduk={lean};ch.ride=r;
 bangku(a,ch,sd);person(ch,t,st);
 moveItems(s0,mul(tr(pos[0],0,pos[2]),ry(a.arah||0)))}

// ---------- camera ----------
function subjects(sc){return sc.aktor||[]}
function focusPoint(sc,k){const ak=subjects(sc),f=sc.kamera&&sc.kamera.fokus;let list=ak;if(f&&f!=='semua'){const m=ak.filter(a=>a.nama===f||a.kendaraan===f);if(m.length)list=m}
 let x=0,z=0,sz=1;list.forEach(a=>{x+=a.x||0;z+=a.z||0;sz=Math.max(sz,actorSize(a))});const n=Math.max(1,list.length);
 let dy=0;if(list.length&&list.every(a=>a.aksi==='duduk'))dy=-.3;let spread=0;list.forEach(a=>{spread=Math.max(spread,Math.abs((a.x||0)-x/n))});return{x:x/n,z:z/n,sz,spread,dy}}
function camera(sc,tl){const K=Object.assign({tipe:'depan',dorong:'tetap'},sc.kamera||{}),fp=focusPoint(sc),k0=Math.min(1,tl/Math.max(.01,sc.durasi)),k=k0*k0*(3-2*k0);
 const base=(K.jarak||9.5)*Math.max(1,fp.sz*.95)+fp.spread*(K.tebar!==undefined?K.tebar:3.6);const h=(K.tinggi!==undefined?K.tinggi:1.4)*Math.max(1,fp.sz*.55);
 const dz=K.dorong==='masuk'?lerp(1.18,.84,k):K.dorong==='keluar'?lerp(.84,1.18,k):1,D=base*dz;let e,c=[fp.x,K.sasaran!==undefined?K.sasaran:h,fp.z],fv=K.fov||30;
 const t=K.tipe;
 if(t==='depan'){e=[fp.x+D*(K.geser!==undefined?K.geser:.35),h*.8+.4,fp.z+D]}
 else if(t==='depan_rendah'){e=[fp.x+D*.25,h*.35,fp.z+D]}
 else if(t==='samping'){e=[fp.x+D,h*.9,fp.z+D*.12]}
 else if(t==='samping_depan'){e=[fp.x+D*.8,h*.7,fp.z+D*.65]}
 else if(t==='belakang'){e=[fp.x+D*.2,h*.9,fp.z-D];c=[fp.x,h,fp.z+2]}
 else if(t==='orbit'){const a=lerp(K.dari??2.4,K.ke??.5,k);e=[fp.x+Math.sin(a)*D,h*.9+.3,fp.z+Math.cos(a)*D]}
 else if(t==='dekat'){e=[fp.x+D*.16,2.35+fp.dy,fp.z+D*.5];c=[fp.x,2.2+fp.dy,fp.z];fv=K.fov||24}
 else if(t==='atas'){e=[fp.x+D*.3,h*3.5+3,fp.z+D*.7]}
 else e=[fp.x+D*.3,h+1,fp.z+D];
 if(K.getar!==false){const sh=sc.cuaca==='hujan'?.0:.0;e=[e[0]+.05*Math.sin(tl*.9)+.02*Math.sin(tl*2.3)+sh,e[1]+.04*Math.sin(tl*1.1)+.012*Math.sin(tl*3.1),e[2]+.04*Math.sin(tl*.7)];c=[c[0]+.03*Math.sin(tl*1.3),c[1]+.02*Math.sin(tl*.8),c[2]]}
 return{e,c,fv}}

// Hide tall world props (trees, poles, fences, huts) that stand between the camera and any actor.
function cullProps(e,list){const pts=list.map(a=>[a.x||0,a.z||0]);if(!pts.length)pts.push([0,0]);
 LIST=LIST.filter(d=>{if(d.M[13]<.25)return true;const px=d.M[12],pz=d.M[14];
  for(const[ax,az]of pts){const dx=ax-e[0],dz=az-e[2],L2=dx*dx+dz*dz;if(L2<1)continue;const u=((px-e[0])*dx+(pz-e[2])*dz)/L2;if(u<-.05||u>1.03)continue;
   if(Math.hypot(px-(e[0]+dx*u),pz-(e[2]+dz*u))<2.8)return false}return true})}
// ---------- frame ----------
function sceneAt(g){return CFG.adegan.find(a=>g<a.start+a.durasi)||CFG.adegan[CFG.adegan.length-1]}
function hasMoving(sc){return subjects(sc).some(a=>a.kendaraan&&a.aksi!=='diam')}
let _pc=null;function postCanvas(){if(!_pc){_pc=document.createElement('canvas');_pc.width=W;_pc.height=H}return _pc}
function render(f){const g=f/CFG.fps,sc=sceneAt(g),tl=Math.min(g-sc.start,sc.durasi),t=g;
 const loc=sc.lokasi||'sawah',hujan=sc.cuaca==='hujan'&&loc!=='kelas';
 const veh=hasMoving(sc),walkers=subjects(sc).some(a=>!a.kendaraan&&a.aksi!=='diam');
 let speed=sc.kecepatan;if(speed===undefined){const ks=subjects(sc).filter(a=>a.kendaraan&&a.aksi!=='diam').map(a=>a.kendaraan==='speda'?4:KENDARAAN[a.kendaraan]?10:BESAR[a.kendaraan].v);speed=ks.length?Math.min(...ks):(subjects(sc).some(a=>a.aksi==='lari')?3.4:.8)}
 if(loc==='studio'||loc==='kelas')speed=0;V=speed;
 const cam=camera(sc,tl);eye=cam.e;VP=mul(persp(cam.fv*Math.PI/180,W/H,.1,160),look(cam.e,cam.c));
 LIST=[];PX=[];UXS=[];window.NOFOG=loc==='kelas';window.WARM=loc==='kelas'?1:(sc.waktu==='sore'?.6:0);
 if(loc==='studio')studioFloor(sc);else if(loc==='kota')kota(t,sc);else if(loc==='kelas')kelas(t,sc);else world(t);
 LIST.forEach(d=>d.bg=1);if(loc!=='kelas')cullProps(cam.e,subjects(sc));
 subjects(sc).forEach(a=>drawActor(a,t,sc,speed));
 shadowPass();
 out.save();out.clearRect(0,0,W,H);skyFill(sc);clouds(t,sc);
 flush(1);out.drawImage(gc,0,0,W,H);
 const sawahRain=hujan&&loc==='sawah';
 if(sawahRain){puddles(t);if(PX.length)splashes(t,0)}
 if(hujan)rain(t,280,45,2100,2,.3,10);
 flush(0);out.drawImage(gc,0,0,W,H);
 if(sawahRain&&PX.length)splashes(t,1);if(hujan&&UXS.length)drips(t);
 if(hujan){rain(t,130,95,2900,3.5,.45,500);out.filter='blur(3px)';rain(t,26,230,4200,7,.3,900);out.filter='none'}
 if(sc.petir){for(const pt of sc.petir){const fl=Math.max(0,1-Math.abs(tl-pt)*14)+.6*Math.max(0,1-Math.abs(tl-pt-.17)*18);if(fl>0){out.fillStyle=`rgba(225,235,255,${.3*fl})`;out.fillRect(0,0,W,H)}}}
 if((sc.waktu||'siang')==='malam'){out.fillStyle='rgba(10,18,60,.42)';out.fillRect(0,0,W,H)}
 if(sc.waktu==='sore'){out.fillStyle='rgba(255,140,60,.14)';out.fillRect(0,0,W,H)}
 if(sc.waktu==='pagi'){out.fillStyle='rgba(255,220,170,.08)';out.fillRect(0,0,W,H)}
 const v=out.createRadialGradient(540,960,520,540,960,1250);v.addColorStop(0,'rgba(10,20,40,0)');v.addColorStop(1,`rgba(10,20,40,${hujan?.55:loc==='kelas'?.2:.38})`);out.fillStyle=v;out.fillRect(0,0,W,H);
 if(CFG.sinematik!==false&&sc.sinematik!==false){out.fillStyle='#000';out.fillRect(0,0,W,120);out.fillRect(0,H-120,W,120)}
  // ultra grade: bloom + gentle contrast/saturation
 if(CFG.ultra!==false){const tmp=postCanvas(),tc=tmp.getContext('2d'),cv=document.getElementById('out');tc.clearRect(0,0,W,H);tc.filter='brightness(1.1) contrast(1.4)';tc.drawImage(cv,0,0);tc.filter='none';out.save();out.globalCompositeOperation='screen';out.globalAlpha=.2;out.filter='blur(24px)';out.drawImage(tmp,0,0);out.restore()}
 // fades
 const fi=CFG.fade_in!==undefined?CFG.fade_in:0,fo=CFG.fade_out!==undefined?CFG.fade_out:.5;
 if(g<fi){out.fillStyle=`rgba(0,0,0,${1-g/fi})`;out.fillRect(0,0,W,H)}
 if(g>CFG.total-fo){out.fillStyle=`rgba(0,0,0,${(g-(CFG.total-fo))/fo})`;out.fillRect(0,0,W,H)}
 subtitle(sc,tl);out.restore();
 return document.getElementById('out').toDataURL('image/jpeg',.97)}

// ---------- studio portraits (used by katalog.py) ----------
function studio(o){const t=o.t||0;eye=o.e;VP=mul(persp((o.fv||24)*Math.PI/180,W/H,.1,160),look(o.e,o.c));LIST=[];PX=[];UXS=[];V=0;
 const R=I();box(R,[0,-.3,0],[160,.6,160],o.floor||'#c9c2b5',0,0);LIST.forEach(d=>d.bg=1);
 for(const n of o.cast){const s0=LIST.length;
  if(n.veh&&BESAR[n.veh]){BESAR[n.veh].f(n.warna||WARNA_KENDARAAN[n.veh],0,n.warna2);moveItems(s0,mul(tr(n.x||0,0,n.z||0),ry(n.rot||0)));continue}
  const c=Object.assign({},CAST[n.name]||CAST.GALIH,n.over||{});if(n.wajah)c.wajah=Object.assign({},FACE_PRESET[n.wajah]||{});c.wajah=Object.assign({},c.wajah||{});c.wajah.girl=c.girl?1:0;c.x=0;c.walk=false;c.muddy=false;if(!n.payung)c.umb=null;
  const st={yaw:n.yaw??.3,roll:0,nod:0,happy:!!n.happy,blink:false,open:!!n.open,look:0};
  if(n.veh==='speda'){speda(n.warna||'#f0c030',t,n.keranjang?'keranjang':null);c.ride=bikeRide(t);c.umb=null}
  else if(n.veh&&KENDARAAN[n.veh]){scooter(KENDARAAN[n.veh],0,n.warna_kendaraan);c.ride=rideCfg(KENDARAAN[n.veh]);c.umb=null;if(n.helm)c.helm=n.helm}
  if(n.barang){c.item=n.barang;c.itemColor=n.warna_barang}
  person(c,t,st);moveItems(s0,mul(tr(n.x||0,0,n.z||0),ry(n.rot||0)))}
 shadowPass();out.save();out.clearRect(0,0,W,H);const gg=out.createLinearGradient(0,0,0,1920);gg.addColorStop(0,o.top||'#dfe6ee');gg.addColorStop(.55,o.mid||'#c7d2de');gg.addColorStop(1,o.bot||'#b2bfcc');out.fillStyle=gg;out.fillRect(0,0,W,H);
 flush(1);out.drawImage(gc,0,0,W,H);flush(0);out.drawImage(gc,0,0,W,H);out.restore();return document.getElementById('out').toDataURL('image/jpeg',.97)}
window.setup=setup;window.render=render;window.studio=studio;window.OR={CAST,HAIR6,GIRL_H,BOY_H,FACE_PRESET,HOLD:Object.keys(HOLD)};
