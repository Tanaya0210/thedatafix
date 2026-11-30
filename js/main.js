
/* ========================================
   THE DATA FIX — WEBSITE INTERACTIONS
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (!menuToggle || !navMenu) return;

    function closeMenu() {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    // Toggle mobile navigation
    menuToggle.addEventListener('click', () => {

        const isOpen = navMenu.classList.toggle('active');

        menuToggle.classList.toggle('active', isOpen);

        menuToggle.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

    });

    // Close menu when a navigation link is selected
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', event => {

        if (!navMenu.contains(event.target) &&
            !menuToggle.contains(event.target)) {

            closeMenu();

        }

    });

    // Close menu using the Escape key
    document.addEventListener('keydown', event => {

        if (event.key === 'Escape' &&
            navMenu.classList.contains('active')) {

            closeMenu();
            menuToggle.focus();

        }

    });

    // Reset menu when returning to desktop
    window.addEventListener('resize', () => {

        if (window.innerWidth > 1100) {
            closeMenu();
        }

    });

});
