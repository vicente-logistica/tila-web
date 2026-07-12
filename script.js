const splash=document.getElementById('splash');window.addEventListener('load',()=>setTimeout(()=>splash?.classList.add('hide'),900));const menuBtn=document.getElementById('menuBtn'),nav=document.getElementById('nav');menuBtn?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open?'true':'false')});document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));(()=>{const form=document.getElementById('contactForm');if(!form)return;const statusEl=document.getElementById('contactStatus');const submitBtn=form.querySelector('button[type="submit"]');let submitting=false;form.addEventListener('submit',async e=>{e.preventDefault();if(submitting)return;submitting=true;const originalLabel=submitBtn?submitBtn.textContent:'';if(submitBtn){submitBtn.disabled=true;submitBtn.textContent='Enviando...'}if(statusEl){statusEl.textContent='Enviando...';statusEl.style.color='var(--muted)'}const f=new FormData(e.currentTarget);const payload={nombre:f.get('nombre')||'',empresa:f.get('empresa')||'',email:f.get('email')||'',tipo:f.get('tipo')||'',mensaje:f.get('mensaje')||''};try{const resp=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await resp.json().catch(()=>({}));if(resp.ok&&data.ok){if(statusEl){statusEl.textContent='Tu consulta fue enviada. Te responderemos a la brevedad.';statusEl.style.color='var(--green)'}form.reset()}else{if(statusEl){statusEl.textContent=(data&&data.error)||'No se pudo enviar tu consulta. Intentá nuevamente.';statusEl.style.color='var(--red)'}}}catch(err){if(statusEl){statusEl.textContent='No se pudo enviar tu consulta. Revisá tu conexión e intentá nuevamente.';statusEl.style.color='var(--red)'}}finally{submitting=false;if(submitBtn){submitBtn.disabled=false;submitBtn.textContent=originalLabel}}})})();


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
