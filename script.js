// Interacciones simples: tema oscuro y modal de galería
(function(){
  const toggle = document.getElementById('themeToggle');
  const body = document.documentElement;
  toggle.addEventListener('click', ()=>{
    body.classList.toggle('dark');
    toggle.textContent = body.classList.contains('dark') ? '☀️' : '🌙';
  });

  // Galería -> modal
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalClose = document.getElementById('modalClose');
  document.querySelectorAll('.gallery-item').forEach(img=>{
    img.addEventListener('click', ()=>{
      modalImg.src = img.src;
      modalImg.alt = img.alt || 'Foto de perro';
      modal.setAttribute('aria-hidden','false');
    });
  });
  modalClose.addEventListener('click', ()=>{ modal.setAttribute('aria-hidden','true'); modalImg.src=''; });
  modal.addEventListener('click', (e)=>{ if(e.target===modal) { modal.setAttribute('aria-hidden','true'); modalImg.src=''; } });

  // Formulario (simulado)
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      alert('Gracias — el formulario se ha enviado (simulado).');
      form.reset();
    });
  }
})();
