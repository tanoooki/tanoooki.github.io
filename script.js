const menuItems = document.querySelectorAll('.header-menu a');

function updateActiveLink() {
    menuItems.forEach((item) => {
        if (item.hash === window.location.hash) {
            item.classList.add('ativo');
            item.setAttribute('aria-current', 'location');
        } else {
            item.classList.remove('ativo');
            item.removeAttribute('aria-current');
        }
    });
}

window.addEventListener('hashchange', updateActiveLink);
updateActiveLink();
