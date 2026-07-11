const splash=document.getElementById('splash');window.addEventListener('load',()=>setTimeout(()=>splash?.classList.add('hide'),900));const menuBtn=document.getElementById('menuBtn'),nav=document.getElementById('nav');menuBtn?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open?'true':'false')});document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));document.getElementById('contactForm')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const body=`Nombre: ${f.get('nombre')||''}%0D%0AEmpresa: ${f.get('empresa')||''}%0D%0AEmail: ${f.get('email')||''}%0D%0ATipo: ${f.get('tipo')||''}%0D%0AMensaje: ${f.get('mensaje')||''}`;location.href=`mailto:logisticatila@gmail.com?subject=Consulta%20TILA%20Web&body=${body}`});


// Cerrar modales legales con ESC sin cambiar el diseño de la página
window.addEventListener('keydown',(e)=>{
  if(e.key==='Escape' && (location.hash==='#terminos' || location.hash==='#privacidad')){
    history.pushState('', document.title, location.pathname + location.search + '#inicio');
  }
});

// Abrir siempre arriba cuando no se pidió un ancla/modal específico.
window.addEventListener('load',()=>{
  if(!location.hash || location.hash === '#inicio'){
    history.replaceState('', document.title, location.pathname + location.search + '#inicio');
    setTimeout(()=>window.scrollTo({top:0,left:0,behavior:'instant'}),30);
  }
});
