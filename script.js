
document.addEventListener('DOMContentLoaded', () => {
    const site = document.querySelector('.site-shell');
    const menuButton = document.getElementById('menu-button');
    const closeButton = document.getElementById('close-menu');

    // Open and toggle menu
    menuButton.addEventListener('click', () => {
        site.classList.toggle('menu-open');
    });

    // Close menu
    closeButton.addEventListener('click', () => {
        site.classList.remove('menu-open');
    });
});
