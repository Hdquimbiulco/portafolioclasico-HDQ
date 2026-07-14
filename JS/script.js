// ══════════════════════════════════════════
// Script principal del portafolio de Henry
// ══════════════════════════════════════════


// ── 1. DARK MODE ──────────────────────────
// Agrega o quita la clase "dark" del body y "activo" del botón.
// classList.toggle: si la clase existe la quita, si no existe la agrega.

const btnDarkMode = document.getElementById('btnDarkMode');

btnDarkMode.addEventListener('click', () => {
  btnDarkMode.classList.toggle('activo');
  document.body.classList.toggle('dark');
});


// ── 2. SCROLL SUAVE DESDE EL NAV ──────────
// Cuando el usuario hace clic en un enlace del nav (href="#seccion"),
// en vez de saltar bruscamente, el scroll se anima suavemente.
// preventDefault evita el salto brusco por defecto del navegador.

document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', function(e) {
    e.preventDefault();

    const destino = document.querySelector(this.getAttribute('href'));
    if (!destino) return;

    const offsetNav = 60; // Espacio para que el nav no tape el título
    const posicion = destino.getBoundingClientRect().top + window.scrollY - offsetNav;

    window.scrollTo({ top: posicion, behavior: 'smooth' });
  });
});


// ── 3. INDICADOR DE PUNTOS LATERAL ────────
// IntersectionObserver observa cada sección del portafolio.
// Cuando una sección entra en el viewport, activa su punto correspondiente.
// Es más eficiente que escuchar el evento "scroll" en cada frame.

/* Solo 5 secciones — coinciden exactamente con los 5 data-seccion del HTML.
   El punto "footer" usa querySelector('footer') para llegar hasta el final,
   lo que incluye visualmente la sección de contacto + footer juntos */
const secciones = {
  'hero': document.getElementById('hero'),
  'sobre-mi': document.getElementById('sobre-mi'),
  'proyectos': document.getElementById('proyectos'),
  'servicios': document.getElementById('servicios'),
  'footer': document.querySelector('footer'),
};

const puntos = document.querySelectorAll('.scroll-punto');

// Al hacer clic en un punto, el scroll navega suavemente a esa sección
puntos.forEach(punto => {
  punto.addEventListener('click', () => {
    const idSeccion = punto.getAttribute('data-seccion');
    const destino = secciones[idSeccion];
    if (!destino) return;

    /* block: 'center' centra la sección en pantalla al hacer clic,
   mostrando más contenido de la misma en vez de solo el inicio */
    destino.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

// IntersectionObserver: detecta qué sección está visible en pantalla
// threshold: 0.3 significa que la sección debe ocupar al menos el 30%
// de la pantalla para considerarse "activa"
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      // Encuentra el id de la sección que entró en pantalla
      const idActivo = Object.keys(secciones).find(
        key => secciones[key] === entrada.target
      );

      // Quita la clase "activo" de todos los puntos
      puntos.forEach(p => p.classList.remove('activo'));

      // Agrega "activo" solo al punto correspondiente a la sección visible
      const puntoActivo = document.querySelector(
        `.scroll-punto[data-seccion="${idActivo}"]`
      );
      if (puntoActivo) puntoActivo.classList.add('activo');
    }
  });
}, { threshold: 0.3 });

// Le dice al observador qué elementos debe vigilar
Object.values(secciones).forEach(seccion => {
  if (seccion) observador.observe(seccion);
});


// ── 4. MENSAJE DE CONFIRMACIÓN CON SWEETALERT2 ──
// Detecta si la URL tiene el parámetro "?enviado=true"
// que FormSubmit agrega después de enviar el formulario exitosamente.
// Si existe, muestra el popup de confirmación y limpia la URL.

const params = new URLSearchParams(window.location.search);

if (params.get('enviado') === 'true') {
  Swal.fire({
    title: '¡Mensaje enviado!',
    text: 'Gracias por contactarme. Te responderé lo antes posible.',
    icon: 'success',
    confirmButtonText: 'Cerrar',
    confirmButtonColor: '#0097a7',  /* Color secundario de tu portafolio */
    background: '#ffffff',
    color: '#212121',
  });

  /* Limpia el parámetro ?enviado=true de la URL sin recargar la página */
  window.history.replaceState({}, document.title, window.location.pathname);
}


// ── 5. ESTADO DE CARGA EN EL FORMULARIO ──
// Cuando el usuario hace clic en "Enviar", el botón cambia su texto
// a "Enviando..." y se desactiva para evitar envíos duplicados.
// disabled: desactiva el botón — el navegador lo pone gris automáticamente.
// Esto mejora la experiencia del usuario durante la espera.

const formulario = document.getElementById('formularioContacto');
const btnEnviar = document.getElementById('btnEnviar');

//Nota que envuelvo el código en una condición. Esto es una buena práctica que aún no habías visto: si por alguna razón el elemento no existe en la página
 //(por ejemplo en una página sin formulario), JavaScript no lanzaría un error. Siempre verificar que el elemento existe antes de usarlo es una práctica profesional.
if (formulario && btnEnviar) {
  formulario.addEventListener('submit', () => {

    // Cambia el texto visible del botón
    btnEnviar.textContent = 'Enviando...';

    // Desactiva el botón — equivale al color gris que describes en Windows
    btnEnviar.disabled = true;

    // Ajuste visual extra: reduce la opacidad para reforzar visualmente
    // que el botón ya no es interactivo
    btnEnviar.style.opacity = '0.7';
  });
}

