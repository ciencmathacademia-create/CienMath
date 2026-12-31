/**
 * CienMath V13.8.24 · Encabezado y pie institucional únicos.
 * Las dos presentaciones usan la misma marca aprobada. Los accesos son
 * configuración de interfaz; las autorizaciones siguen en access-service.js.
 * No lee ni escribe registros académicos.
 */
(() => {
  'use strict';
  const page = document.body.dataset.cmPage;
  const headerSlot = document.querySelector('[data-cm-header]');
  const footerSlot = document.querySelector('[data-cm-footer]');
  if (!page || !headerSlot || !footerSlot) return;

  const mark = (home = 'index.html') => `
    <a class="cm-brand" href="${home}" aria-label="CienMat · Sitio público">
      <img src="assets/cienmath-marca.png" alt="Academia Virtual CienMat" width="1748" height="518">
    </a>`;
  const theme = (extra = '') => `<button class="${extra ? 'btn icon ' + extra : 'theme-control'}" data-theme-toggle type="button" aria-label="Cambiar tema">☾</button>`;
  const link = (href, label, extra = 'btn site-back') => `<a class="${extra}" href="${href}">${label}</a>`;
  const panelLink = (extra = 'btn site-back') => link('panel.html', 'Panel', extra);
  const publicLink = (extra = 'btn site-back') => link('index.html', 'Sitio público', extra);
  const logout = (extra = 'btn site-back', id = 'demo-logout') => `<button class="${extra}" id="${id}" type="button">Salir</button>`;

  // Las acciones tienen el mismo nombre y destino en todas las herramientas.
  const toolActions = {
    profesores: `<span class="teachers-nav-label">Administración</span>${panelLink()}${logout()}${theme('teachers-theme')}`,
    horarios: `${panelLink()}${logout()}${theme('theme')}`,
    estudiantes: `<span id="student-panel-link" hidden></span>${publicLink('btn site-back student-back')}${theme('student-theme')}`
  };

  function institutionalHeader() {
    let actions = '';
    if (page === 'index') {
      actions = `<button class="mobile-menu" id="mobile-menu" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Abrir menú"><span></span><span></span><span></span></button>
        <nav class="site-nav" id="site-nav" aria-label="Navegación principal">
          <a class="active" href="#inicio">Inicio</a><a href="#academia">La academia</a><a href="#programas">Programas</a><a href="#horarios">Horarios y tarifas</a><a href="#informacion">Información</a>
        </nav>
        <div class="header-actions">${theme()}<button class="access-button" data-open-access type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></svg> Acceso</button></div>`;
    } else if (page === 'acceso') {
      actions = `<div class="access-header-right">${publicLink('access-home')}${theme()}</div>`;
    } else if (page === 'panel') {
      actions = `<div class="panel-header-actions"><span class="panel-admin-name" id="panel-role-label">Administración</span>${publicLink('access-button')}${theme()}${logout('access-button','panel-logout')}</div>`;
    }
    const subtitle = page === 'index' ? '<p class="header-caption">Academia especializada en la enseñanza de ciencias naturales y matemáticas · clases virtuales y a domicilio.</p>' : '';
    return `<header class="lobby-header cm-header"${page === 'index' ? ' id="inicio"' : ''}><div class="header-inner">${mark(page === 'index' ? '#inicio' : 'index.html')}${subtitle}${actions}</div></header>`;
  }
  function toolHeader() {
    const cls = page === 'profesores' ? 'teachers-top' : page === 'estudiantes' ? 'student-top' : '';
    const actionsCls = page === 'profesores' ? 'teachers-nav' : page === 'estudiantes' ? 'student-top-actions site-header-actions' : 'site-header-actions';
    const captions = {
      horarios: '<div class="muted" id="calendar-role-caption">Academia Virtual · Administración</div>',
      estudiantes: '<div class="muted">Academia Virtual · Horarios para estudiantes</div>',
      profesores: ''
    };
    return `<header class="top row site-header cm-header cm-tool-header ${cls}">
      <div class="cm-tool-identity">${mark()}${captions[page]}</div>
      <div class="${actionsCls}">${toolActions[page]}</div>
    </header>`;
  }
  function footer() {
    const links = page === 'index'
      ? `<div class="footer-links"><a href="#inicio">Inicio</a><a href="#programas">Programas</a><a href="#informacion">Información</a></div>`
      : `<div class="footer-links"><a href="index.html">Inicio</a><a href="estudiantes.html">Horarios</a></div>`;
    const whatsappIcon = `<svg class="footer-whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.76-1.653-2.058-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.199 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.86 9.86 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.248c0-5.45 4.436-9.883 9.888-9.883a9.82 9.82 0 0 1 7.043 2.917 9.83 9.83 0 0 1 2.9 7.045c-.002 5.45-4.437 9.883-9.947 9.883m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.48 0 .135 5.345.132 11.916c0 2.1.55 4.151 1.595 5.958L.032 24l6.32-1.658a11.9 11.9 0 0 0 5.698 1.45h.005c6.57 0 11.915-5.345 11.918-11.916a11.82 11.82 0 0 0-3.51-8.306z"/></svg>`;
    const contact = page === 'index'
      ? `<div class="footer-contact" aria-label="Contacto de tutorías por WhatsApp">
          <strong>Contacto por WhatsApp</strong>
          <a href="https://wa.me/50685921212?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20el%20servicio%20de%20tutor%C3%ADas%20de%20CienMat." target="_blank" rel="noopener noreferrer" aria-label="Consultar tutorías con Gloriana Fonseca por WhatsApp">${whatsappIcon}<span>Gloriana Fonseca</span><span>8592-1212 ↗</span></a>
          <a href="https://wa.me/50684050186?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20el%20servicio%20de%20tutor%C3%ADas%20de%20CienMat." target="_blank" rel="noopener noreferrer" aria-label="Consultar tutorías con Héctor Mora por WhatsApp">${whatsappIcon}<span>Héctor Mora</span><span>8405-0186 ↗</span></a>
        </div>`
      : '';
    return `<footer class="cm-footer lobby-footer" aria-label="Pie institucional"><div class="footer-inner">
      <div><strong>CienMat</strong><span>Academia Virtual · Aprender es avanzar. Hagámoslo con método.</span></div>
      ${links}${contact}<small>© 2026 CienMat</small>
    </div></footer>`;
  }
  headerSlot.outerHTML = ['index','acceso','panel'].includes(page) ? institutionalHeader() : toolHeader();
  footerSlot.outerHTML = footer();

  // La marca sigue la clase de tema REAL, no el clic (evita la inversión de logos).
  // El observador también cubre cambios hechos desde otros módulos o controles.
  const brandImages = [...document.querySelectorAll('.cm-brand img')];
  const syncBrand = () => {
    const file = document.documentElement.classList.contains('dark')
      ? 'assets/cienmath-marca-oscura.png' : 'assets/cienmath-marca.png';
    brandImages.forEach(img => {
      if (!img.src.endsWith(file)) img.src = file;
    });
  };
  syncBrand();
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(syncBrand).observe(document.documentElement, {
      attributes: true, attributeFilter: ['class']
    });
  }
  window.addEventListener('storage', event => {
    if (event.key === 'cienmath:appearance' || event.key === null) queueMicrotask(syncBrand);
  });
})();
