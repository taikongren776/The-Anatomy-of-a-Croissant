const $=(q,n=document)=>n.querySelector(q), $$=(q,n=document)=>[...n.querySelectorAll(q)];
const motion=matchMedia('(prefers-reduced-motion: reduce)'), clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t;
const chapters=[
 ['block','I','方块','The Block','包入黄油板','先把黄油夹在两张纸之间，敲成一块四角分明的方板。拿起一角，能弯下去而不裂，才算敲好了。我量到的是 16 °C；擀面杖比温度计更挑剔，它一压就知道里面有没有硬块。','将方板斜放在擀开的面团上，四角向内收，捏紧接缝。把它翻过来，掌下应当是一只平整的信封。封口若留下一条小路，黄油总能找到。','面团信封','黄油入位','折起四角','封口完成'],
 ['fold','II','三次折叠','The Letter Fold','三次信笺折','沿长边轻轻擀，把信封拉成一条长纸。上端折到三分之一处，下端盖过来。第一封信寄给冰箱，里面有三层黄油。让绷紧的面筋松下来，然后转九十度，再给冰箱写一封。','第二折得九层，第三折得二十七层。算术只花一秒，面团可不吃这一套。擀时若发现它在尺子旁悄悄缩短，把它盖好送回冷处。再加把劲，通常只会得到一张更倔的饼。','单层黄油','第一次三折','第二次三折','第三次三折'],
 ['roll','III','卷起','The Roll','把三角形卷成螺旋','最后一次擀薄，切出等腰三角形。切边露着细纹，刀要直起直落；锯来锯去会把刚分好的书页粘成一册。轻轻牵长尖端，从宽边起卷，指腹往前送半圈，再跟上半圈。','尖端压在底下，免得烤到一半向你招手。卷好的小东西仍然很沉。搬到烤盘上时留足地方：你此刻量出的间距，是留给下午那只可颂的。','裁切三角','卷起底边','收拢层次','尖端朝下'],
 ['oven','IV','烤箱','The Oven','从紧密螺旋到蜂窝','在我的厨房，这一盘在 26 °C 的地方待了两小时。轻推烤盘，面团像布丁一样颤，层间已经能看见细小的阴影。酵母先用气体撑起骨架，进炉后，面团与黄油里的水才接着化成蒸汽。','送进预热至 200 °C 的烤箱。薄片被推开，黄油融化，湿软的面片逐渐定住；原先挨得很近的曲线，成了蜂窝的壁。十八分钟后取出，在架子上放凉。现在切，刀刃会把你等了半天的拱顶一一压塌。','入盘','醒发中','入炉膨胀','烤至深金'],
 ['shatter','V','碎裂','The Shatter','听一听，再尝','我把它放在一张白纸上，从尖角掰下一小段。先是一声短促的脆响，接着几片棕金色的壳掉下来。中间能拉出薄膜，指尖闻得到奶油香，底部带一点烤榛子的苦味。纸上留下证据，盘子倒显得颇为无辜。','下面这张表是从我的烤盘上抄下来的。每次只改一件事，记住黄油摸起来的样子，也记住面团在盘上怎样晃动。下一炉出问题时，这比一张漂亮的成品照片有用。']
];
const links=chapters.map(c=>'<a href="#'+c[0]+'"><i>'+c[1]+'</i>'+c[2]+'</a>').join('');
$('.rail').insertAdjacentHTML('beforeend',links);$('#contents').innerHTML=links;
const menu=$('#menu');function closeMenu(){menu.setAttribute('aria-expanded','false');$('#contents').hidden=true}
menu.onclick=()=>{const open=$('#contents').hidden;$('#contents').hidden=!open;menu.setAttribute('aria-expanded',open)};
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#contents').hidden){closeMenu();menu.focus()}});
const intro=c=>'<div class="chapter-no">CHAPTER '+c[1]+'</div><h2 class="reveal">'+c[3]+'</h2><div class="subtitle">'+c[4]+'</div>';
const body=c=>'<p>'+c[5]+'</p><p>'+c[6]+'</p>';
const ids=['A','B','C','D'];
$('#chapters').innerHTML=chapters.map((c,i)=>i===4?'<section class="tasting" id="shatter">'+intro(c)+'<div class="closing"><div>'+body(c)+'</div><table><caption>我的故障排查笔记</caption><thead><tr><th>烤盘上的迹象</th><th>下一炉怎么改</th></tr></thead><tbody><tr><td>黄油漏出</td><td>开酥温度太高，回冷后再擀。</td></tr><tr><td>面包芯发韧</td><td>醒发不足，等面团轻推会颤再入炉。</td></tr><tr><td>黄油碎成小岛</td><td>黄油板太硬，轻敲至能弯曲。</td></tr><tr><td>卷尖翘起</td><td>最后一圈将尖端收在底部。</td></tr></tbody></table></div></section>':'<section class="chapter '+c[0]+'" id="'+c[0]+'"><div class="prose">'+intro(c)+body(c)+(i===1?'<blockquote class="reveal">“可颂主要是一个不赶时间的选择。”</blockquote>':'')+'</div><figure class="drawing"><div class="figtop"><span>SECTION '+ids[i]+'—'+ids[i]+'</span><span>'+c[4]+'</span></div><svg class="diagram" viewBox="0 0 560 325" role="img" aria-label="'+c[4]+'交互技术图"></svg>'+(i===3?'<div class="controls" aria-label="剖面图例"><button data-kind="shell"></button><button data-kind="film"></button><button data-kind="cell"></button></div>':'')+'<figcaption class="caption" aria-live="off"></figcaption><div class="readout"></div><div class="step" hidden><button class="prev">上一阶段</button><span></span><button class="next">下一阶段</button></div></figure></section>').join('');
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}));$$('.reveal').forEach(el=>observer.observe(el));
const ns='http://www.w3.org/2000/svg', f=x=>x.toFixed(2);
function tag(name,a={},content=''){return '<'+name+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'>'+content+'</'+name+'>'}
const path=(d,fill='none',stroke='#916a3d',more={})=>tag('path',{d,fill,stroke,...more});
const label=(x,y,t,extra={})=>tag('text',{x,y,fill:'#77552e','font-size':13,'font-family':'Georgia,serif',...extra},t);
const measured=(x,y,w,t)=>path('M'+x+' '+y+'h'+w+'m0 -4v8m-'+w+' -8v8','none','#aa916c')+label(x+w/2,y+19,t,{'text-anchor':'middle'});
const curve=(pts,closed=false)=>'M'+pts.map(p=>p.map(f).join(',')).join(' L')+(closed?' Z':'');
function block(p){let a=clamp(p*2),b=clamp(2*p-1),diamond=[[280,50],[410,153],[280,256],[150,153]],corners=[[150,50],[410,50],[410,256],[150,256]];
let s=path(curve(corners,true),'#ecd09b')+path(curve(diamond,true),'#f4c663');
for(let i=0;i<4;i++){let q=i%2?a:b, fold=.5-.5*Math.cos(q*Math.PI),[x,y]=corners[i];s+=path(curve([diamond[(i+3)%4],diamond[i],[mix(x,280,fold),mix(y,153,fold)]],true),'#f2deb0','#9c794c')}
return s+path('M180 125l-38 -35H88','none','#997747')+label(68,80,'Détrempe')+measured(150,279,260,'280 g  /  beurre')+label(423,158,'16 °C')}
function folded(p){const v=Math.min(2,Math.floor(p*3)),u=clamp(p*3-v),n=3**v;
const panel=(x1,y1,x2,y2)=>{const depth=9+v*4;let s=path(curve([[x1,y1],[x2,y2],[x2,y2+depth],[x1,y1+depth]],true),'#f3d898');for(let j=0;j<n;j++){let d=(j+.5)*depth/n;s+=path(curve([[x1,y1+d],[x2,y2+d]]),'none','#ae792a',{'stroke-width':.7})}return s};
let a=Math.PI*clamp(u*2),b=Math.PI*clamp(u*2-1);
return label(40,55,'Butter strata')+label(40,112,String(3**Math.floor(p*3+.0001)).padStart(2,'0'),{'font-size':54})+panel(220,205,335,205)+panel(220,205,220-115*Math.cos(a),205-104*Math.sin(a)-u*15)+panel(335,200,335+115*Math.cos(b),200-105*Math.sin(b)-u*29)+tag('g',{transform:'translate('+f(120+260*u)+' '+f(130-22*Math.sin(a))+') rotate(-12)'},tag('rect',{x:-40,y:-4,width:80,height:8,rx:4,fill:'#9e693c'})+tag('rect',{x:-26,y:-12,width:52,height:24,rx:6,fill:'#cc9a5e',stroke:'#79522e'}))+measured(105,257,345,'1/3                 1/3                 1/3')}
function roll(p){let front=255-p*152,half=87*(1-p*.82);let s=path(curve([[126,56],[126-half,front],[126+half,front]],true),'#f2d99b');
for(let i=0;i<7;i++){let w=half+22*p-i*4;s+=tag('rect',{x:126-w,y:front+i*3.3,width:2*w,height:14,rx:6,fill:i%2?'#f2cf86':'#deb05c',stroke:'#a17842'})}
s+=path('M222 '+front+'H489M222 '+(front+36)+'H489','none','#ab9473',{'stroke-dasharray':'3 5'});let pts=[];for(let i=0;i<220;i++){let k=i/219,ang=k*(2+p*16),r=4+64*k;pts.push([395+Math.cos(ang)*r,172+Math.sin(ang)*r])}return s+path(curve(pts),'none','#a87a3f',{'stroke-width':10,'stroke-linecap':'round'})+path(curve(pts),'none','#f2d293',{'stroke-width':7})+measured(40,285,174,'PLAN')+measured(313,285,163,'ELEVATION')}
const tau=Math.PI*2, turns=12.5;
const cells=Array.from({length:150},(_,i)=>{const t=.45+12.05*Math.sqrt((i+.5)/150);return {t,dt:12.05/(4*Math.sqrt(150*(i+.5))),id:i}});
function point(t,r,p){let a=t*tau, ripple=1+.021*Math.sin(5*a+.7*r)+.013*Math.cos(8*a-r*.4);
let x=Math.cos(a)*r/13.25*ripple,y=Math.sin(a)*r/13.25*ripple;
return [264+x*147*(1+.4*p),196+(y<0?y:Math.sqrt(1+y)-1)*110*(1+.56*p)]}
function tone(a,b,t){return 'rgb('+a.map((v,i)=>Math.round(mix(v,b[i],t))).join(',')+')'}
const names=p=>p<.55?{shell:['表皮','包在最外面的面团，仍然柔软。'],film:['面片','擀薄后绕成螺旋的面团。'],cell:['黄油线','隔开相邻面片的薄黄油带。']}:{shell:['外壳','烘干、褐变的最外层酥皮。'],film:['膜','气孔之间被拉薄并定形的面片。'],cell:['气孔','气体与蒸汽撑开、随后定形的空腔。']};
let selection=null;
function makePores(){
  const shell=Array.from({length:128},(_,i)=>point(i/128,12.65,1));
  const sites=cells.map(({t,id})=>point(t+.008*Math.sin(id*9.3),Math.min(12.25,t+.29+.17*Math.cos(id*3.1)),1));
  return sites.map(([cx,cy],i)=>{
    let poly=shell;
    for(let j=0;j<sites.length&&poly.length;j++){
      if(i===j)continue;
      const [bx,by]=sites[j], nx=bx-cx,ny=by-cy,mid=(nx*(bx+cx)+ny*(by+cy))/2;
      const next=[];
      for(let k=0;k<poly.length;k++){
        const a=poly[k],b=poly[(k+1)%poly.length],da=nx*a[0]+ny*a[1]-mid,db=nx*b[0]+ny*b[1]-mid;
        if(da<=0)next.push(a);
        if((da<0)!==(db<0))next.push([mix(a[0],b[0],da/(da-db)),mix(a[1],b[1],da/(da-db))])
      }
      poly=next
    }
    const seed=point(cells[i].t+.0001,cells[i].t+.45,1),base=point(cells[i].t,cells[i].t+.45,1);
    const angle=Math.atan2(seed[1]-base[1],seed[0]-base[0]);
    return Array.from({length:17},(_,k)=>{
      const a=angle-k*tau/16,dx=Math.cos(a),dy=Math.sin(a);let dist=18;
      for(let n=0;n<poly.length;n++){
        const [ax,ay]=poly[n],[bx,by]=poly[(n+1)%poly.length],ex=bx-ax,ey=by-ay,det=dx*ey-dy*ex;
        if(Math.abs(det)<1e-8)continue;
        const h=((ax-cx)*ey-(ay-cy)*ex)/det,u=((ax-cx)*dy-(ay-cy)*dx)/det;
        if(h>=0&&u>=0&&u<=1)dist=Math.min(dist,h)
      }
      const airGap=dist*(.86+.055*Math.sin(i*3.13));
      return [cx+dx*airGap,cy+dy*airGap]
    })
  })
}

const pores=makePores();
function oven(p){let bake=clamp((p-.43)/.57),outside=[],inside=[];
for(let i=0;i<=160;i++){outside.push(point(i/160,13.3,p));inside.push(point(i/160,12.76,p))}
const draw=(pts,group,id,fill,stroke,width,closed)=>{let on=selection?.kind===group&&(selection.id==null||selection.id===id);return path(curve(pts,closed),on&&closed?'#edb33a':fill,on?'#713710':stroke,{'stroke-width':on?2.6:width,'data-kind':group,'data-id':id})};
let s=draw(outside,'shell',0,tone([228,198,143],[151,77,21],bake),'#916536',1.8,true)+draw(inside,'film',0,tone([250,228,181],[246,198,115],bake),'#ba8c4d',.8,true);
s+='<defs><clipPath id="pore-boundary">'+path(curve(inside,true),'white','none')+'</clipPath></defs><g clip-path="url(#pore-boundary)">';for(let i=0;i<27;i++){let pts=[];for(let k=0;k<=52;k++){let t=(i+k/52)*turns/27;pts.push(point(t,.38+t,p))}s+=draw(pts,'film',i+1,'none',tone(i%2?[191,145,78]:[224,182,109],[242,194,112],bake),1.05,false)}
for(const {t,dt,id} of cells){let pts=[];for(let k=0;k<=16;k++){let a=k*tau/16,tt=t+dt*.94*Math.cos(a);let radial=.12+.35*p;let r=tt+(.45+.06*Math.sin(t*9))+Math.sin(a)*radial*(1+.17*Math.cos(a+id));let flat=point(tt,r,p),end=pores[id][k],open=p*p*(3-2*p);pts.push([mix(flat[0],end[0],open),mix(flat[1],end[1],open)])}
s+=draw(pts,'cell',id,tone([223,180,95],[150+18*Math.sin(id),87+16*Math.sin(id),39],bake),'#ac793a',.52,true)}
s+='</g>';for(let i=0;i<3;i++){let x=184+i*66;s+=path('M'+x+' 75q-13 -12 0 -24t3 -25','none','#997443',{class:'steam',opacity:bake*.8})}
let temp=air(p),h=115*temp/200;s+=tag('rect',{x:506,y:95,width:7,height:125,rx:3,fill:'#eadabc',stroke:'#907149'})+tag('rect',{x:508,y:214-h,width:3,height:h,fill:'#9f5425'})+tag('circle',{cx:509.5,cy:219,r:6,fill:'#9f5425'})+path('M496 '+(214-h)+'h8','none','#643a1c')+label(508,242,temp+' °C',{'text-anchor':'middle'})+measured(264-147*(1+.4*p),274,294*(1+.4*p),'Δ WIDTH   +'+Math.round(p*40)+'%');
let pos=selection?.pos||[350,140],x=clamp(pos[0],78,426),y=clamp(pos[1],32,245);let word=selection?names(p)[selection.kind][0]:'';
s+=tag('g',{id:'leader','pointer-events':'none',visibility:selection?'visible':'hidden'},path('M'+x+' '+y+'L430 48h48','none','#6d4321')+tag('circle',{cx:x,cy:y,r:2.7,fill:'#633b19'})+label(451,39,word));return s}
function air(p){return p<=.52?26:Math.round(mix(26,200,clamp((p-.52)/.22)))}
const figs=$$('.chapter').map((el,i)=>({el,i,svg:$('.diagram',el),p:-1,t:0,manual:3}));
function draw(g,p){const {i,el,svg}=g,c=chapters[i],step=i===1?Math.floor(p*3+.00001):Math.min(3,Math.floor(p*3.9999)),stage=c[7+step];g.p=p;svg.innerHTML=[block,folded,roll,oven][i](p);
$('.caption',el).textContent=i===3?(selection?names(p)[selection.kind].join(' · '):'指向或轻点剖面，查看这一层的名称与作用。'):['折线以内是黄油，四角合拢后封紧接缝。','沿两条折线依次翻折，每次把原有黄油层叠成三份。','虚线对齐平面与立面，观察卷尖如何收进底部。'][i];
$('.readout',el).innerHTML='<span>'+stage+'</span>'+(i===3?'<span>'+ (p<=.52?'醒发 '+Math.round(p/.52*120):'烘烤 '+Math.round((p-.52)/.48*18))+' min</span><span>'+air(p)+' °C</span><span>宽度 +'+Math.round(40*p)+'%</span>':i===1?'<span>'+3**step+' 层黄油</span>':i===0?'<span>840 g + 280 g</span>':'<span>PLAN / ELEVATION</span>');
if(i===3)$$('.controls button',el).forEach(b=>{b.textContent=names(p)[b.dataset.kind][0];b.setAttribute('aria-pressed',selection?.kind===b.dataset.kind&&selection.id==null?'true':'false')});
$('.step span',el).textContent=stage;$('.prev',el).disabled=g.manual===0;$('.next',el).disabled=g.manual===3}
let frame=0;
function measure(){for(const g of figs){let r=g.el.getBoundingClientRect(),vh=innerHeight;
if(innerWidth<=760){const v=g.svg.getBoundingClientRect();g.t=clamp((vh*.95-v.top)/(vh*.7+v.height*.3))}
else g.t=clamp((vh*.16-r.top)/(r.height-vh*.58))}
wake()}
function wake(){if(!frame)frame=requestAnimationFrame(tick)}
function tick(){frame=0;let moving=false;for(const g of figs){let target=motion.matches?g.manual/3:g.t;if(g.p===target)continue;let p=g.p<0||motion.matches||Math.abs(g.p-target)<.001?target:mix(g.p,target,.115);draw(g,p);if(p!==target)moving=true}if(moving)wake()}
function mode(){for(const g of figs){$('.step',g.el).hidden=!motion.matches;g.manual=3}measure()}
for(const g of figs){for(const [button,delta] of [['.prev',-1],['.next',1]])$(button,g.el).onclick=()=>{g.manual=clamp(g.manual+delta,0,3);wake()}}
const og=figs[3];let pinned=null;
function choose(sel){if(JSON.stringify(selection)===JSON.stringify(sel))return;selection=sel;draw(og,Math.max(0,og.p))}
function hit(e){let node=e.target.closest('[data-kind]');if(!node)return null;const pos=new DOMPoint(e.clientX,e.clientY).matrixTransform(og.svg.getScreenCTM().inverse());return {kind:node.dataset.kind,id:Number(node.dataset.id),pos:[Math.round(pos.x),Math.round(pos.y)]}}
og.svg.onpointermove=e=>{if(e.pointerType==='mouse'){const sel=hit(e);if(sel?.kind!==selection?.kind||sel?.id!==selection?.id)choose(sel||pinned)}};
og.svg.onpointerleave=()=>choose(pinned);og.svg.onclick=e=>{pinned=hit(e);choose(pinned)};
$$('.controls button').forEach(b=>b.onclick=()=>{pinned=pinned?.kind===b.dataset.kind&&pinned.id==null?null:{kind:b.dataset.kind,id:null,pos:{shell:[108,192],film:[305,172],cell:[281,189]}[b.dataset.kind]};choose(pinned)});
addEventListener('scroll',measure,{passive:true});addEventListener('resize',measure);motion.addEventListener('change',mode);mode();
const pastry=$('#pastry'),art=$('svg',pastry);let tears=0;const debris=[];
function crumbs(x,y,d){for(let i=0;i<27;i++){let el=document.createElementNS(ns,'path'),size=2+Math.random()*4;el.setAttribute('d','M0 0l'+size+' -2 1 4 -4 1Z');el.setAttribute('fill',['#9e5921','#d49b48','#dcb779'][i%3]);art.append(el);let a={el,x,y,vx:d*(.8+Math.random()*3),vy:-1-Math.random()*4,rot:Math.random()*80,floor:310+Math.random()*40,spin:Math.random()*5};debris.push(a);function run(){if(!el.isConnected)return;a.vy+=.19;a.x+=a.vx;a.y+=a.vy;a.rot+=a.spin;if(a.y>=a.floor){a.y=a.floor;a.vy*=-.32;a.vx*=.72;a.spin*=.7}el.setAttribute('transform','translate('+a.x+' '+a.y+') rotate('+a.rot+')');if(a.y<a.floor||Math.abs(a.vy)>.24||Math.abs(a.vx)>.06)requestAnimationFrame(run)}run()}}
pastry.onclick=()=>{tears=(tears+1)%3;if(tears){let left=tears===1,el=$(left?'.s0':'.s6',art),d=left?-1:1;el.style.transformBox='fill-box';el.style.transformOrigin='center';if(!motion.matches){el.animate([{transform:'translate(0,0)'},{transform:'translate('+d*23+'px,13px) rotate('+d*12+'deg)'},{transform:'translate('+d*13+'px,8px)'},{transform:'translate('+d*54+'px,30px)',opacity:0}],{duration:520});crumbs(left?84:545,left?296:210,d)}el.style.opacity=0}else{$$('.segment',art).forEach(e=>e.style.opacity=1);debris.splice(0).forEach(a=>a.el.remove())}const msg=['轻点可颂，掰下一角','再掰一角，听听酥皮','再点一次，新的一炉出炉'];$('#tear-note').textContent=msg[tears];pastry.setAttribute('aria-label',msg[tears])};


