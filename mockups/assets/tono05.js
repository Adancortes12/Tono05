/* Tono 05 — comportamiento compartido del prototipo */
(function(){
  const page = document.body.dataset.page || "";

  /* ---------- Header público ---------- */
  const headerMount = document.getElementById("site-header");
  if(headerMount){
    headerMount.outerHTML = `
    <div class="infobar">Mar–Sáb · 10:00–19:00 · Villa de Álvarez, Colima &nbsp;·&nbsp; <strong>Julio: gel semipermanente −15% entre semana</strong></div>
    <header class="site-header" id="hdr">
      <div class="bar">
        <a class="logo" href="index.html">Tono <em>05</em> <span class="logo-sub">Nail Studio</span></a>
        <nav class="main-nav" aria-label="Navegación principal">
          <a href="index.html" data-nav="inicio">Inicio</a>
          <a href="servicios.html" data-nav="servicios">Servicios</a>
          <a href="galeria.html" data-nav="galeria">Nail Art</a>
          <a href="equipo.html" data-nav="equipo">Equipo</a>
          <a href="nosotros.html" data-nav="nosotros">El Salón</a>
          <a href="faq.html" data-nav="faq">FAQ</a>
        </nav>
        <div class="header-actions">
          <a class="account" href="login.html">Mi cuenta</a>
          <a class="btn btn-primary btn-sm" href="reservar.html" style="min-height:40px;padding:9px 22px">Agendar cita</a>
          <button class="burger" aria-label="Abrir menú" onclick="document.getElementById('mm').classList.add('is-open')">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
    <div class="mobile-menu" id="mm" role="dialog" aria-label="Menú">
      <div class="mm-head">
        <a class="logo" href="index.html">Tono <em>05</em></a>
        <button class="modal-close" aria-label="Cerrar menú" onclick="document.getElementById('mm').classList.remove('is-open')">✕</button>
      </div>
      <nav>
        <a href="index.html">Inicio</a>
        <a href="servicios.html">Servicios</a>
        <a href="galeria.html">Nail Art</a>
        <a href="equipo.html">Nuestro equipo</a>
        <a href="nosotros.html">Sobre el salón</a>
        <a href="faq.html">Preguntas frecuentes</a>
        <a href="contacto.html">Contacto</a>
      </nav>
      <div class="mm-foot">
        <a class="btn btn-primary btn-lg" href="reservar.html">Agendar cita</a>
        <a class="btn btn-secondary" href="login.html">Mi cuenta</a>
      </div>
    </div>`;
    const nav = document.querySelector(`[data-nav="${page}"]`);
    if(nav) nav.classList.add("is-current");
    addEventListener("scroll",()=>{
      document.getElementById("hdr").classList.toggle("is-scrolled", scrollY>10);
    },{passive:true});
  }

  /* ---------- Footer público ---------- */
  const footerMount = document.getElementById("site-footer");
  if(footerMount){
    footerMount.outerHTML = `
    <footer class="site-footer">
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <div class="footer-logo">Tono <em>05</em></div>
            <p style="max-width:300px">Salón boutique de uñas y nail art. Nails · Coffee · Showroom. Un espacio para pausar y seguir siendo tú.</p>
            <p class="mt16" style="font-size:var(--caption)">Av. Pablo Silva 210, Villa de Álvarez, Colima<br>Mar–Sáb · 10:00–19:00<br><a href="tel:+523121234567" style="display:inline;padding:0">312 123 4567</a></p>
          </div>
          <div>
            <h5>Explora</h5>
            <a href="servicios.html">Servicios</a>
            <a href="galeria.html">Nail Art</a>
            <a href="equipo.html">Nuestro equipo</a>
            <a href="nosotros.html">Sobre el salón</a>
          </div>
          <div>
            <h5>Tu cita</h5>
            <a href="reservar.html">Agendar cita</a>
            <a href="cuenta.html">Mi cuenta</a>
            <a href="faq.html">Preguntas frecuentes</a>
            <a href="contacto.html">Contacto</a>
          </div>
          <div>
            <h5>Políticas</h5>
            <a href="politicas.html">Políticas de reservación</a>
            <a href="politicas.html#cancelacion">Política de cancelación</a>
            <a href="politicas.html#privacidad">Aviso de privacidad</a>
            <a href="politicas.html#terminos">Términos y condiciones</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Tono 05 · Diseño de uñas. Todos los derechos reservados.</span>
          <span style="display:flex;gap:20px"><a href="#" style="display:inline;padding:0">Instagram</a><a href="#" style="display:inline;padding:0">Facebook</a><a href="#" style="display:inline;padding:0">WhatsApp</a></span>
        </div>
      </div>
    </footer>`;
  }

  /* ---------- Sidebar admin ---------- */
  const sbMount = document.getElementById("admin-sidebar");
  if(sbMount){
    const cur = document.body.dataset.admin || "";
    const links = [
      ["dash","index.html","◧","Resumen"],
      ["cal","calendario.html","▦","Calendario"],
      ["citas","citas.html","✓","Citas"],
      ["serv","servicios.html","✦","Servicios"],
      ["mani","manicuristas.html","✿","Manicuristas"],
      ["cli","clientas.html","♡","Clientas"],
      ["pagos","pagos.html","◈","Pagos y comisiones"],
      ["rep","reportes.html","∿","Reportes"],
    ];
    sbMount.outerHTML = `
    <aside class="sidebar" id="sb">
      <a class="s-logo" href="index.html">Tono <em>05</em> <span style="font-family:var(--sans);font-size:10px;letter-spacing:.2em;opacity:.6">ADMIN</span></a>
      <div class="s-label">Operación</div>
      ${links.slice(0,3).map(l=>`<a class="s-link ${cur===l[0]?"is-current":""}" href="${l[1]}"><span class="ico">${l[2]}</span> ${l[3]}</a>`).join("")}
      <div class="s-label">Gestión</div>
      ${links.slice(3,6).map(l=>`<a class="s-link ${cur===l[0]?"is-current":""}" href="${l[1]}"><span class="ico">${l[2]}</span> ${l[3]}</a>`).join("")}
      <div class="s-label">Finanzas</div>
      ${links.slice(6).map(l=>`<a class="s-link ${cur===l[0]?"is-current":""}" href="${l[1]}"><span class="ico">${l[2]}</span> ${l[3]}</a>`).join("")}
      <div class="s-foot">
        <a class="s-link" href="../index.html"><span class="ico">↗</span> Ver sitio público</a>
        <a class="s-link" href="../login.html"><span class="ico">⎋</span> Cerrar sesión</a>
      </div>
    </aside>`;
  }

  /* ---------- Modales genéricos ---------- */
  window.openModal = id=>{
    const m=document.getElementById(id);
    if(!m) return;
    m.classList.add("is-open");
    const f=m.querySelector("button,a,input,select,textarea");
    if(f) setTimeout(()=>f.focus(),60);
    document.body.style.overflow="hidden";
  };
  window.closeModal = id=>{
    document.getElementById(id)?.classList.remove("is-open");
    document.body.style.overflow="";
  };
  document.addEventListener("click",e=>{
    if(e.target.classList?.contains("overlay")){
      e.target.classList.remove("is-open");
      document.body.style.overflow="";
    }
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){
      document.querySelectorAll(".overlay.is-open").forEach(o=>o.classList.remove("is-open"));
      document.querySelectorAll(".drawer.is-open").forEach(d=>d.classList.remove("is-open"));
      document.body.style.overflow="";
    }
  });
  window.openDrawer = id=>document.getElementById(id)?.classList.add("is-open");
  window.closeDrawer = id=>document.getElementById(id)?.classList.remove("is-open");

  /* ---------- Toast ---------- */
  window.toast = (msg,type="success")=>{
    let t=document.getElementById("toast");
    if(!t){
      t=document.createElement("div");
      t.id="toast";t.className="toast";t.setAttribute("role","status");
      t.innerHTML='<span class="dot"></span><span class="msg"></span>';
      document.body.appendChild(t);
    }
    t.className="toast "+type;
    t.querySelector(".msg").textContent=msg;
    requestAnimationFrame(()=>t.classList.add("is-visible"));
    clearTimeout(t._h);
    t._h=setTimeout(()=>t.classList.remove("is-visible"),3200);
  };

  /* ---------- Tabs ---------- */
  document.querySelectorAll("[data-tabs]").forEach(group=>{
    const tabs=group.querySelectorAll(".tab");
    tabs.forEach(tab=>tab.addEventListener("click",()=>{
      tabs.forEach(t=>t.classList.remove("is-active"));
      tab.classList.add("is-active");
      const scope=document.querySelector(group.dataset.tabs);
      scope.querySelectorAll(":scope > .tab-panel").forEach(p=>p.classList.remove("is-active"));
      scope.querySelector(tab.dataset.target)?.classList.add("is-active");
    }));
  });

  /* ---------- Botón demo loading ---------- */
  window.demoLoading = (btn,ms,cb)=>{
    btn.classList.add("is-loading");
    setTimeout(()=>{btn.classList.remove("is-loading");cb&&cb();},ms||1200);
  };
})();
