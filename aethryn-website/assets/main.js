(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* header */
const h=$('header.top');let ly=0;
addEventListener('scroll',()=>{const y=scrollY;h.classList.toggle('solid',y>30);h.classList.toggle('hide',y>ly&&y>300&&!$('nav.main.open'));ly=y;
 const st=$('.steps');if(st){const r=st.getBoundingClientRect();st.style.setProperty('--p',Math.max(0,Math.min(100,(innerHeight*.6-r.top)/r.height*100))+'%')}},{passive:true});
const bg=$('.burger'),nv=$('nav.main');
bg&&bg.addEventListener('click',()=>{const o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});
/* cursor */
if(matchMedia('(hover:hover)').matches){const c=document.createElement('div');c.className='cur';document.body.append(c);let x=0,y=0,tx=0,ty=0;
 addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY});(function t(){x+=(tx-x)*.2;y+=(ty-y)*.2;c.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(t)})();
 document.addEventListener('pointerover',e=>c.classList.toggle('big',!!e.target.closest('.row,.card,.panel')))}
/* magnetic buttons */
$$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
/* ribbons: the signature moment */
$$('canvas.ribbon').forEach(cv=>{
 const ctx=cv.getContext('2d'),box=cv.parentElement;let W,H,dpr=Math.min(devicePixelRatio||1,2);
 const m={x:null,y:null};const N=64;
 const cols=[[255,106,26],[255,143,132],[25,195,255]];
 const R=[0,1,2,3].map(i=>({ph:i*1.7,pts:Array.from({length:N},()=>({x:0,y:0})),w:[46,34,28,20][i],off:i*.55,ready:false}));
 const rs=()=>{const b=box.getBoundingClientRect();W=b.width;H=b.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener('resize',rs);
 box.addEventListener('pointermove',e=>{const b=box.getBoundingClientRect();m.x=e.clientX-b.left;m.y=e.clientY-b.top});
 box.addEventListener('pointerleave',()=>{m.x=null});
 let t=0,vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(box);
 const mix=(a,b,k)=>a+(b-a)*k;
 function col(k,a){const s=k*2,i=Math.min(1,Math.floor(s)),f=s-i,A=cols[i],B=cols[i+1];return `rgba(${mix(A[0],B[0],f)|0},${mix(A[1],B[1],f)|0},${mix(A[2],B[2],f)|0},${a})`}
 function frame(){requestAnimationFrame(frame);if(!vis)return;t+=rm?0:.012;ctx.clearRect(0,0,W,H);
  R.forEach((r,ri)=>{
   const cx=W*(box.dataset.cx||.68),cy=H*.45;
   let hx=cx+Math.sin(t*1.1+r.ph)*W*.26+Math.sin(t*2.3+r.ph*2)*W*.05;
   let hy=cy+Math.cos(t*.9+r.ph*1.3)*H*.3+Math.sin(t*1.7+r.ph)*H*.06;
   if(m.x!==null){hx=mix(hx,m.x+Math.sin(t*3+r.ph)*60,.55);hy=mix(hy,m.y+Math.cos(t*2.6+r.ph)*60,.55)}
   if(!r.ready){r.pts.forEach(p=>{p.x=hx;p.y=hy});r.ready=true}
   r.pts[0].x=mix(r.pts[0].x,hx,.12);r.pts[0].y=mix(r.pts[0].y,hy,.12);
   for(let i=1;i<N;i++){const a=r.pts[i-1],p=r.pts[i];p.x=mix(p.x,a.x,.24);p.y=mix(p.y,a.y,.24)}
   for(let i=N-1;i>0;i--){const a=r.pts[i],b=r.pts[i-1],k=1-i/N,x=(a.x+b.x)/2,y=(a.y+b.y)/2;
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineCap='round';
    ctx.lineWidth=Math.max(1,r.w*Math.sin(k*Math.PI*.5+.05)*(.8+.2*Math.sin(t*3+i*.2+r.off)));
    ctx.strokeStyle=col(((i/N)+ri*.18+t*.05)%1,.5+.4*k);ctx.stroke()}
  })}
 frame()});
/* contact form -> mailto (replace with a form service when live) */
const f=$('#enq');if(f){f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
 const body=`Name: ${d.get('name')}\nCompany: ${d.get('company')}\nEmail: ${d.get('email')}\nService: ${d.get('service')}\nTimeline: ${d.get('timeline')}\n\n${d.get('desc')}`;
 location.href=`mailto:${f.dataset.to}?subject=${encodeURIComponent('Project enquiry from '+d.get('name'))}&body=${encodeURIComponent(body)}`;
 $('.ok').style.display='block';f.reset()})}
})();
