const q=(s,p=document)=>p.querySelector(s),qa=(s,p=document)=>Array.from(p.querySelectorAll(s))
const paths={
 mail:'M3 5h18v14H3z M3 6l9 7 9-7',menu:'M3 5h18 M3 12h18 M3 19h18',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0z M14.4 10a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0',
 cap:'M1 9l11-5 11 5-11 5z M5 11v5q7 6 14 0v-5 M22 10v6',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0z M16 16l5.5 5.5',close:'M5 5l14 14M5 19L19 5',
 play:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0 M10 8l6 4-6 4z',next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',
 layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
 lab:'M8 3h8 M10 3v6L3.5 19q-1 2 1.5 2h14q2.5 0 1.5-2L14 9V3 M7 14h10',print:'M6 8V3h12v5 M6 17H2V9h20v8h-4 M6 14h12v7H6z M18 11h1',
 list:'M4 5h.1M4 12h.1M4 19h.1M9 5h12M9 12h12M9 19h12',
 person:'M15.1 8.4a3.1 3.1 0 1 1-6.2 0 3.1 3.1 0 1 1 6.2 0 M5.5 20.4c1-3.5 3.4-5.2 6.5-5.2s5.5 1.7 6.5 5.2',
 doc:'M6.5 2.5h8l4.5 4.5v14.5h-12.5z M14.5 2.5v4.5h4.5 M9.5 12.5h6 M9.5 16h6'
}
function ico(name){return '<i data-icon="'+name+'"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[name]+'"/></svg></i>'}
qa('i[data-icon]').forEach(x=>x.outerHTML=ico(x.dataset.icon))
function scene(el,W,H){
 const box=el.getBoundingClientRect(),w=box.width,h=box.height,d=Math.min(3,Math.max(2,devicePixelRatio||1))
 el.width=Math.round(w*d);el.height=Math.round(h*d)
 const ctx=el.getContext('2d');ctx.scale(el.width/(W||w||1),el.height/(H||h||1))
 ctx.lineJoin='round';ctx.lineCap='round'
 function line(points,c,width=1){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=c;ctx.lineWidth=width;ctx.stroke()}
 function dot(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
 return {ctx,w,h,line,dot}
}
function waves(){
 const el=q('#waves'),{ctx,w,h,line,dot}=scene(el)
 if(!w)return
 const pic=q('.portrait').getBoundingClientRect(),area=el.getBoundingClientRect(),cx=w<=760?w*.79:w*.73,cy=w<=760?pic.top+pic.height/2-area.top:h*.5
 const mob=w<=760,span=mob?w*.77:Math.max(w*.58,630),amp=mob?Math.min(73,w*.16):Math.min(144,h*.28),start=mob?w*.34:Math.max(w*.396,Math.min(515,w*.54))
 function coord(x,u,phase){
 let t=(x-cx)/span
 return cy+amp*(.86*Math.sin(10*t-0.15+u*1.96+phase)+.38*Math.sin(17*t+.75-u*1.54+phase*.6)-.15+u*.44)
 }
 for(let group=0;group<2;group++){
  const g=ctx.createLinearGradient(start,0,w,0)
  const palette=group?['#075a8e00','#14588464','#0c609377','#367ba060','#065888ad']:['#0a9d9900','#12aca88a','#068e90be','#26989485','#018a90b8']
  ;[0,.235,.4,.73,1].forEach((t,i)=>g.addColorStop(t,palette[i]))

  for(let n=0;n<=48;n++){
   const u=n/48-.5,pts=[]
   for(let x=start;x<=w+2;x+=1.5)pts.push([x,coord(x,u,group*2.25)])
   line(pts,g,n===0||n===48?1.16:.72)
  }
 }
 for(let j=0;j<3;j++){
  const base=cy+(j-1)*amp*1.16
  for(let x=start+10;x<w;x+=8){
    let t=(x-start)/(w-start)
    const y=base+Math.sin(t*11+j*2)*amp*.44
    dot(x,y,1,'rgba(11,116,143,'+Math.min(t*.6,.42)+')')
  }
 }
 for(const [s,p] of [[-.351,-.88],[-.238,.88],[.235,-1.09],[.31,.78],[-.40,.2],[.45,-.22]]){
  const x=cx+span*s,y=cy+amp*p
  if(mob||x<w*.48)continue
  line([[x-4,y],[x+4,y]],'#4d929fa8');line([[x,y-4],[x,y+4]],'#4d929fa8')
 }
}
function cover(el,idx){
 const {ctx:c,line,dot}=scene(el,420,192),colors=[['#eaf6ff','#d4eafb'],['#fff4e4','#ffe5ce'],['#f3f0ff','#e4e1fc']][idx]
 const g=c.createLinearGradient(0,0,385,192);g.addColorStop(0,colors[0]);g.addColorStop(1,colors[1]);c.fillStyle=g;c.fillRect(0,0,420,192)
 const ink=['#1468a4','#b95e25','#6754b5'][idx]
 for(let i=-1;i<28;i++){
   line([[i*18,0],[i*18,192]],ink+'12',.75);line([[0,i*18],[420,i*18]],ink+'12',.75)
 }
 if(!idx){
  c.translate(7,9);c.scale(.985,.96);c.lineWidth=2.15;c.strokeStyle=ink
  const wire=(...p)=>line(p,ink,2.05)
  function resistor(x,y,rot=0){
   c.save();c.translate(x,y);c.rotate(rot)
   const p=[[-37,0],[-25,0]];for(let i=0;i<8;i++)p.push([-22+i*6,i%2?8:-8]);p.push([23,0],[37,0]);wire(...p);c.restore()
  }
  const node=(x,y)=>{dot(x,y,4.6,ink);dot(x,y,2,'#f5fcff')}
  wire([60,87],[60,59],[90,59]);resistor(127,59);wire([164,59],[239,59])
  c.beginPath();c.moveTo(239,59);for(let i=0;i<4;i++)c.bezierCurveTo(237+i*15,39,256+i*15,39,254+i*15,59);c.lineWidth=2.1;c.stroke()
  wire([299,59],[354,59],[354,102]);wire([338,102],[370,102]);wire([338,111],[370,111]);wire([354,111],[354,153],[60,153],[60,125])
  c.beginPath();c.arc(60,106,19,0,Math.PI*2);c.stroke()
  wire([55,99],[65,99]);wire([60,94],[60,104]);wire([55,114],[65,114])
  wire([195,59],[195,69]);resistor(195,106,Math.PI/2);wire([195,143],[195,168]);wire([182,168],[208,168]);wire([187,174],[203,174]);wire([192,180],[198,180])
  ;[[60,59],[60,153],[195,59],[195,153],[354,59],[354,153]].forEach(p=>node(...p))
  c.font='italic 17px Georgia,serif';c.fillStyle='#155580';c.fillText('Vₛ',16,111);c.fillText('R₁',124,40);c.fillText('R₂',214,111);c.fillText('L',265,33);c.fillText('C',378,112)
  c.setLineDash([4,4]);line([[80,153],[80,183],[26,183]],'#408dc738',1);line([[354,59],[395,59],[395,21],[420,21]],'#408dc75c',1)
 }else if(idx===1){
   const map=(x,y)=>{
    const z=3*(1-x)**2*Math.exp(-x*x-(y+1)**2)-10*(x/5-x**3-y**5)*Math.exp(-x*x-y*y)-1/3*Math.exp(-((x+1)**2)-y*y)
    return [214+(x+y)*33.3,95+(x-y)*11.1-z*8.2,z]
   }
   const hues=['#303266','#3a53a1','#386abb','#6394c5','#90bbc5','#f6df9c','#ffbd54','#fb8133','#ef4f1f','#bf2e10','#942108']
   for(let i=-25;i<25;i++)for(let j=25;j>-25;j--){
    let x=i*.117,y=j*.117,s=.117
    const a=[map(x,y),map(x+s,y),map(x+s,y-s),map(x,y-s)]
    const v=a.reduce((z,p)=>z+p[2],0)/4
    const p=Math.max(0,Math.min(9.999,4.95+v*.69+(x-y)*.11)),n=Math.floor(p)
    c.beginPath();a.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.closePath()
    const rgb=[1,3,5].map(j=>parseInt(hues[n].slice(j,j+2),16)*(1-p+n)+parseInt(hues[n+1].slice(j,j+2),16)*(p-n))
    c.fillStyle='rgb('+rgb.join(',')+')';c.fill()
    c.lineWidth=.63;c.strokeStyle='rgba(95,45,23,.56)';c.stroke()
   }
 }else{
   const val=t=>104-55*Math.sin(2*Math.PI*(t-.244)*3.04)*(.78+.33*Math.cos((t-.51)*Math.PI*3))-12*Math.sin(t*29)
   line([[0,104],[420,104]],'#6051aa85',1.15)
   for(let i=0;i<10;i++){
    const pts=[]
    for(let x=-3;x<425;x+=1.3)pts.push([x,val(x/420+i*.003)+i*2])
    line(pts,'#5849be12',.7)
   }
   const pts=[]
   for(let x=-3;x<=424;x+=1)pts.push([x,val(x/420)])
   line(pts,'#796ad6',1.75)
   for(let x=6;x<=420;x+=12){
    const y=val(x/420)
    line([[x,104],[x,y]],'#624fb9',1.65);dot(x,y,3.5,'#5441a5');dot(x,104,1.55,'#6855b4')
   }
 }
}
function field(el,i){
 const {ctx:c,line,dot}=scene(el,120,112)
 const curve=(fn,col='#008182')=>line(Array.from({length:120},(_,j)=>[j,fn(j)]),col,1.7)
 if(i===0){
 for(let y=0;y<4;y++){let points=[];for(let j=0;j<120;j++){let t=(j+7*y)%(36-y*4);points.push([j,27+y*22-(t<3?19*(1-t/3):11*(t-3)/(33-y*4))])}line(points,y%2?'#098786':'#244c77',1.6)}
 }else if(i===1){for(let j=0;j<12;j++)for(let k=0;k<10;k++){let z=Math.exp(-((((9-k)-j*.7)/1.7)**2))*.7+Math.sin(j*2+k)**2*.09;c.fillStyle='rgba(0,111,119,'+(.08+z)+')';c.fillRect(j*10,k*10+6,9,9)}}
 else if(i===2){for(let k=0;k<2;k++){const p=[];for(let j=0;j<720;j++){const t=j*.04,r=4+t*1.58;p.push([60+Math.cos(t+k*3)*r,56+r*Math.sin(t+k*3)])}line(p,k?'#087f80':'#85a5bc',1.45)}}
 else{for(let a=.15;a<1.2;a+=.19)curve(x=>100-90*(x/120)**a,'rgba(0,108,118,'+(.3+a*.5)+')')}
}
function paintArt(){
 if(q('#home').hidden)return
 waves();qa('.cover canvas').forEach(cover);qa('.field canvas').forEach(field)
}

const labs=[
 {title:'Charging a capacitor',about:'A 5 V step charges a capacitor through a resistor. Change the resistance or capacitance and compare the voltage after 10 ms.',formula:'v(t) = 5[1 − exp(−t/RC)]',controls:[['Resistance','kΩ',1,20,1,5],['Capacitance','µF',1,10,1,2]],task:'Find two different pairs of R and C that produce the same curve.',answer:'Try 5 kΩ with 2 µF, then 10 kΩ with 1 µF. Both give RC = 10 ms. After 10 ms the voltage is 5(1 − e⁻¹) ≈ 3.16 V.',topic:'131'},
 {title:'A damped sinusoid in MATLAB',about:'Use a time vector and element-wise multiplication to model a decaying oscillation. The envelope sets the peak amplitude at each instant.',formula:'x(t) = exp(−αt) sin(2πft)',controls:[['Frequency','Hz',1,16,1,5],['Decay rate','s⁻¹',0,10,.5,2]],task:'Make the envelope fall to about 37% of the initial amplitude in 0.25 s.',answer:'Set α = 4 s⁻¹. At 0.25 s the envelope is exp(−4 × 0.25) ≈ 0.368. Changing frequency changes the oscillations inside that envelope.',topic:'241'},
 {title:'Sampling and aliasing',about:'The dots show samples of a cosine. When the tone crosses the Nyquist frequency, a lower frequency can produce the same samples.',formula:'fₐ = |f − fₛ round(f/fₛ)|',controls:[['Input tone','Hz',1,60,1,17],['Sample rate','Hz',10,100,2,24]],task:'At 24 samples/s, find a frequency below 12 Hz that produces the same samples as a 17 Hz cosine.',answer:'Use 7 Hz. A 17 Hz cosine folds to |17 − 24| = 7 Hz. Their phases differ at most by a sign and whole cycles at every sampling instant, so the cosine values agree.',topic:'312'}
]
function lab(i){
 const a=labs[i]
 return `<article class="wrap narrow panel lab"><div class="labtop"><h2>${a.title}</h2><button class="small" id="reset">Reset</button></div><p>${a.about}</p>
 <div class="labctrl">${a.controls.map(([n,u,min,max,step,v],i)=>`<div><label for="slider${i}">${n}<output></output></label><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" id="slider${i}"></div>`).join('')}</div>
 <div class="formula">${a.formula}</div><div id="labChart"></div><div id="readout" aria-live="polite"></div>
 <section class="practice"><div class="we-label">Try it</div><p>${a.task}</p><details><summary>Check solution</summary><p>${a.answer}</p></details></section>
 <h3>Reproduce in MATLAB</h3><div id="labcode"></div><a class="plain" href="${courseurl(i,a.topic)}">Open the related lesson ${ico('next')}</a></article>`
}
function startLab(i){
 const a=labs[i],r=qa('.labctrl input')
 function update(){
  const [u,v]=r.map((el,j)=>{const label=el.value+' '+a.controls[j][1];q('output',el.parentElement).textContent=label;el.setAttribute('aria-valuetext',label);return +el.value})
  const seq=(max,n=600)=>Array.from({length:n+1},(_,j)=>max*j/n)
  let code,result,data,xlabel,ylabel
  const trace=(x,fn,name,mode='lines')=>({x,y:x.map(fn),name,mode})
  if(i===0){
    const tau=u*v,fn=t=>5*(1-Math.exp(-t/tau))
    data=[trace(seq(50),fn,'Capacitor voltage'),trace([10],fn,'At 10 ms','markers')]
    result='Time constant = '+tau+' ms   ·   Voltage at 10 ms = '+fn(10).toFixed(3)+' V'
    xlabel='Time (ms)';ylabel='Voltage (V)'
    code=`R = ${u}e3; C = ${v}e-6;
t = linspace(0,0.05,601);
V = 5*(1-exp(-t/(R*C)));
plot(t*1000,V); grid on
xlabel('Time (ms)'); ylabel('Voltage (V)')
disp(5*(1-exp(-0.01/(R*C))))`
  }else if(i===1){
   const env=t=>Math.exp(-v*t)
   data=[trace(seq(1),t=>env(t)*Math.sin(2*Math.PI*u*t),'Signal'),trace(seq(1),env,'Envelope')]
   result='Period = '+(1000/u).toFixed(2)+' ms   ·   Envelope at 0.25 s = '+env(.25).toFixed(3)
   xlabel='Time (s)';ylabel='Amplitude'
   code=`f = ${u}; alpha = ${v};
t = linspace(0,1,601);
env = exp(-alpha*t);
x = env .* sin(2*pi*f*t);
plot(t,x,t,env,'--'); grid on
xlabel('Time (s)'); legend('Signal','Envelope')`
  }else{
   const alias=Math.abs(u-v*Math.round(u/v)),fn=t=>Math.cos(2*Math.PI*u*t)
   data=[trace(seq(.5),fn,'Original')]
   if(u!==alias)data.push(trace(seq(.5),t=>Math.cos(2*Math.PI*alias*t),'Alias'))
   data.push(trace(seq(.5,v/2),fn,'Samples','markers'))
   result='Nyquist frequency = '+v/2+' Hz   ·   Apparent frequency = '+alias+' Hz'
   xlabel='Time (s)';ylabel='Amplitude'
   code=`f = ${u}; fs = ${v};
t = linspace(0,0.5,601); ts = 0:1/fs:0.5;
fa = abs(f-fs*round(f/fs));
plot(t,cos(2*pi*f*t),t,cos(2*pi*fa*t),'--')
hold on; stem(ts,cos(2*pi*f*ts),'filled'); hold off
xlabel('Time (s)'); grid on
legend('Original','Apparent tone','Samples')`
  }
  plot(q('#labChart'),data,xlabel,ylabel,{},i===0?[0,5]:[-1.1,1.1])
  q('#readout').textContent=result
  q('#labcode').innerHTML='<section class="codebox" data-ext="m"><div class="codebar"><b>MATLAB</b><button data-copy>Copy</button><button data-save aria-label="Download MATLAB code">.m</button></div><pre tabindex="0"><code>'+h(code)+'</code></pre></section>'
 }
 r.forEach(el=>el.oninput=update)
 q('#reset').onclick=()=>{r.forEach((el,j)=>el.value=a.controls[j][5]);update()};update()
}
function drawChart(el){
 const {data,layout}=JSON.parse(q('script',el).textContent),host=q('.plot',el)
 host.replaceChildren()
 const groups=[...new Set(data.map(a=>a.yaxis||'y'))]
 for(const y of groups){
  const pane=document.createElement('div');host.append(pane)
  const group=data.filter(a=>(a.yaxis||'y')===y),axis=layout['yaxis'+y.slice(1)]||{},xaxis=layout['xaxis'+y.slice(1)]||{}
  plot(pane,group,xaxis.title||'',axis.title||'',{x:xaxis.type,y:axis.type})
 }
}
function plot(host,data,xlabel,ylabel,scale={},limits){
 const colors=['#06787b','#be531c','#5155bb','#937007','#2c759e'],d=data[0],heat=d.type==='heatmap',surface=d.type==='surface'
 host.innerHTML='<div class="chartkey"></div><canvas tabindex="0"></canvas><div class="probe"></div>'
 const clean=s=>strip(s?.text||s||'').replace(/&lt;/g,'<').replace(/&gt;/g,'>')
 q('.chartkey',host).innerHTML=data.map((s,i)=>s.name?'<span><b style="background:'+colors[i]+'"></b>'+h(clean(s.name))+'</span>':'').join('')
 const el=q('canvas',host),tip=q('.probe',host)
 el.setAttribute('aria-label',(clean(ylabel)||'Values')+' by '+(clean(xlabel)||'sample')+'. Use left and right keys to inspect the data.')
 const {w,h:H,ctx:c,line,dot}=scene(el)
 if(!w)return
 const narrow=w<510,cat=typeof d.x[0]==='string',bar=d.type==='bar',X=data.flatMap(a=>a.x),Y=data.flatMap(a=>a.y)
 const minX=cat?0:Math.min(...X),maxX=cat?X.length-1:Math.max(...X)
 const minY=limits?.[0]??(bar&&scale.y!=='log'?Math.min(0,...Y):Math.min(...Y)),maxY=limits?.[1]??(bar&&scale.y!=='log'?Math.max(0,...Y):Math.max(...Y))
 const L=narrow?49:65,R=w-22,T=26,B=H-(cat?20:39),ph=B-T,pw=R-L
 const logx=scale.x==='log',logy=scale.y==='log'
 function fraction(a,b,z,log){if(log)return Math.log(z/a)/Math.log(b/a);return (z-a)/(b-a||1)}
 const xp=x=>L+pw*(cat?(d.x.indexOf(x)+.5)/d.x.length:heat?(d.x.indexOf(x)+.5)/d.x.length:bar?.04+.92*fraction(minX,maxX,x,logx):fraction(minX,maxX,x,logx))
 const yp=y=>B-ph*(heat?(d.y.indexOf(y)+.5)/d.y.length:logy?.06+.88*fraction(minY,maxY,y,true):limits?fraction(minY,maxY,y,false):.05+.90*fraction(minY,maxY,y,false))
 const fmt=x=>typeof x==='number'?String(+x.toPrecision(4)):clean(x)
 function label(t,x,y,align='center',color='#43596b',size=12){c.fillStyle=color;c.font=size+'px DM,Arial,sans-serif';c.textAlign=align;c.fillText(t,x,y)}
 const at=(a,b,f,log)=>log?a*(b/a)**f:a+(b-a)*f
 if(surface){
  let angle=.65
  const render=()=>{
   c.clearRect(0,0,w,H)
   let parts=[]
   const project=(i,j)=>{let x=d.x[i],y=d.y[j],z=d.z[j][i],u=x*Math.cos(angle)+y*Math.sin(angle),v=y*Math.cos(angle)-x*Math.sin(angle);return [w/2+u*Math.min(w/25,23),H*.63+v*6-z*110,v,z]}
   for(let i=1;i<d.x.length;i++)for(let j=1;j<d.y.length;j++)parts.push([project(i-1,j-1),project(i,j-1),project(i,j),project(i-1,j)])
   for(const p of parts.sort((a,b)=>a[0][2]-b[0][2])){
    c.fillStyle='hsl('+(200-165*p[0][3])+',60%,58%)';c.beginPath();for(const [x,y] of p)c.lineTo(x,y);c.closePath();c.fill();c.lineWidth=.4;c.strokeStyle='#25455e';c.stroke()
   }
  }
  render();tip.textContent='Rotate the surface by dragging or using the left and right keys.'
  el.setAttribute('aria-label',tip.textContent);el.style.touchAction='pan-y'
  el.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.2:.2;render()}}
  el.onpointerdown=e=>el.setPointerCapture(e.pointerId);el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId)){angle+=e.movementX/65;render()}};return
 }
 const stepX=narrow?3:5
 if(!heat)for(let j=0;j<5;j++){
  let v=at(minY,maxY,j/4,logy),y=yp(v)
  line([[L,y],[R,y]],'#dae6e9');label(fmt(v),L-8,y+4,'right')
 }
 label(clean(ylabel),L,14,'left')
 if(!cat)label(clean(xlabel),(L+R)/2,H-3)
 if(!heat&&!cat)for(let j=0;j<=stepX;j++){
  let x=at(minX,maxX,j/stepX,logx)
  label(fmt(x),xp(x),B+17)
 }
 let index=0
 if(heat){
  const vals=d.z.flat().filter(Number.isFinite),mi=Math.min(...vals),mx=Math.max(...vals)
  for(let j=0;j<d.y.length;j++)for(let i=0;i<d.x.length;i++){
   const z=d.z[j][i],f=(z-mi)/(mx-mi||1),x=xp(d.x[i]),y=yp(d.y[j])
   c.fillStyle='hsl('+(193-174*f)+',58%,'+(35+f*38)+'%)'
   c.fillRect(x-pw/d.x.length/2,y-ph/d.y.length/2,pw/d.x.length+.3,ph/d.y.length+.3)
   if(d.y.length<4)label(fmt(z),x,y+4,'center',f<.5?'white':'#123',16)
  }
  d.x.forEach((v,i)=>{if(i%Math.ceil(d.x.length/5)===0)label(fmt(v),xp(v),B+16)})
  d.y.forEach((v,i)=>{if(i%Math.ceil(d.y.length/5)===0)label(fmt(v),L-8,yp(v)+4,'right')})
 }else{
  data.forEach((s,i)=>{
    const pts=s.x.map((x,j)=>[xp(x),yp(s.y[j])])
    if(s.type==='bar'){
     pts.forEach(([x,y],j)=>{
      const a=Math.min(74,pw*.72/s.x.length),b=logy?B:yp(0);c.fillStyle=colors[i];c.fillRect(x-a/2,y,a,b-y)
      if(cat)label(String(j+1),x,B+15)
     })
    }else{
      if(s.mode!=='markers')line(pts,colors[i],1.8)
      if(s.mode?.includes('markers'))pts.forEach(([x,y])=>dot(x,y,s.x.length>60?2.2:4,colors[i]))
    }
  })
 }
 function probe(k,j=0){
  index=Math.min(d.x.length-1,Math.max(0,k))
  const x=d.x[index]
  if(heat)tip.textContent='x = '+fmt(x)+'   ·   y = '+fmt(d.y[j])+'   ·   z = '+fmt(d.z[j][index])
  else tip.textContent=fmt(x)+'   ·   '+data.map(s=>{let i=s.x.indexOf(x);if(i<0)return '';return (s.name?clean(s.name)+' = ':'')+fmt(s.y[i])}).filter(Boolean).join('    ·    ')
 }
 if(cat)tip.textContent=d.x.map((x,j)=>(j+1)+'. '+clean(x)+' = '+fmt(d.y[j])).join('    ·    ')
 else probe(0)
 function nearest(values,mapper,target){return values.reduce((a,x,i)=>Math.abs(mapper(x)-target)<Math.abs(mapper(values[a])-target)?i:a,0)}
 el.onpointermove=el.onpointerdown=e=>{if(!cat)probe(nearest(d.x,xp,e.offsetX),heat?nearest(d.y,yp,e.offsetY):0)}
 el.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();probe(index+(e.key==='ArrowLeft'?-1:1))}}
}

const model=JSON.parse(q('#model').textContent),courses=model.courses,extra=model.extra
const h=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const ids=['network-theory','matlab','dsp']
const desc=['Analyse circuits with Kirchhoff’s laws, network theorems, transients and resonance.','Build matrix models, visualise data and design filters in MATLAB and Simulink.','Explore sampling, convolution, Fourier transforms and digital filter design.']
const rnames=['Spiking neural networks','Time-frequency analysis','Applied mathematical modelling','Fractional calculus']
const rdesc=['Model neuronal firing and study how spikes carry information.','Track changing spectral components with short-time Fourier analysis.','Study coupled systems, oscillations and synchronisation.','Explore memory effects through non-integer derivatives.']
const roman=['I','II','III','IV','V']
function courseurl(i,s=''){return '#course/'+ids[i]+(s?'/'+s:'')}
function topics(i){return courses[i].units.flatMap((u,j)=>u.topics.map(t=>({...t,unit:j})))}
q('#cards').innerHTML=courses.map((c,i)=>`<a class="coursecard card${i+1}" href="${courseurl(i)}"><div class="cover"><canvas aria-hidden="true"></canvas><span class="tag">${c.meta.split(' · ')[0]}</span></div><div class="cardcopy"><h3>${c.title}</h3><p>${desc[i]}</p><div class="coursemeta"><span>${ico('book')}${topics(i).length} topics</span><span>${ico('play')}${c.lectures.length} lectures</span></div></div></a>`).join('')
q('#fields').innerHTML=rnames.map((n,i)=>`<a class="field" href="#research/${i+1}"><div><canvas aria-hidden="true"></canvas></div><div><h3>${n}</h3><p>${rdesc[i]}</p></div></a>`).join('')
q('#projectlist').innerHTML=[3,0,1,2].map(i=>`<a class="project" href="#projects/${i+1}"><span>${i===2?'Planned':'Ongoing'}</span><h3>${extra[4+i].title}</h3>${ico('next')}</a>`).join('')
q('#papers').innerHTML=model.pubs.join('')
const scholarProfiles=[
 {name:'Google Scholar',desc:'All publications with citation counts and h-index',url:'https://scholar.google.co.in/citations?user=-jbB60EAAAAJ&hl=en',id:'user -jbB60EAAAAJ',icon:'cap',fg:'#1a5fb4',bg:'#e7f0fb'},
 {name:'ORCID',desc:'Persistent digital identifier for researchers',url:'https://orcid.org/0000-0003-2726-0614',id:'0000-0003-2726-0614',icon:'person',fg:'#4c8b0f',bg:'#eef6e3'},
 {name:'Web of Science',desc:'Author record and citation metrics',url:'https://www.webofscience.com/wos/author/record/ABI-3510-2020',id:'ResearcherID ABI-3510-2020',icon:'doc',fg:'#b95e25',bg:'#fff1e6'},
 {name:'Scopus',desc:'Author profile with documents and citation metrics',url:'https://www.scopus.com/authid/detail.uri?authorId=57212573077',id:'Author ID 57212573077',icon:'layers',fg:'#6754b5',bg:'#f0eefb'}
]
q('#profilelist').innerHTML=scholarProfiles.map(p=>`<a class="profilecard" href="${p.url}" target="_blank" rel="noopener"><span class="pbadge" style="color:${p.fg};background:${p.bg}">${ico(p.icon)}</span><div class="pbody"><h3>${p.name}</h3><p>${p.desc}</p><span class="pid">${p.id}</span></div>${ico('next')}</a>`).join('')
paintArt()
const details=q('#details'), home=q('#home'), menu=q('#menu'), finder=q('#lookup'), query=q('#query')
let cleanup=null
function closeMenu(){menu.classList.remove('open');q('.hamb').setAttribute('aria-expanded','false')}
q('.hamb').onclick=()=>{q('.hamb').setAttribute('aria-expanded',menu.classList.toggle('open'))}
function current(name){
 for(const a of qa('a',menu)){
  if(a.hash==='#'+name)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
}
function activeSection(){
 if(home.hidden)return
 const sections=qa('#home>section')
 let s=sections.filter(x=>x.getBoundingClientRect().top<=innerHeight*.28+40).pop()||sections[0]
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)s=sections.at(-1)
 current(s.id)
}
addEventListener('scroll',activeSection,{passive:true})
function showHome(name){
 const was=home.hidden
 home.hidden=false;details.hidden=true;details.innerHTML=''
 if(was)paintArt()
 document.title='Dr. S. A. Malik | Teaching & Research'
 const sec=q('#'+name)
 current(name)
 if(name==='profile')window.scrollTo({top:0,behavior:'instant'})
 else window.scrollTo({top:sec.getBoundingClientRect().top+scrollY-q('.mast').offsetHeight,behavior:'instant'})
}
function tab(url,name,active){return '<a href="'+url+'" '+(active?'aria-current="page"':'')+'>'+name+'</a>'}
function topPart(back,label,name,meta,tabs){
 return `<div class="detailhead"><div class="wrap"><p class="printsrc">Dr. S. A. Malik &middot; Electronics &amp; Communication Engineering &middot; Islamic University of Science and Technology</p><div class="toolrow"><a class="back" href="#${back}">${ico('prev')}All ${back}</a><button class="searchbtn" data-find aria-label="Search courses">${ico('search')}Search courses</button></div><h1>${name}</h1>${meta?'<p>'+meta+'</p>':''}<div class="tabs" aria-label="${label} sections">${tabs}</div></div></div>`
}
function learn(i,id){
 const c=courses[i],ts=topics(i)
 const t=ts.find(x=>x.id===id)||ts[0],k=ts.indexOf(t),unit=c.units[t.unit]
 const nav=c.units.map((u,j)=>`<details ${j===t.unit?'open':''}><summary>Unit ${roman[j]}<strong>${h(u.title)}</strong></summary>${u.topics.map(x=>`<a href="${courseurl(i,x.id)}" ${x.id===t.id?'aria-current="page"':''}>${h(x.name)}</a>`).join('')}</details>`).join('')
 const links=[-1,1].map(s=>ts[k+s]?`<a class="small" href="${courseurl(i,ts[k+s].id)}">${s===-1?ico('prev')+'Previous topic':'Next topic'+ico('next')}</a>`:`<a href="${courseurl(i,s<0?'syllabus':'lab')}" class="small">${s<0?'Syllabus':'Interactive lab'}</a>`).join('')
 return `<div class="wrap lessonlayout"><aside><details class="toc" ${innerWidth>900?'open':''}><summary>${ico('list')}Course outline</summary><div>${nav}</div></details></aside><article class="panel">
 <div class="toolrow"><span class="unitlabel">Unit ${roman[t.unit]} · Topic ${k+1} of ${ts.length}</span><button class="print" aria-label="Print topic" title="Print topic" data-print>${ico('print')}</button></div>
 <h2>${h(t.name)}</h2><div class="notes">${t.notes}</div>
 ${t.chart}<section class="practice"><div class="we-label">Practice problem</div><p>${h(t.test[0])}</p><details><summary>Check solution</summary><p>${h(t.test[1])}</p></details></section>
 <div class="toolrow samplehead"><h3>Code examples</h3><button class="small" data-split>Compare code</button></div>
 <div class="topic-code-grid">${t.code}</div>${t.sample?'<details class="sample"><summary>Sample Python output</summary><pre>'+t.sample+'</pre></details>':''}
 <div class="navlesson">${links}</div></article></div>`
}
function syllabus(i){
 const c=courses[i];return `<article class="wrap narrow panel"><div class="toolrow"><h2>Course syllabus</h2><button class="print" aria-label="Print syllabus" data-print>${ico('print')}</button></div><p>${c.objective}</p>
 ${c.units.map((unit,j)=>`<section class="syllunit"><div class="unitlabel">Unit ${roman[j]}</div><h3>${h(unit.title)}</h3><p>${h(unit.body)}</p><a class="plain" href="${courseurl(i,unit.topics[0].id)}">Open lessons${ico('next')}</a></section>`).join('')}
 <h3>Learning outcomes</h3>${c.outcomes}<div class="books">${c.books}</div></article>`
}
function lectures(i){
 const c=courses[i]
 return `<article class="wrap narrow panel"><div class="toolrow"><h2>Video lectures</h2><a class="plain" href="${c.playlist}" target="_blank" rel="noopener">${ico('play')}YouTube playlist</a></div>
 <label class="lecturefilter">${ico('search')}<input type="search" id="filter" placeholder="Search ${c.lectures.length} lectures" aria-label="Search lectures"></label><div id="videos"></div></article>`
}
function filterVideos(i,s,selected){
 const v=courses[i].lectures
 q('#videos').innerHTML=v.map((l,j)=>!match(l.name+' '+strip(l.info),s)?'':`<details class="video" id="video-${j}"><summary><span class="play">${ico('play')}</span><span>${h(l.name)}</span><span class="time">${h(l.duration)}</span></summary><div class="videoInside"><div class="player"><button class="btn solid" data-watch="${l.id}">${ico('play')}Play lecture</button><a href="${h(l.link)}" target="_blank" rel="noopener" class="plain">Watch on YouTube</a></div><div class="lecture-topics">${l.info}</div></div></details>`).join('')||'<p>No lectures match. Try another topic.</p>'
 if(selected!=null){const a=document.getElementById('video-'+selected);if(a){a.open=true;requestAnimationFrame(()=>a.scrollIntoView({block:'start',behavior:'instant'}))}}
}
function stopVideo(n){q('iframe',n)?.remove();q('button[data-watch]',n).hidden=false}
function renderCourse(i,sub,lec){
 let c=courses[i]
 const areas=['lab','syllabus','lectures'],active=areas.includes(sub)?sub:'lessons'
 const tabs=[['lessons','Lessons'],['lab','Interactive lab'],['syllabus','Syllabus'],['lectures','Video lectures ('+c.lectures.length+')']].map(([id,n])=>tab(courseurl(i,id),n,active===id)).join('')
 details.innerHTML=topPart('courses','Course',c.title,c.meta,tabs)+(active==='lessons'?learn(i,sub):active==='lab'?lab(i):active==='syllabus'?syllabus(i):lectures(i))
 if(active==='lectures'){filterVideos(i,'',lec);q('#filter').oninput=e=>filterVideos(i,e.target.value)}
 if(active==='lab')startLab(i)
 if(active==='lessons'){
 const toc=q('.toc');const a=q('a[aria-current]',toc)
 if(innerWidth>900)toc.parentNode.scrollTop=Math.max(0,a.getBoundingClientRect().top-toc.getBoundingClientRect().top-176)
 }
}
function detailExtra(section,index,part){
 const a=extra[index+(section==='projects'?4:0)]
 if(!a)return showHome(section)
 const keys=Object.keys(a.tabs),active=keys.includes(part)?part:keys[0]
 const labels={overview:'Overview',simulation:'Simulation',results:'Results',milestones:'Milestones',methodology:'Methodology',visualization:'Visualisation'}
 const tabs=keys.map(k=>tab('#'+section+'/'+(index+1)+'/'+k,labels[k],k===active)).join('')
 const note=active==='results'?'<div class="researchnote">Figures and metrics are from the supplied project notes. Simulated and illustrative results are labelled below.</div>':''
 details.innerHTML=topPart(section,'Research',a.title,section==='projects'?(index===2?'Planned':'Ongoing'):'',tabs)+'<article class="wrap narrow panel contentpanel">'+note+a.tabs[active]+'</article>'
}
function route(){
 closeMenu();if(finder.open)finder.close()
 if(cleanup){cleanup();cleanup=null}
 const [section,id,part,lec]=location.hash.slice(1).split('/')
 q('#modelLabPage').hidden=section!=='model-lab'
 if(section==='model-lab'){
  home.hidden=true;details.hidden=true
  current('model-lab')
  const frame=q('#modelLabFrame')
  if(!frame.getAttribute('src'))frame.src='model-lab/index.html'
  document.title='Model Lab | Dr. S. A. Malik'
  q('main').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})
  return
 }

 const ci=ids.indexOf(id)
 if(section==='content'){q('main').focus();return}
 if(!(section==='course'&&ci>=0)&&!(['research','projects'].includes(section)&&id&&/^[1-4]$/.test(id)))return showHome(['profile','courses','research','projects','publications','profiles'].includes(section)?section:'profile')
 home.hidden=true;details.hidden=false
 current(section==='course'?'courses':section)
 if(section==='course')renderCourse(ci,part,lec)
 else detailExtra(section,Number(id)-1,part)
 const active=q('.tabs [aria-current]')
 if(active)q('.tabs').scrollLeft=Math.max(0,active.offsetLeft-q('.tabs').offsetLeft-32)
 document.title=(q('article h2',details)?.textContent||q('h1',details).textContent)+' | Dr. S. A. Malik'
 q('main').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})
 qa('.chart',details).forEach(drawChart)
}
const strip=s=>s.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&')
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
function match(text,input){const val=normal(text);return normal(input).split(' ').every(x=>val.includes(x))}
const lookup=[{name:'Model Lab',label:'Python simulation and fixed-point verification',url:'#model-lab',key:'model lab python equations floating fixed point simulation verilog',level:0}]
courses.forEach((c,i)=>{
 const a=c.title+' '+c.meta.split(' · ')[0]+(i===2?' DSP':'')
 lookup.push({name:c.title,label:c.meta.split(' · ')[0]+' · Course',url:courseurl(i),key:a,level:0})
 lookup.push({name:labs[i].title,label:c.title+' · Interactive lab',url:courseurl(i,'lab'),key:a+' lab '+labs[i].title,level:1})
 for(const t of topics(i))lookup.push({name:t.name,label:c.title+' · Unit '+roman[t.unit],url:courseurl(i,t.id),key:a+' '+t.name+' '+c.units[t.unit].title,level:2})
 c.lectures.forEach((l,j)=>lookup.push({name:l.name,label:c.title+' · Video lecture',url:courseurl(i,'lectures/'+j),key:a+' '+l.name+' '+strip(l.info.split('</p>')[0]),level:3}))

})
scholarProfiles.forEach(p=>lookup.push({name:p.name,label:'Scholar profile · opens externally',url:p.url,key:'scholar profile research profile '+p.name+' '+p.id+' publications citations metrics',level:0}))
function fillHits(){
 const a=query.value.trim()
 const hits=lookup.filter(x=>a?match(x.key,a):x.level<=1).sort((x,y)=>x.level-y.level)
 q('#hits').innerHTML='<div class="sidecap">'+(a?(hits.length===1?'1 result':hits.length+' results'):'Courses and interactive labs')+'</div>'+hits.map(x=>`<a href="${x.url}"><strong>${h(x.name)}</strong><span>${h(x.label)}</span></a>`).join('')+(hits.length?'':'<p>Try a course code or a shorter keyword.</p>')
}
function find(){finder.showModal();query.value='';fillHits();query.focus()}
query.oninput=fillHits
finder.onclick=e=>{if(e.target===finder)finder.close()}
finder.onsubmit=e=>{e.preventDefault();finder.close()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeMenu()
 if(e.key==='Enter'&&e.target===query){e.preventDefault();q('#hits a')?.click()}
 if((e.key==='/'||(e.key==='k'&&(e.metaKey||e.ctrlKey)))&&!finder.open&&!e.target.matches('input,textarea')){e.preventDefault();find()}
})
async function copyCode(btn,s){
 try{
  if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(s)
  else throw Error()
 }catch{
 const ta=document.createElement('textarea');ta.value=s;ta.style.cssText='position:fixed;top:0;left:0;opacity:.01';document.body.append(ta);ta.select()
 const ok=document.execCommand('copy');ta.remove();if(!ok){const r=document.createRange();r.selectNodeContents(q('code',btn.closest('.codebox')));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);btn.textContent='Selected';return}
 }
 btn.textContent='Copied';setTimeout(()=>btn.textContent='Copy',1600)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a'),btn=e.target.closest('button')
 if(!e.target.closest('.navrow'))closeMenu()
 if(a&&finder.open&&!a.getAttribute('href')?.startsWith('#'))finder.close()
 if(a&&a.getAttribute('href')?.startsWith('#')){
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault();if(finder.open)finder.close()
  if(location.hash!==a.hash)history.pushState(null,'',a.hash);route()
 }
 if(!btn)return
 if(btn.matches('.finder,[data-find]'))find()
 if(btn.hasAttribute('data-print'))print()
 if(btn.hasAttribute('data-split')){
 const on=q('.lessonlayout').classList.toggle('compare')
 btn.textContent=on?'Show outline':'Compare code'
 btn.scrollIntoView({block:'center',behavior:'instant'})
 }
 if(btn.dataset.watch){
  const f=document.createElement('iframe')
  f.title='Lecture video';f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(btn.dataset.watch)+'?autoplay=1&rel=0';f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true
  btn.before(f);btn.hidden=true
 }
 const box=btn.closest('.codebox')
 if(!box)return
 const source=q('code',box).textContent
 if(btn.hasAttribute('data-copy'))copyCode(btn,source)
 if(btn.hasAttribute('data-run'))execute(btn,source)
 if(btn.hasAttribute('data-save')){
  const link=document.createElement('a'),url=URL.createObjectURL(new Blob([source+'\n'],{type:'text/plain'}))
  link.href=url;link.download='malik_'+(q('.panel h2')||q('.detailhead h1')).textContent.replace(/[^a-z0-9]+/gi,'_').toLowerCase().slice(0,40)+'_'+(qa('.codebox').indexOf(box)+1)+'.'+box.dataset.ext
  link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
})
document.addEventListener('toggle',e=>{if(e.target.matches('.video')&&!e.target.open)stopVideo(e.target)},true)
let runtime
function script(url){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=url;s.onload=resolve;s.onerror=()=>reject(new Error('The online Python runtime could not load. Check your connection or download the .py file.'));document.head.append(s)})}
async function execute(btn,source){
 const out=q('.result',btn.closest('.codebox'));out.hidden=false;btn.disabled=true
 out.textContent='Loading Python and scientific packages. The first run needs an internet connection.'
 try{
 const base='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'
 if(!runtime)runtime=(async()=>{if(!window.loadPyodide)await script(base+'pyodide.js');const py=await loadPyodide({indexURL:base});await py.loadPackage(['numpy','scipy','matplotlib']);return py})().catch(e=>{runtime=null;throw e})
 const py=await runtime;out.textContent='Running example…'
 py.globals.set('_lesson',source)
 const result=JSON.parse(py.runPython(`import contextlib, io, base64, json
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.close("all")
_log=io.StringIO()
with contextlib.redirect_stdout(_log):
    exec(_lesson, {"__name__":"__main__"})
_figures=[]
for _i in plt.get_fignums():
    _b=io.BytesIO()
    plt.figure(_i).savefig(_b,format="png",bbox_inches="tight")
    _figures.append(base64.b64encode(_b.getvalue()).decode())
plt.close("all")
json.dumps([_log.getvalue(),_figures])`))
 out.textContent=result[0]||(!result[1].length?'Completed without printed output.':'')
 result[1].forEach(b=>{const img=new Image();img.alt='Python example output';img.src='data:image/png;base64,'+b;out.append(img)})
 }catch(error){out.textContent=error.message||'Unable to run this example. Use the .py download to run locally.'}
 finally{btn.disabled=false}
}
let resizeTimer
addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{paintArt();if(!home.hidden)return;qa('.chart').forEach(drawChart);if(q('#labChart'))q('.labctrl input').dispatchEvent(new Event('input'))},120)})
if('scrollRestoration'in history)history.scrollRestoration='manual'
addEventListener('popstate',route)
route()
document.fonts.ready.then(()=>{paintArt();if(!home.hidden&&location.hash.length>1)route()})

window.addEventListener('message',event=>{
 const frame=q('#modelLabFrame')
 if(event.origin!==location.origin||event.source!==frame.contentWindow||event.data?.type!=='model-lab-height')return
 const height=Number(event.data.height)
 if(Number.isFinite(height))frame.style.height=Math.max(600,Math.min(14000,height))+'px'
})
