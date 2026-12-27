const NIGHT={c:['rgba(20,6,40,.34)',[.5,'rgba(20,6,40,.12)'],'rgba(255,70,40,.20)']},HOT='255,150,100';
const box=(a,b,l=0,r=0)=>[[0,a+l],[1200,a+r],[1200,b+r*.5],[0,b+l*.5]];
const knight=(x,a,b,h,c,o={})=>{x.save();x.translate(a,b);x.scale(h/1000*(o.fl||1),h/1000);fill(x,KNIGHT,c);if(o.rim)pen(x,'M28 -882 L30 -846 L84 -824 C116 -800 128 -740 136 -680 L176 -520',9,o.rim,[.3,1,.3]);x.restore()};
SEG={
// 01 cover
'01':[1200,1900,x=>{abyss(x,1200,1900,{moon:[640,560,330],cx:.53,cy:.3,sd:7});sword(x,980,1500,.62,1500,34);embers(x,1200,1900,40);
 put(x,figure(1200,1900,{who:'dojin',x:570,y:1130,s:1.32,mouth:'calm',brow:9,ey:.86,cut:1,blood:1,grade:{v:[0,300,0,1900],c:['rgba(30,6,40,.12)',[.6,'rgba(30,6,40,.2)'],'rgba(14,2,18,.92)']},lc:HOT}),'rgba(255,90,50,.8)',26);
 x.fillStyle=lin(x,[0,1250,0,1900],'rgba(8,2,10,0)',[.45,'rgba(8,2,10,.82)'],'#08030a');x.fillRect(0,1250,1200,650);embers(x,1200,1900,14);
 txt(x,'THE SWORD THAT',600,1490,96,{font:'Bangers',wt:400,ls:6,fill:'#ffe9dc',st:[['#1a0508',16]]});txt(x,'DIED TWICE',600,1630,214,{font:'Bangers',wt:400,ls:6,st:[['#2a040a',34],['#ffd9b0',10]],fill:z=>lin(x,[0,-z/2,0,z/2],'#fff0d4','#ff6a44','#a80f20')});txt(x,'두 번 죽은 검',600,1766,58,{font:'Black Han Sans',wt:400,ls:14,fill:'#ff9a78'});txt(x,'CHAPTER 1',600,1840,38,{ls:10,fill:'#ffe9dc'})}],
// 02 the last floor
'02':[1200,1500,x=>{x.fillStyle='#08040a';x.fillRect(0,0,1200,1500);frame(x,box(240,1380,0,-60),(y,W,H)=>{abyss(y,W,H,{moon:[800,330,200],cx:.66,cy:.3,sd:12});
  // colossal ribs of the slain king of the abyss
  for(let i=0;i<7;i++){const a=60+i*125,h=560-Math.abs(i-2.6)*70;pen(y,`M${a+60} ${H-120} C${a-90} ${H-h*.6} ${a-30} ${H-h} ${a+130} ${H-h-60}`,46,'#150710',[1,.8,.12]);pen(y,`M${a+72} ${H-160} C${a-60} ${H-h*.6} ${a-8} ${H-h} ${a+126} ${H-h-52}`,6,'rgba(255,110,70,.75)',[0,1,0])}
  fill(y,`M0 ${H} L0 ${H-90} C200 ${H-170} 420 ${H-120} 640 ${H-210} C760 ${H-262} 880 ${H-250} 960 ${H-190} C1060 ${H-130} 1140 ${H-140} 1200 ${H-110} L1200 ${H}Z`,'#0b040a');for(const[a,b,r]of[[180,H-120,-.3],[430,H-120,.25],[1040,H-120,.4],[560,H-160,-.12]])sword(y,a,b-60,r+3.14,-120,5);
  knight(y,800,H-226,440,'#07020a',{rim:'#ff9a68'});sword(y,868,H-446,2.75,330,9);embers(y,W,H,50)});
 cap(x,440,250,'FLOOR 100.\nTHE LAST FLOOR OF THE ABYSS TOWER.');cap(x,860,1390,'TODAY, HUMANITY\nFINALLY WON.')}],
// 03 eyes strip + full
'03':[1200,1560,x=>{x.fillStyle='#08040a';x.fillRect(0,0,1200,1560);frame(x,box(60,460,40,0),(y,W,H)=>{abyss(y,W,H,{b:10,spires:0});put(y,figure(W,H,{who:'dojin',x:600,y:830,s:2.1,tilt:-3,ey:.72,mouth:'calm',brow:4,cut:1,grade:NIGHT,lc:HOT}))});
 frame(x,box(540,1500,0,50),(y,W,H)=>{abyss(y,W,H,{b:7,sd:5});embers(y,W,H,20);put(y,figure(W,H,{who:'dojin',x:520,y:610,s:1.05,ey:.8,mouth:'o',cut:1,blood:1,grade:NIGHT,lc:HOT}),'rgba(255,120,80,.6)');embers(y,W,H,8)});
 bub(x,930,650,"TEN YEARS…\nIT'S REALLY\nOVER.",{to:[690,1010]});cap(x,300,1440,"KANG DO-JIN\nHUMANITY'S STRONGEST SWORD",{z:36})}],
// 04 the hero of light
'04':[1200,1460,x=>{x.fillStyle='#08040a';x.fillRect(0,0,1200,1460);frame(x,box(60,1300,0,60),(y,W,H)=>{abyss(y,W,H,{b:9,sd:15,cx:.3});y.fillStyle=rad(y,430,300,900,'rgba(255,230,170,.8)',[.5,'rgba(255,190,110,.3)'],'rgba(255,190,110,0)');y.fillRect(0,0,W,H);put(y,figure(W,H,{who:'siwoo',x:640,y:720,s:1.2,mouth:'smile',tilt:-7,grade:{c:['rgba(255,220,160,.14)','rgba(120,30,50,.22)']},light:[1,.6]}),'rgba(255,240,200,.8)',22);for(let i=0;i<16;i++)glow(y,R(0,W),R(0,H),R(10,34),'rgba(255,236,170,.8)')});
 bub(x,290,250,"YOU DID IT,\nDO-JIN!",{to:[520,640],z:50});cap(x,850,1330,'BAEK SI-WOO\n"THE HERO OF LIGHT"\nMY BEST FRIEND.',{z:36})}],
// 05 let's go home
'05':[1200,1160,x=>{x.fillStyle='#08040a';x.fillRect(0,0,1200,1160);frame(x,box(40,980,0,-20),(y,W,H)=>{abyss(y,W,H,{b:12,sd:22});y.fillStyle='rgba(255,190,140,.22)';y.fillRect(0,0,W,H);put(y,figure(W,H,{who:'dojin',mirror:1,x:640,y:690,s:1.2,closed:1,mouth:'smile',cut:1,blush:.8,lc:HOT,light:[1,.6]}),'rgba(255,170,120,.7)');embers(y,W,H,16)});
 bub(x,300,930,"WE DID IT.\nCOME ON, SI-WOO…\nLET'S GO HOME.",{to:[560,640]})}],
// 06 the blade
'06':[1200,1420,x=>{x.fillStyle='#08040a';x.fillRect(0,0,1200,1420);frame(x,box(140,1320,60,0),(y,W,H)=>{y.fillStyle='#fff';y.fillRect(0,0,W,H);rays(y,600,620,W,H,240,300,'#15080e');rays(y,600,620,W,H,90,420,'#b0101f');const f=figure(W,H,{who:'dojin',x:640,y:-60,s:1.7,grade:{c:['rgba(40,0,20,.2)','rgba(90,0,20,.5)']},lc:'255,240,200'});put(y,f,'rgba(255,255,255,1)',10);
  // blade of light driven through from behind
  glow(y,560,700,460,'rgba(255,210,110,.95)');sword(y,560,690,-2.02,900,46,'#ffcf5a',1,1);
  y.save();y.beginPath();y.ellipse(560,690,96,60,-.4,0,7);y.fillStyle='#12060c';y.fill();y.restore();sd=5;for(let i=0;i<26;i++){const a=R(-2.6,1.6),l=R(90,420);pen(y,`M${560+Math.cos(a)*50} ${690+Math.sin(a)*40} q${Math.cos(a)*l*.5} ${Math.sin(a)*l*.5-30} ${Math.cos(a)*l} ${Math.sin(a)*l}`,R(5,20),'#a30d1e',[1,.5,.9,0])}glow(y,560,690,200,'rgba(255,240,190,.95)')});
 sfx(x,'푹',930,1130,420,8)}],
// 07 shock
'07':[1200,660,x=>{x.fillStyle='#08040a';x.fillRect(0,0,1200,660);frame(x,box(60,580,0,40),(y,W,H)=>{y.fillStyle='#f4e9ea';y.fillRect(0,0,W,H);rays(y,600,260,W,H,220,430,'#1a0a12');put(y,figure(W,H,{who:'dojin',x:600,y:900,s:2.35,tilt:-2,ey:1.32,ir:.62,sweat:1,cut:1,blush:0,mouth:'o',grade:{c:['rgba(90,110,170,.22)','rgba(60,40,110,.3)']},lc:'255,255,255'}))})}],
// 08 betrayal
'08':[1200,1560,x=>{x.fillStyle='#08040a';x.fillRect(0,0,1200,1560);frame(x,box(60,1400,-10,50),(y,W,H)=>{y.fillStyle=lin(y,[0,0,0,H],'#05040c','#2a0a1c','#7a1626');y.fillRect(0,0,W,H);y.fillStyle=rad(y,600,520,760,'rgba(255,214,120,.55)','rgba(255,160,80,0)');y.fillRect(0,0,W,H);put(y,figure(W,H,{who:'siwoo',x:600,y:760,s:1.38,mouth:'smirk',shade:.86,glow:'#7fdcff',rot:5,ey:.8,grade:{c:['rgba(20,6,40,.4)','rgba(60,4,24,.45)']},light:[1,.4],lc:'255,220,140'}),'rgba(255,206,120,.8)',26);embers(y,W,H,16,'255,200,90')});
 bub(x,310,190,"SORRY,\nDO-JIN.",{dark:1,to:[480,560]});bub(x,840,1400,"THE WORLD ONLY\nNEEDS ONE HERO.",{dark:1,to:[660,1090],z:46})}],
// 09 all of them
'09':[1200,1320,x=>{x.fillStyle='#08040a';x.fillRect(0,0,1200,1320);frame(x,box(60,1180,40,0),(y,W,H)=>{abyss(y,W,H,{moon:[600,420,250],cx:.5,cy:.36,sd:31,spires:0});y.fillStyle=rad(y,600,420,640,'rgba(255,190,120,.6)','rgba(255,120,60,0)');y.fillRect(0,0,W,H);knight(y,600,H+40,960,'#0a040b',{rim:'#ffd08a'});knight(y,250,H+70,840,'#0a040b',{rim:'#ff9a68',fl:-1});knight(y,960,H+80,800,'#0a040b',{rim:'#ff9a68'});for(const a of[250,600,960])for(const d of[-13,13]){const b=a==600?H-895:a==250?H-715:H-672;glow(y,a+d+4,b,20,'rgba(130,220,255,.95)');y.fillStyle='#e8fbff';y.fillRect(a+d-3,b-3,13,5)}embers(y,W,H,34)});
 cap(x,310,190,'NOT JUST SI-WOO.');cap(x,850,1190,'MY COMRADES OF TEN YEARS…\nEVERY SINGLE ONE.')}],
// 10 the vow
'10':[1200,1500,x=>{x.fillStyle='#08040a';x.fillRect(0,0,1200,1500);frame(x,box(60,1360,0,-30),(y,W,H)=>{y.fillStyle='#12030a';y.fillRect(0,0,W,H);rays(y,600,560,W,H,200,380,'rgba(214,24,40,.75)');put(y,figure(W,H,{who:'dojin',x:600,y:800,s:1.45,rot:-6,mouth:'grit',brow:17,bw:1.5,er:8,ey:.86,shade:.62,glow:'#ff2a24',cut:1,blood:1,blush:0,grade:NIGHT,lc:'255,70,50'}),'rgba(255,30,30,.9)',30);embers(y,W,H,34)});
 bub(x,320,200,"IF THERE IS\nA NEXT LIFE…",{dark:1,to:[500,780],z:46})}],
// 11 the fall
'11':[1200,2100,x=>{const g=lin(x,[0,0,0,2100],'#08040a','#2b0716',[.45,'#7c1424'],[.62,'#2a0a26'],[.85,'#050208'],'#050208');x.fillStyle=g;x.fillRect(0,0,1200,2100);x.fillStyle=rad(x,600,120,900,'rgba(255,170,110,.75)','rgba(255,90,50,0)');x.fillRect(0,0,1200,1100);sd=41;for(let i=0;i<130;i++){const a=R(0,1200),b=R(-100,1500);pen(x,`M${a} ${b}L${600+(a-600)*.86} ${b+R(200,620)}`,R(1.5,8),i%3?'rgba(255,150,110,.3)':'rgba(10,2,10,.55)',[0,1,0])}
 for(let i=0;i<26;i++){const a=R(60,1140),b=R(60,1500),s=R(14,64);x.save();x.translate(a,b);x.rotate(R(0,6));fill(x,`M0 ${-s} L${s*.7} ${-s*.2} L${s*.4} ${s*.8} L${-s*.5} ${s*.5} L${-s*.8} ${-s*.4}Z`,'#14060e');pen(x,`M0 ${-s} L${s*.7} ${-s*.2} L${s*.4} ${s*.8}`,3,'#ff8a5c',[1,.4,0]);x.restore()}
 x.save();x.translate(600,900);x.rotate(2.5);x.translate(0,250);glow(x,0,-260,360,'rgba(255,60,50,.7)');knight(x,0,0,520,'#08030a',{rim:'#ff9a68'});x.restore();sword(x,860,1130,2.2,330,10);embers(x,1200,1500,40);
 cap(x,330,330,'…I WILL FIND\nEVERY LAST ONE OF YOU.');txt(x,'…',600,1780,90,{fill:'#8d7f8c'});txt(x,'…hey.',600,1950,44,{fill:'#b5a8b2'})}],
// 12 wake up
'12':[1200,1500,x=>{x.fillStyle=lin(x,[0,0,0,520],'#050208','#fff');x.fillRect(0,0,1200,520);bub(x,640,400,"HEY!\nGET UP, TRASH!",{k:'shout',z:66});
 frame(x,box(660,1080,0,-40),(y,W,H)=>{arena(y,W,H,16);put(y,figure(W,H,{who:'jaeha',x:600,y:845,s:2.15,tilt:-2,ey:1.22,ir:.82,sweat:1,mouth:'o'}))});sfx(x,'번쩍!',900,1150,170,-6,['#ffffff','#bfe6ff','#3f8fd0'],{o:'#fff',i:'#14304e'});cap(x,360,1330,'THAT VOICE… WHO?\nI SHOULD BE DEAD.',{light:1})}],
// 13 the bully
'13':[1200,1500,x=>{frame(x,box(40,1340,60,0),(y,W,H)=>{arena(y,W,H,8);sword(y,1010,1130,.42,980,26,'#e8c79a',1);y.save();y.globalCompositeOperation='source-over';y.restore();put(y,figure(W,H,{who:'mingyu',x:560,y:740,s:1.25,rot:7,mouth:'grin',brow:9,er:5,ey:.8}),'rgba(255,255,255,.95)',12)});
 bub(x,320,190,"DOWN IN TEN\nSECONDS.",{to:[460,560]});bub(x,800,1330,"THAT'S A NEW RECORD,\nEVEN FOR YOU, JAE-HA!",{to:[640,960]});cap(x,230,1190,'CHOI MIN-GYU\nB-RANK',{light:1,z:32})}],
// 14 confusion
'14':[1200,1360,x=>{frame(x,box(50,1190,0,40),(y,W,H)=>{arena(y,W,H,10,{dx:-120});put(y,figure(W,H,{who:'jaeha',x:640,y:680,s:1.12,mouth:'o',ey:1.12,ir:.9,sweat:1,tilt:-8,by:-14}),'rgba(255,255,255,.95)',12)});
 bub(x,270,250,"JAE-HA…?",{to:[520,640],z:50});cap(x,840,1210,"THIS BODY. THESE SOFT HANDS…\nTHEY AREN'T MINE.",{light:1})}],
// 15 system window
'15':[1200,1400,x=>{x.fillStyle=lin(x,[0,0,0,1400],'#fff',[.12,'#0a1a34'],[.88,'#0a1a34'],'#fff');x.fillRect(0,0,1200,1400);sd=8;for(let i=0;i<60;i++)glow(x,R(0,1200),R(180,1220),R(8,40),'rgba(80,190,255,.6)');
 const w=[130,240,940,900];x.save();x.shadowColor='#4cc8ff';x.shadowBlur=50;x.fillStyle='rgba(8,34,66,.92)';x.fillRect(...w);x.restore();x.strokeStyle='#8fe2ff';x.lineWidth=4;x.strokeRect(...w);x.strokeStyle='rgba(143,226,255,.4)';x.lineWidth=2;x.strokeRect(146,256,908,868);for(const[a,b,p,q]of[[130,240,1,1],[1070,240,-1,1],[130,1140,1,-1],[1070,1140,-1,-1]])pen(x,`M${a} ${b+q*70}L${a} ${b}L${a+p*70} ${b}`,12,'#dff7ff',[1,1]);
 txt(x,'SOUL TRANSFER COMPLETE',600,330,58,{font:'Bangers',wt:400,ls:5,fill:'#eafaff',glow:'#4cc8ff'});x.fillStyle='rgba(143,226,255,.5)';x.fillRect(200,385,800,2);
 [['NAME','YOON JAE-HA'],['AGE','20'],['SCHOOL','HANSEONG HUNTER ACADEMY'],['RANK','F  (LOWEST)'],['TIME SINCE DEATH','10 YEARS']].forEach(([a,b],i)=>{txt(x,a,200,460+i*82,34,{al:'left',fill:'#7fc8ea'});txt(x,b,1000,460+i*82,38,{al:'right',fill:i==3?'#ff9a8a':'#fff'})});
 x.fillStyle='rgba(255,60,50,.16)';x.fillRect(190,880,820,190);x.strokeStyle='#ff6a58';x.strokeRect(190,880,820,190);txt(x,'SEALED MEMORY FOUND',600,930,36,{fill:'#ff9a8a'});txt(x,'"THE STRONGEST SWORD"',600,1005,60,{font:'Bangers',wt:400,ls:4,fill:'#fff1ea',glow:'#ff3a2a'})}],
// 16 Ye-rin
'16':[1200,1360,x=>{frame(x,box(40,1210,40,0),(y,W,H)=>{arena(y,W,H,9,{dx:60});rays(y,560,480,W,H,70,560,'rgba(255,255,255,.75)');put(y,figure(W,H,{who:'yerin',x:590,y:700,s:1.2,mouth:'roar',brow:12,er:5,ey:1.0,blush:.7}),'rgba(255,255,255,.95)',12)});
 bub(x,860,210,"MIN-GYU, STOP!\nTHE DUEL'S OVER!",{k:'shout',z:44});cap(x,250,1200,'SHIN YE-RIN\nCLASS PRESIDENT, A-RANK',{light:1,z:32})}],
// 17 the attack
'17':[1200,1560,x=>{frame(x,box(40,1440,0,90),(y,W,H)=>{y.fillStyle=lin(y,[0,0,W,H],'#fff1d6','#ffb27a','#c8402e');y.fillRect(0,0,W,H);rays(y,560,620,W,H,230,420,'rgba(255,255,255,.85)');rays(y,560,620,W,H,110,520,'rgba(70,10,16,.75)');
  y.save();y.globalAlpha=.35;for(let i=0;i<4;i++)sword(y,900+i*40,1180-i*30,-.1-i*.16,1150,34,'#ffe0a8',1);y.restore();sword(y,900,1180,-.1,1150,34,'#ffe0a8',1);put(y,figure(W,H,{who:'mingyu',x:520,y:900,s:1.42,rot:-13,mouth:'roar',brow:20,bw:1.7,er:9,ey:.95,ir:.78,blush:0}),'rgba(255,255,255,.95)',14);streaks(y,W,H,-1,34,'rgba(255,255,255,.8)')});
 bub(x,340,190,"IT'S OVER WHEN\nI SAY SO!",{k:'shout',z:52});sfx(x,'쐐액',890,1400,250,-9)}],
// 18 slow
'18':[1200,1120,x=>{x.fillStyle=lin(x,[0,0,0,1120],'#fff',[.1,'#0a060e'],'#0a060e');x.fillRect(0,0,1200,1120);frame(x,box(200,680,0,50),(y,W,H)=>{y.fillStyle='#0c0610';y.fillRect(0,0,W,H);put(y,figure(W,H,{who:'jaeha',x:600,y:885,s:2.3,tilt:-2,ey:.82,eyes:RED,brow:10,blush:0,shade:.5,glow:'#ff2a24',mouth:'calm',grade:{c:['rgba(10,8,40,.4)','rgba(60,0,20,.3)']},lc:'255,80,60'}),'rgba(255,40,30,.7)',20);streaks(y,W,H,0,20,'rgba(255,70,60,.55)')});
 txt(x,'…SLOW.',600,900,92,{fill:'#ffe9e2',glow:'#ff2a24',gb:40})}],
// 19 two fingers
'19':[1200,1360,x=>{x.fillStyle='#0a060e';x.fillRect(0,0,1200,120);frame(x,box(60,1230,0,-20),(y,W,H)=>{y.fillStyle='#fff';y.fillRect(0,0,W,H);rays(y,600,520,W,H,260,330,'#1a1420');rays(y,600,520,W,H,80,480,'#5f86b8');glow(y,600,520,520,'rgba(190,226,255,.9)');
  const cap2=(a,b,w,l,an,nail)=>{y.save();y.translate(a,b);y.rotate(an);const d=`M${-w} ${l} L${-w*.94} ${l*.5} C${-w*1.06} ${l*.4} ${-w*.86} ${l*.2} ${-w*.86} ${w*.5} C${-w*.8} ${-w*.7} ${w*.8} ${-w*.7} ${w*.86} ${w*.5} C${w*.86} ${l*.2} ${w*1.06} ${l*.4} ${w*.94} ${l*.5} L${w} ${l}Z`;fill(y,d,lin(y,[-w,0,w,0],'#fff0e6','#ffe3d5',[.7,'#fbcdbd'],'#e79c8e'));clip(y,d,()=>{soft(y,8,()=>fill(y,`M${w*.4} ${-w} L${w*1.3} ${-w} L${w*1.3} ${l} L${w*.6} ${l}Z`,'rgba(214,112,104,.45)'));blob(y,0,l*.46,w*.8,w*.3,0,'rgba(244,130,120,.4)',9);pen(y,`M${-w*.5} ${l*.45} C0 ${l*.42} ${w*.3} ${l*.43} ${w*.5} ${l*.46}`,3.4,'#a9574f');pen(y,`M${-w*.4} ${l*.49} C0 ${l*.47} ${w*.2} ${l*.475} ${w*.4} ${l*.5}`,2.6,'#a9574f')});if(nail){const n=`M${-w*.5} ${w*.75} C${-w*.56} ${-w*.02} ${w*.56} ${-w*.02} ${w*.5} ${w*.75} C${w*.3} ${w*.98} ${-w*.3} ${w*.98} ${-w*.5} ${w*.75}Z`;fill(y,n,lin(y,[0,0,0,w],'#fff6f0','#ffc9bc'));pen(y,n,2.6,'#b0645a',[1,.6,1])}pen(y,d.replace('Z',''),6,['#5a2a2c','#4b2023'],[.9,.7,1,.6,1,.8,1]);y.restore()};
  cap2(700,330,80,1000,-.16,1);
  // the training sword, stopped dead
  y.save();y.translate(600,520);y.rotate(-.12);const bd='M-900 -86 L640 -86 C740 -80 800 -30 820 0 C800 40 740 78 640 82 L-900 82Z';fill(y,bd,lin(y,[0,-86,0,82],'#f3d3a0','#d9a566',[.55,'#c58c4e'],'#8a5a30'));clip(y,bd,()=>{sd=6;for(let i=0;i<34;i++)pen(y,`M${R(-800,500)} ${R(-80,80)}q${R(100,300)} ${R(-14,14)} ${R(300,700)} 0`,R(2,6),'rgba(110,62,30,.4)');soft(y,5,()=>pen(y,'M-900 -60 L760 -58',16,'rgba(255,246,220,.85)',[1,1]));soft(y,12,()=>fill(y,'M-120 -90 L170 -90 L150 90 L-140 90Z','rgba(90,40,30,.5)'))});pen(y,bd,7,'#3a2114',[1,1]);y.restore();
  cap2(500,440,88,1000,.1,1);sd=12;for(let i=0;i<30;i++){const a=R(0,6.28),r=R(190,480);pen(y,`M${600+Math.cos(a)*r*.6} ${500+Math.sin(a)*r*.6}L${600+Math.cos(a)*r} ${500+Math.sin(a)*r}`,R(4,14),'#fff',[0,1,0])}});
 sfx(x,'탁!',250,1090,300,-8,['#ffffff','#d5ecff','#5a96d8'],{i:'#101c34'})}],
// 20 what
'20':[1200,1220,x=>{frame(x,box(40,1090,50,0),(y,W,H)=>{y.fillStyle=lin(y,[0,0,0,H],'#cfe0f2','#7f95ba');y.fillRect(0,0,W,H);rays(y,600,520,W,H,170,460,'rgba(20,26,54,.6)');put(y,figure(W,H,{who:'mingyu',x:600,y:760,s:1.35,ey:1.32,ir:.58,mouth:'roar',by:-18,sweat:1,blush:0,grade:{c:['rgba(110,130,200,.25)','rgba(60,60,130,.25)']}}),'rgba(255,255,255,.95)',12)});
 bub(x,290,220,"W-WHAT?!",{k:'shout',z:58});bub(x,860,1080,"WITH TWO\nFINGERS?!",{to:[690,860]})}],
// 21 the lecture
'21':[1200,1640,x=>{frame(x,box(40,1500,0,60),(y,W,H)=>{arena(y,W,H,14);y.fillStyle='rgba(16,10,40,.55)';y.fillRect(0,0,W,H);y.fillStyle=rad(y,600,640,820,'rgba(255,60,50,.5)','rgba(255,40,40,0)');y.fillRect(0,0,W,H);put(y,figure(W,H,{who:'jaeha',eyes:RED,x:600,y:830,s:1.4,rot:4,ey:.74,brow:12,bw:1.4,mouth:'smirk',er:7,blush:0,shade:.42,glow:'#ff2a24',grade:{c:['rgba(20,8,50,.36)','rgba(80,4,30,.32)']},lc:'255,110,90'}),'rgba(255,60,50,.85)',28);sd=3;for(let i=0;i<26;i++){const a=R(0,W);pen(y,`M${a} ${H} C${a-60} ${H-300} ${a+70} ${H-500} ${a+R(-60,60)} ${H-R(500,1100)}`,R(4,18),'rgba(255,70,56,.35)',[0,1,0])}});
 bub(x,310,190,"YOUR GRIP\nIS WRONG.",{to:[490,700]});bub(x,900,330,"YOUR STANCE\nIS WRONG.",{to:[760,720]});bub(x,760,1490,"AND YOUR KILLING INTENT…\nIS A JOKE.",{to:[650,1130],z:46})}],
// 22 impact
'22':[1200,1500,x=>{frame(x,box(40,1400,70,0),(y,W,H)=>{arena(y,W,H,6);y.fillStyle='rgba(255,240,220,.35)';y.fillRect(0,0,W,H);const a=400,b=820;rays(y,a,b,W,H,260,250,'rgba(255,255,255,.95)');rays(y,a,b,W,H,150,330,'rgba(30,10,26,.85)');for(let i=0;i<4;i++){y.strokeStyle=`rgba(255,255,255,${.95-i*.2})`;y.lineWidth=34-i*7;y.beginPath();y.ellipse(a,b,210+i*170,150+i*130,-.3,0,7);y.stroke()}glow(y,a,b,520,'rgba(255,190,120,1)');glow(y,a,b,260,'rgba(255,255,240,1)');
  y.save();y.translate(850,400);y.rotate(.82);y.scale(.66,.66);const q=figure(1200,1500,{who:'mingyu',x:560,y:560,s:1.0,mouth:'roar',ey:1.3,ir:.5,sweat:1,blush:0});y.translate(-560,-480);put(y,q,'rgba(255,255,255,1)',10);y.restore();glow(y,a-20,b+20,430,'rgba(255,240,200,1)');glow(y,a-40,b+40,330,'rgba(255,255,255,1)');glow(y,a-40,b+40,300,'rgba(255,255,255,1)');sd=19;for(let i=0;i<44;i++){const t=R(0,6.28),r=R(260,900),s=R(8,46);y.save();y.translate(a+Math.cos(t)*r,b+Math.sin(t)*r*.8);y.rotate(R(0,6));fill(y,`M0 ${-s} L${s*.8} 0 L${s*.2} ${s*.8} L${-s*.7} ${s*.3}Z`,i%3?'#c58c4e':'#5a3420');pen(y,`M0 ${-s} L${s*.8} 0 L${s*.2} ${s*.8}`,3,'#2a120c',[1,1]);y.restore()}streaks(y,W,H,-.55,26,'rgba(255,255,255,.85)')});
 sfx(x,'콰앙!',560,1250,360,-7)}],
// 23 stunned
'23':[1200,1200,x=>{frame(x,box(40,1060,0,40),(y,W,H)=>{arena(y,W,H,10,{dx:90});put(y,figure(W,H,{who:'yerin',mirror:1,x:610,y:720,s:1.28,mouth:'o',ey:1.2,ir:.84,by:-14,blush:1.3,hatch:1}),'rgba(255,255,255,.95)',12)});
 bub(x,290,210,"HE'S…",{z:50});bub(x,860,1060,"HE'S AN F-RANK…\nRIGHT?",{to:[680,820],z:46})}],
// 24 the broadcast
'24':[1200,1500,x=>{frame(x,box(40,1380,0,-40),(y,W,H)=>{arena(y,W,H,8,{hz:.8});y.fillStyle='rgba(20,30,70,.5)';y.fillRect(0,0,W,H);const s=mk(960,760),z=s.getContext('2d');z.fillStyle=lin(z,[0,0,960,760],'#fff6d8','#ffd98c','#e8a040');z.fillRect(0,0,960,760);rays(z,480,340,960,760,60,240,'rgba(255,255,255,.7)');put(z,figure(960,760,{who:'siwoo',x:480,y:440,s:.8,mouth:'smile',light:[1,.6]}),'rgba(255,255,255,.9)',12);z.fillStyle='rgba(110,16,28,.94)';z.fillRect(0,590,960,170);txt(z,'10TH ANNIVERSARY OF VICTORY',480,638,40,{fill:'#ffe2a8',ls:3});txt(z,'BAEK SI-WOO, SAVIOR OF THE WORLD',480,704,48,{fill:'#fff'});z.fillStyle='rgba(20,40,90,.10)';for(let i=0;i<760;i+=6)z.fillRect(0,i,960,2);
  y.save();y.shadowColor='rgba(255,220,140,.9)';y.shadowBlur=60;y.fillStyle='#0c1020';y.fillRect(98,110,1004,804);y.restore();y.drawImage(s,120,132);y.strokeStyle='#c9ccdc';y.lineWidth=8;y.strokeRect(98,110,1004,804);
  const f=sil(figure(W,H,{who:'jaeha',x:600,y:1240,s:.7}),'#0b0d1c');y.save();y.filter='drop-shadow(0 0 6px rgba(255,220,150,.9))';y.drawImage(f,0,0);y.restore()});
 cap(x,330,1410,'THE MAN WHO KILLED ME…\nIS THEIR HERO?')}],
// 25 vow
'25':[1200,1980,x=>{x.fillStyle=lin(x,[0,0,0,1980],'#fff',[.1,'#12060e'],'#08040a');x.fillRect(0,0,1200,1980);frame(x,box(180,1840,0,-50),(y,W,H)=>{abyss(y,W,H,{cx:.5,cy:.3,sd:18,moon:[600,430,300]});const g=figure(W,H,{who:'dojin',x:600,y:640,s:1.5,shade:.9,glow:'#ff2a24',mouth:'calm',grade:{c:['rgba(20,2,12,.55)','rgba(20,2,12,.9)']},lc:'255,70,50'});y.save();y.globalAlpha=.8;y.filter='drop-shadow(0 0 40px rgba(255,40,30,.9))';y.drawImage(g,0,0);y.restore();y.fillStyle=lin(y,[0,560,0,1100],'rgba(10,2,8,0)','rgba(10,2,8,.8)');y.fillRect(0,560,W,1100);
  put(y,figure(W,H,{who:'jaeha',eyes:RED,x:600,y:1330,s:1.16,mouth:'smirk',brow:13,bw:1.4,er:7,ey:.8,blush:0,shade:.3,glow:'#ff3a2a',grade:{c:['rgba(20,6,40,.2)','rgba(60,4,24,.4)']},lc:'255,120,90'}),'rgba(255,70,50,.95)',26);embers(y,W,H,56)});
 bub(x,290,330,"WAIT FOR ME,\nSI-WOO.",{dark:1,z:50});bub(x,850,1800,"THIS TIME, I'M\nCOMING FOR YOU.",{dark:1,z:52,to:[680,1560]})}],
// 26 end card
'26':[1200,900,x=>{x.fillStyle='#08040a';x.fillRect(0,0,1200,900);sword(x,600,640,0,440,14);embers(x,1200,900,26);txt(x,'TO BE CONTINUED',600,780,84,{font:'Bangers',wt:400,ls:8,fill:'#ffe9dc',glow:'#ff3a2a'})}]
};
