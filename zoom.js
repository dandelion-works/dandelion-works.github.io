/* 크게 보기: 누른 사진을 화면 가득 보여 준다. 첫 사진은 메인처럼 벽까지 나온 사진을 그림에 맞춰 키우고, 나머지는 자르지 않은 사진을 쓴다 */
(()=>{const{h,T,W,L,k}=S,im=h('img'),cap=h('p'),num=h('span'),pr=h('button',{type:'button',textContent:'←','aria-label':T.pp,onclick:()=>step(-1)}),nx=h('button',{type:'button',textContent:'→','aria-label':T.np,onclick:()=>step(1)}),x=h('button',{type:'button',className:'x',textContent:T.close,onclick:()=>history.back()}),sq=h('div',{className:'sq'},im),box=h('dialog',{id:'zoom','aria-label':T.zoom},sq,h('div',{className:'bt'},cap,h('div',{className:'pp'},pr,num,nx)),x);document.body.append(box);
let n=0,i=0,N=0,r=null,turn=0;
const src=()=>i?'img/'+W[n-1].photos[n===11?i-1:i]:'slides/'+k(n)+'.jpg'; /* 11번만 첫 사진이 따로 있어 한 칸 밀린다 */
function fit(){if(!box.open||!im.naturalWidth)return;const B=sq.getBoundingClientRect(),[a,b,c,d]=r,w=im.naturalWidth,H=im.naturalHeight,s=Math.min(B.width/((c-a)*w),B.height/((d-b)*H));im.style.width=w*s+'px';im.style.left=B.width/2-(a+c)/2*w*s+'px';im.style.top=B.height/2-(b+d)/2*H*s+'px'}
async function draw(){const t=++turn,q=new Image;q.src=src();num.textContent=N>1?(i+1)+' / '+N:'';await q.decode().catch(()=>{});if(t!==turn)return;r=i?[0,0,1,1]:SLIDES.find(s=>s[0]===n)[3];im.src=q.src;im.alt=W[n-1].title[L];await im.decode().catch(()=>{});fit()}
const step=d=>{if(N<2)return;i=(i+d+N)%N;draw()};
S.zoom=(a,b)=>{n=a;i=b;N=FRAMES[a];const w=W[a-1];cap.textContent=[w.title[L],w.year,w.medium[L],w.size[L]].filter(Boolean).join(', ');box.classList.toggle('one',N<2);im.removeAttribute('src');history.pushState({zoom:1},'');box.showModal();x.focus({focusVisible:false});draw()};
S.shut=()=>{if(box.open)box.close()};addEventListener('popstate',()=>S.shut());box.addEventListener('cancel',e=>{e.preventDefault();history.back()});
sq.addEventListener('click',()=>history.back());addEventListener('resize',fit);
box.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&!e.altKey&&!e.ctrlKey&&!e.metaKey){e.preventDefault();step(d)}});
let sx;box.addEventListener('touchstart',e=>{sx=e.touches.length===1?e.touches[0].clientX:NaN},{passive:true});box.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40&&!(visualViewport?.scale>1.05)){e.preventDefault();step(d<0?1:-1)}})})();
