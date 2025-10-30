
// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
if (toggle){
  toggle.addEventListener('click', ()=> menu.classList.toggle('open'))
}
// Highlight active nav
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.menu a').forEach(a=>{
  const href = a.getAttribute('href');
  if(href.endsWith(path)) a.classList.add('active');
});

// Contact form (frontend only)
const form = document.querySelector('form#contact-form');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('nombre') || 'amigue';
    alert(`¡Gracias, ${name}! Recibimos tu mensaje. Te responderemos pronto.`);
    form.reset();
  });
}


// Entry animation on hero
document.addEventListener('DOMContentLoaded', ()=>{
  const seq = document.querySelector('.animate-seq');
  if(seq){ requestAnimationFrame(()=> seq.classList.add('in')); }
});

// Scroll reveal
const io = ('IntersectionObserver' in window)
  ? new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('active');
          io.unobserve(e.target);
        }
      });
    }, {threshold: .12})
  : null;

document.querySelectorAll('.reveal').forEach(el=>{
  if(io){ io.observe(el); } else { el.classList.add('active'); }
});
