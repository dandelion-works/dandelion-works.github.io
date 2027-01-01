/* 첫 화면: 작품이 한 점씩 사라지고 나타난다. 스크롤은 없다 */
document.body.prepend(S.nav());
const HOLD=6000, N=SLIDES.map(([n,w,h,r])=>{const k=S.W[n-1],im=S.h('img',{alt:k.title[S.L]}),a=S.h('div',{className:'slide'},im,S.h('p',{},S.h('b',{textContent:k.title[S.L]}),S.h('br'),S.h('span',{className:'s'},k.medium[S.L],k.size[S.L]?[S.h('br'),k.size[S.L]]:null)));home.append(a);return{n,w,h,r,im,a}});
function place(){const V=innerWidth,u=parseFloat(getComputedStyle(document.documentElement).fontSize)/16,H=home.clientHeight||innerHeight,low=H<560; /* low: 가로로 눕힌 폰. 글이 그림 옆에 있으니 그림을 높이 가득 키운다 */for(const o of N){const pw=(o.r[2]-o.r[0])*o.w,ph=(o.r[3]-o.r[1])*o.h,whole=o.r[2]-o.r[0]===1,s=Math.min((low?V-226:V*(V>800?.72:.86))/pw,(low?H-104:H-270*u)/ph,whole?1.3:9);o.im.style.width=o.w*s+'px';o.im.style.left=Math.max(V/2-pw*s/2,low?202:-1e9)-o.r[0]*o.w*s+'px';o.im.style.top=H/2+(low?8:-24*u)-(o.r[1]+o.r[3])/2*o.h*s+'px'}}
const load=o=>{if(!o.im.src)o.im.src='slides/'+S.k(o.n)+'.jpg';return o.im.decode().catch(()=>{})};
/* 아래 선: 지금 칸이 차오르는 것이 곧 시계다. 다 차면 다음 작품으로 넘어간다 */
const fills=N.map(()=>S.h('i')),bar=S.h('div',{id:'bar'},fills.map((f,i)=>S.h('button',{type:'button','aria-label':S.T.view+': '+S.W[N[i].n-1].title[S.L],onclick:()=>show(i)},f)));home.append(bar);
let at=-1,want=0,clock,turn=0;const live=()=>!document.hidden&&document.body.dataset.view==='home',sync=()=>{if(clock&&clock.playState!=='finished')live()?clock.play():clock.pause()};
async function show(i){const t=++turn;want=i;await load(N[i]);if(t!==turn)return;at=i;clock?.cancel();N.forEach((o,j)=>o.a.classList.toggle('on',i===j));fills.forEach((f,j)=>f.style.transform=`scaleX(${j<i?1:0})`);
 clock=fills[i].animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:HOLD,fill:'forwards'});clock.onfinish=()=>show((i+1)%N.length);sync();load(N[(i+1)%N.length])}
const step=d=>show((want+d+N.length)%N.length);
document.addEventListener('visibilitychange',sync);addEventListener('resize',place);
S.onroute.push(v=>{place();sync();});S.start();place();show(0);
/* 화면 아무 데나 누르면 다음 작품 */
home.addEventListener('click',e=>{if(!e.target.closest('#bar'))step(1)});
/* 폰: 왼쪽으로 밀면 다음, 오른쪽으로 밀면 이전 */
let sx,sy;home.addEventListener('touchstart',e=>{sx=e.touches.length===1?e.touches[0].clientX:NaN;sy=e.touches[0].clientY},{passive:true});home.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-sx;if(Math.abs(dx)>40&&Math.abs(dx)>1.5*Math.abs(t.clientY-sy)){e.preventDefault();step(dx<0?1:-1)}});
/* 키보드 화살표: 오른쪽은 다음, 왼쪽은 이전 */
addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||document.body.dataset.view!=='home')return;e.preventDefault();step(d)});
