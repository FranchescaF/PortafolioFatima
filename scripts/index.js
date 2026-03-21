document.addEventListener('DOMContentLoaded', () => {
  // -----------------------------------------------------
  // 1. Menú Móvil (Hamburguesa)
  // -----------------------------------------------------
  const menuBtn = document.getElementById('menu-btn');
  const navMenu = document.getElementById('nav-menu');

  if (menuBtn && navMenu) {
    // Abrir/Cerrar menú al hacer clic en el botón
    menuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('is-active');
    });

    // Cerrar el menú automáticamente al hacer clic en cualquier enlace
    document.querySelectorAll('.header__link').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-active');
      });
    });
  }

  // -----------------------------------------------------
  // 2. Mostrar/Ocultar texto en "About Me"
  // -----------------------------------------------------
  const moreAboutMeLink = document.getElementById('moreAboutMeLink');
  const moreText = document.querySelector('.about__more-text');

  if (moreAboutMeLink && moreText) {
    moreAboutMeLink.addEventListener('click', function (event) {
      event.preventDefault(); // Prevenir que la página salte hacia arriba

      // Usamos toggle para alternar la clase 'hidden' de forma más limpia
      moreText.classList.toggle('hidden');

      // Actualizamos el texto del botón según el estado
      if (moreText.classList.contains('hidden')) {
        this.textContent = 'More about me';
      } else {
        this.textContent = 'Less about me';
      }
    });
  }
});
