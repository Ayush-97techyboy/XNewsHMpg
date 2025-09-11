document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.getElementById('menu-button');
  const menuClose = document.getElementById('menu-close');
  const navMenu = document.getElementById('nav-menu');

  menuButton.addEventListener('click', () => {
    navMenu.classList.add('open');
  });

  menuClose.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });

  // Close sidebar when clicking outside of it
  document.addEventListener('click', (event) => {
    if (navMenu.classList.contains('open')) {
      const isClickInside = navMenu.contains(event.target) || menuButton.contains(event.target);
      if (!isClickInside) {
        navMenu.classList.remove('open');
      }
    }
  });
});
