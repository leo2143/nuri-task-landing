
const menuPrincipal = document.querySelector('#menuPrincipal');

if (menuPrincipal) {
  menuPrincipal.addEventListener('click', (evento) => {
    const enlace = evento.target.closest('.menu-lateral__enlace');
    if (!enlace) return;

    const href = enlace.getAttribute('href');
    const destino = href.startsWith('#') ? document.querySelector(href) : null;

    if (destino) {
      menuPrincipal.addEventListener(
        'hidden.bs.offcanvas',
        () => destino.scrollIntoView(),
        { once: true }
      );
    }

    bootstrap.Offcanvas.getOrCreateInstance(menuPrincipal).hide();
  });
}

const cabecera = document.querySelector('.cabecera');

if (cabecera) {
  const actualizarCabecera = () => {
    cabecera.classList.toggle('cabecera--desplazada', window.scrollY > 0);
  };

  actualizarCabecera();
  window.addEventListener('scroll', actualizarCabecera, { passive: true });
}
