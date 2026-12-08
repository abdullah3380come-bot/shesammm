{
const b=document.querySelector('.menu'),n=document.querySelector('nav.main');
if(b&&n)b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
const rtl=document.documentElement.dir==='rtl';
document.querySelectorAll('[data-gal]').forEach(w=>{const g=w.querySelector('.gal');const st=()=>g.clientWidth*0.8*(rtl?-1:1);
w.querySelector('.prev').addEventListener('click',()=>g.scrollBy({left:-st(),behavior:'smooth'}));
w.querySelector('.next').addEventListener('click',()=>g.scrollBy({left:st(),behavior:'smooth'}));});
const f=document.querySelector('form.req');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);const L=f.dataset;
const t=`${L.hi} ${d.get('service')}\n${L.n}: ${d.get('name')}\n${L.a}: ${d.get('area')}\n${L.d}: ${d.get('msg')||'-'}`;
location.href='https://wa.me/966530608501?text='+encodeURIComponent(t);});
const y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
}
