/* ==========================================================================
   SIGA · Sitio informativo
   Menú móvil, encabezado al hacer scroll, sección activa, aparición de
   bloques y visor de capturas. Sin dependencias.
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  const encabezado = document.getElementById('encabezado');
  const menu = document.getElementById('menu');
  const menuBoton = document.getElementById('menu-boton');
  const enlaces = Array.from(menu.querySelectorAll('a'));

  /* ---------- Año del pie ---------- */
  const anio = document.getElementById('anio');
  if (anio) anio.textContent = String(new Date().getFullYear());

  /* ---------- Menú móvil ---------- */
  function cerrarMenu() {
    menu.classList.remove('abierto');
    menuBoton.setAttribute('aria-expanded', 'false');
    actualizarEncabezado();
  }

  menuBoton.addEventListener('click', function () {
    const abierto = menu.classList.toggle('abierto');
    menuBoton.setAttribute('aria-expanded', String(abierto));
    actualizarEncabezado();
  });

  enlaces.forEach(function (a) { a.addEventListener('click', cerrarMenu); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) {
      cerrarMenu();
      menuBoton.focus();
    }
  });

  /* ---------- Encabezado sólido fuera de la portada ---------- */
  function actualizarEncabezado() {
    const solido = window.scrollY > 40 || menu.classList.contains('abierto');
    encabezado.classList.toggle('encabezado--solido', solido);
  }
  window.addEventListener('scroll', actualizarEncabezado, { passive: true });
  actualizarEncabezado();

  /* ---------- Sección activa en el menú ---------- */
  const secciones = enlaces
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const observadorSecciones = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        const id = '#' + entrada.target.id;
        enlaces.forEach(function (a) {
          const activo = a.getAttribute('href') === id;
          a.classList.toggle('activo', activo);
          if (activo) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secciones.forEach(function (s) { observadorSecciones.observe(s); });
  }

  /* ---------- Aparición de bloques al hacer scroll ---------- */
  const bloques = document.querySelectorAll('.revelar');
  if ('IntersectionObserver' in window) {
    const observadorBloques = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add('visible');
        obs.unobserve(entrada.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    bloques.forEach(function (b) { observadorBloques.observe(b); });
  } else {
    bloques.forEach(function (b) { b.classList.add('visible'); });
  }

  /* ---------- Visor de capturas ---------- */
  const visor = document.getElementById('visor');
  const visorImg = document.getElementById('visor-img');
  const visorTexto = document.getElementById('visor-texto');
  const visorCerrar = document.getElementById('visor-cerrar');
  const puedeAbrirDialogo = visor && typeof visor.showModal === 'function';

  document.querySelectorAll('.galeria__boton').forEach(function (boton) {
    boton.addEventListener('click', function () {
      const img = boton.querySelector('img');
      const leyenda = boton.closest('figure').querySelector('figcaption');

      // Sin soporte de <dialog>: se abre la imagen en otra pestaña.
      if (!puedeAbrirDialogo) {
        window.open(boton.dataset.src, '_blank', 'noopener');
        return;
      }
      const grande = document.createElement('img');
      grande.src = boton.dataset.src;
      grande.alt = img ? img.alt : '';
      visorImg.replaceChildren(grande);
      visorTexto.textContent = leyenda ? leyenda.textContent : '';
      visor.showModal();
    });
  });

  if (puedeAbrirDialogo) {
    visorCerrar.addEventListener('click', function () { visor.close(); });
    // Clic fuera de la imagen (sobre el fondo) cierra el visor.
    visor.addEventListener('click', function (e) {
      if (e.target === visor) visor.close();
    });
    visor.addEventListener('close', function () { visorImg.replaceChildren(); });
  }
})();
