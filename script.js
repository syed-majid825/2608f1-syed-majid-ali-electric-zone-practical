// 3D tilt
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
document.querySelectorAll('.tilt').forEach(c=>{
c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform=`perspective(700px) rotateY(${x*18}deg) rotateX(${-y*18}deg)`};
c.onmouseleave=()=>c.style.transform='';});}
// Product search
const s=document.getElementById('search');
if(s)s.oninput=()=>{const q=s.value.toLowerCase();let total=0;
document.querySelectorAll('.cat').forEach(cat=>{let n=0;
cat.querySelectorAll('.card').forEach(c=>{const m=c.querySelector('h3').textContent.toLowerCase().includes(q);c.hidden=!m;if(m)n++});
cat.hidden=!n;total+=n});
document.getElementById('none').hidden=total>0;};
// Contact form -> WhatsApp
const f=document.getElementById('form');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
location.href='https://wa.me/923000000000?text='+encodeURIComponent(`Name: ${d.get('n')}\nPhone: ${d.get('p')}\n${d.get('m')}`);};
