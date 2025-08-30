// Animação de entrada
const observador = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); }});
}, {threshold: 0.1});
document.querySelectorAll('.fade-in').forEach(el=>observador.observe(el));

// Botão voltar ao topo
const btnTopo=document.getElementById('btn-topo');
window.addEventListener('scroll',()=>{
  btnTopo.style.display = window.scrollY>200 ? 'block' : 'none';
});
btnTopo.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// Destacar item ativo do menu
const links=document.querySelectorAll('header nav a');
const sections=[...document.querySelectorAll('main section')];
window.addEventListener('scroll',()=>{
  let idAtual='';
  sections.forEach(sec=>{ if(window.scrollY>=sec.offsetTop-80){ idAtual=sec.id; }});
  links.forEach(a=>{ a.classList.toggle('active', a.getAttribute('href')==='#'+idAtual); });
});
