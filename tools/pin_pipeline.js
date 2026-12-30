// 우연님 핀터레스트 핀 만들기 도구 (아사이드 REPL에 통째로 붙여 넣고 실행)
// 쓰는 법: await setup(); const r = await render('<템플릿ID>','A'|'B'|'X'); r.url = 1000x1500 JPEG dataURL
//  - 'A' 'B' : PPT(16:9, 3쪽 이상) → 슬라이드 모음 틀 (A 표지 크게 / B 가장 쨍한 안쪽 페이지 크게)
//  - 'X'     : 그 밖의 종류 → 흐린 바탕 틀
// 작업 공간으로 옮길 때: display(await pair(urlA, urlB)) → 2000x1500 JPEG, 반으로 잘라 저장
globalThis.LOGO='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';
globalThis.getMedia = async (id, maxPages=8)=>{
  await tp2.goto('https://www.canva.com/ko_kr/templates/'+id+'/'); await sleep(4500);
  const main=async()=>await tp2.evaluate(()=>{ const c=[...document.querySelectorAll('video,img')].filter(e=>(e.currentSrc||e.src||'').includes('media.canva.com')).map(e=>({e,r:e.getBoundingClientRect()})).filter(x=>x.r.width>300).sort((a,b)=>b.r.width-a.r.width)[0]; return c?{t:c.e.tagName==='VIDEO'?'v':'i',u:c.e.currentSrc||c.e.src}:null; });
  const tb=await tp2.evaluate(()=>[...document.querySelectorAll('img')].filter(i=>i.src.includes('media.canva.com')&&i.getBoundingClientRect().width<=220).length);
  const out=[]; const first=await main(); if(first) out.push(first);
  for(let k=1;k<Math.min(tb,maxPages);k++){
    const box=await tp2.evaluate(k=>{const t=[...document.querySelectorAll('img')].filter(i=>i.src.includes('media.canva.com')&&i.getBoundingClientRect().width<=220)[k]; t.scrollIntoView({block:'center'}); const r=t.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2};},k);
    const prev=out[out.length-1].u; await tp2.mouse.click(box.x,box.y);
    let m=null; for(let w=0;w<20;w++){ await sleep(250); m=await main(); if(m&&m.u!==prev) break; }
    if(m&&m.u!==prev) out.push(m);
  }
  return {n:tb,media:out};   // media가 0이면 인쇄물 목업만 있는 템플릿 → 건너뜀
};
globalThis.frames=async(id,max=8)=>{const r=await getMedia(id,max); const out=[]; for(const m of r.media){ const f=await fetch(m.u); const b=Buffer.from(await f.arrayBuffer()); out.push('data:'+(m.t==='v'?'video/mp4':(f.headers.get('content-type')||'image/jpeg'))+';base64,'+b.toString('base64')); } return out;};
globalThis.setup=async()=>{ globalThis.tp2=await openTab('about:blank'); globalThis.rp=await openTab('about:blank'); globalThis.CACHE={}; globalThis.PINS={}; };
globalThis.render=async(id,mode)=>{ const s=CACHE[id]||(CACHE[id]=await frames(id)); return await rp.evaluate(compose,{srcs:s,mode,logo:LOGO}); };
globalThis.sheet=async(urls)=>await rp.evaluate(async (urls)=>{ const load=s=>new Promise(r=>{const i=new Image(); i.onload=()=>r(i); i.src=s;}); const c=document.createElement('canvas'); c.width=2000;c.height=1500; const g=c.getContext('2d'); for(let i=0;i<urls.length;i++){ const im=await load(urls[i]); g.drawImage(im,(i%4)*500,Math.floor(i/4)*750,500,750);} return c.toDataURL('image/jpeg',0.9).split(',')[1]; }, urls);
globalThis.pair=async(a,b)=>await rp.evaluate(async ([a,b])=>{const load=s=>new Promise(r=>{const i=new Image(); i.onload=()=>r(i); i.src=s;}); const c=document.createElement('canvas'); c.width=2000;c.height=1500; const g=c.getContext('2d'); g.fillStyle='#000'; g.fillRect(0,0,2000,1500); g.drawImage(await load(a),0,0); if(b) g.drawImage(await load(b),1000,0); return c.toDataURL('image/jpeg',0.95).split(',')[1];},[a,b]);
globalThis.compose =
async function compose({srcs, mode, logo}){
  const load=s=>new Promise((res,rej)=>{const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=s;});
  const vid=s=>new Promise(async res=>{const v=document.createElement('video'); v.muted=true; v.preload='auto'; v.src=s; await new Promise(r=>{v.onloadeddata=r; setTimeout(r,6000);}); const d=v.duration||1; v.currentTime=Math.max(0,d-0.08); await new Promise(r=>{v.onseeked=r; setTimeout(r,4000);}); const c=document.createElement('canvas'); c.width=v.videoWidth||800; c.height=v.videoHeight||450; c.getContext('2d').drawImage(v,0,0,c.width,c.height); res(c);});
  const px=(src,n=32)=>{const c=document.createElement('canvas'); c.width=c.height=n; const x=c.getContext('2d'); x.drawImage(src,0,0,n,n); return x.getImageData(0,0,n,n).data;};
  const stat=src=>{const d=px(src,24); const L=[]; for(let i=0;i<d.length;i+=4)L.push(.299*d[i]+.587*d[i+1]+.114*d[i+2]); const m=L.reduce((a,b)=>a+b)/L.length; return {m,s:Math.sqrt(L.reduce((a,b)=>a+(b-m)**2,0)/L.length)};};
  const hsv=(r,g,b)=>{const mx=Math.max(r,g,b),mn=Math.min(r,g,b); return {s:mx?(mx-mn)/mx:0,v:mx/255};};
  const colors=src=>{const d=px(src,48); let vr=0,vg=0,vb=0,vn=0,ar=0,ag=0,ab=0,sat=0; const n=d.length/4; for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2]; ar+=r;ag+=g;ab+=b; const h=hsv(r,g,b); sat+=h.s; if(h.s>0.45&&h.v>0.35){vr+=r;vg+=g;vb+=b;vn++;}} return {vivid:vn/n>0.04?[vr/vn,vg/vn,vb/vn]:null, mean:[ar/n,ag/n,ab/n], sat:sat/n};};
  const lum=c=>(.299*c[0]+.587*c[1]+.114*c[2])/255;
  let items=[]; for(const s of srcs){ try{ items.push(s.startsWith('data:video')? await vid(s): await load(s)); }catch(e){} }
  items=items.filter((it,i)=>stat(it).s>=12 || i===0);
  const W=1000,H=1500,cv=document.createElement('canvas'); cv.width=W;cv.height=H; const g=cv.getContext('2d');
  const rr=(x,y,w,h,r)=>{g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath();};
  const card=(img,x,y,w,h,rot=0,r=16,sh=[.30,46,18])=>{g.save(); g.translate(x+w/2,y+h/2); g.rotate(rot*Math.PI/180); g.shadowColor=`rgba(0,0,0,${sh[0]})`; g.shadowBlur=sh[1]; g.shadowOffsetY=sh[2]; rr(-w/2,-h/2,w,h,r); g.fillStyle='#fff'; g.fill(); g.shadowColor='transparent'; g.clip(); g.drawImage(img,-w/2,-h/2,w,h); g.restore();};
  const hero=items[0], ar=hero.width/hero.height; let layout='';
  if((mode==='A'||mode==='B') && ar>1.5 && items.length>=3){
    let big=items[0], rest=items.slice(1);
    if(mode==='B'){ let bi=1,bs=-1; items.slice(1).forEach((it,i)=>{const s=colors(it).sat; if(s>bs){bs=s;bi=i+1;}}); big=items[bi]; rest=[items[0],...items.slice(1).filter((_,i)=>i+1!==bi).reverse()]; }
    rest=rest.slice(0,6); if(rest.length%2===1 && rest.length>1) rest=rest.slice(0,rest.length-1);
    const cb=colors(big); let bg = mode==='A' ? (cb.vivid||cb.mean) : (colors(items[0]).mean);
    if(mode==='B' && cb.vivid) bg=cb.vivid.map(v=>v*0.55);
    const cl=lum(cb.mean), bl=lum(bg); if(Math.abs(cl-bl)<0.12) bg = cl>0.5?[28,28,28]:[244,244,244];
    g.fillStyle=`rgb(${bg.map(Math.round).join(',')})`; g.fillRect(0,0,W,H);
    const rows=Math.ceil(rest.length/2); const gridH=rows*242+(rows-1)*20; const total=495+40+gridH; const y0=150+Math.max(0,(1290-total)/2);
    card(big,60,y0,880,495,0,18,[.18,28,12]);
    rest.forEach((it,i)=>card(it,60+(i%2)*450,y0+495+40+Math.floor(i/2)*262,430,242,0,14,[.18,28,12]));
    layout='deck'+mode+rest.length;
  } else {
    const cover=(img,x,y,w,h)=>{const r=Math.max(w/img.width,h/img.height); const iw=img.width*r, ih=img.height*r; g.drawImage(img,x+(w-iw)/2,y+(h-ih)/2,iw,ih);};
    g.filter='blur(70px) saturate(1.4)'; cover(hero,-200,-200,W+400,H+400); g.filter='none';
    g.fillStyle= stat(cv).m>200?'rgba(0,0,0,0.10)':'rgba(0,0,0,0.14)'; g.fillRect(0,0,W,H);
    const X0=60,Y0=175,AW=880,AH=1265; const n=items.length;
    if(ar>=1.15){ let k=Math.min(n, ar>1.5?3:2); let w=AW,h=w/ar; while(k>1 && k*h+(k-1)*36>AH) k--;
      if(k===1){ const dh=AH-h-80; const y1=Y0+20; card(items[0],X0,y1,w,h); const im=items[0]; let cw=im.width/1.5, ch=cw*dh/w; if(ch>im.height){ch=im.height; cw=ch*w/dh;} const cc=document.createElement('canvas'); cc.width=Math.round(cw); cc.height=Math.round(ch); cc.getContext('2d').drawImage(im,(im.width-cw)/2,(im.height-ch)/2,cw,ch,0,0,cc.width,cc.height); card(cc,X0,y1+h+40,w,dh); layout='land1zoom'; }
      else { const tot=k*h+(k-1)*36; let y=Y0+(AH-tot)/2; for(let i=0;i<k;i++){ card(items[i],X0,y,w,h); y+=h+36;} layout='land'+k; } }
    else if(n>=3 && ar<0.8){ let bw=520,bh=bw/ar; if(bh>AH){bh=AH;bw=bh*ar;} let sw=AW-bw-24, sh=sw/ar; if(2*sh+24>bh){sh=(bh-24)/2; sw=sh*ar;} const tw=bw+24+sw, x=X0+(AW-tw)/2, y=Y0+(AH-bh)/2; card(items[0],x,y,bw,bh); card(items[1],x+bw+24,y,sw,sh); card(items[2],x+bw+24,y+sh+24,sw,sh); layout='trio'; }
    else if(n>=2){ let fw=AW*0.8, fh=fw/ar; if(fh>AH*0.9){fh=AH*0.9; fw=fh*ar;} const fx=X0+(AW-fw)/2-40, fy=Y0+(AH-fh)/2+20; card(items[1],fx+110,fy-50,fw*0.94,fh*0.94,5); card(items[0],fx,fy,fw,fh,-1.5); layout='peek'; }
    else { let w=Math.min(AW,840), h=w/ar; if(h>AH){h=AH; w=h*ar;} card(items[0],X0+(AW-w)/2,Y0+(AH-h)/2,w,h); layout='single'; }
  }
  const lg=await load('data:image/png;base64,'+logo); const lc=document.createElement('canvas'); lc.width=lg.width; lc.height=lg.height; const lx=lc.getContext('2d'); lx.drawImage(lg,0,0); const id2=lx.getImageData(0,0,lc.width,lc.height);
  const reg=g.getImageData(60,50,240,50).data; let lm=0; for(let i=0;i<reg.length;i+=4) lm+=.299*reg[i]+.587*reg[i+1]+.114*reg[i+2]; lm/=reg.length/4; const col=lm>150?[17,17,17]:[255,255,255];
  for(let i=0;i<id2.data.length;i+=4){ const l=.299*id2.data[i]+.587*id2.data[i+1]+.114*id2.data[i+2]; id2.data[i]=col[0];id2.data[i+1]=col[1];id2.data[i+2]=col[2]; id2.data[i+3]=l; }  // 로고 원본은 검정 바탕에 흰 글자 → 밝은 곳(글자)만 남긴다
  lx.putImageData(id2,0,0);
  g.drawImage(lc,60,62,220,220*lc.height/lc.width);
  return {url:cv.toDataURL('image/jpeg',0.93), layout, n:items.length, ar:+ar.toFixed(2)};
}
;
