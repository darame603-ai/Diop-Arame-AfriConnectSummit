document.addEventListener('DOMContentLoaded', function () {

    // ---- DARK MODE ----
    const boutonTheme = document.querySelector('.theme-toggle');
    const themeSauvegarde = localStorage.getItem('theme');

    // Appliquer le thème déjà choisi, dès le chargement de la page
    if (themeSauvegarde === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        if (boutonTheme) {
            boutonTheme.textContent = 'Mode clair';
        }
    }

    // Au clic, on bascule le thème et on le sauvegarde
    if (boutonTheme) {
        boutonTheme.addEventListener('click', function () {
            const themeActuel = document.body.getAttribute('data-theme');

            if (themeActuel === 'dark') {
                document.body.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                boutonTheme.textContent = '🌙';
            } else {
                document.body.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                boutonTheme.textContent = '☀️';
            }
        });
    }

    // ---- NAVBAR + BOUTON RETOUR EN HAUT, AU SCROLL ----
    const navbar = document.querySelector('.navbar');
    const btnTop = document.getElementById('btnTop');

    window.addEventListener('scroll', function () {

        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scroll');
        } else {
            navbar.classList.remove('navbar-scroll');
        }

        if (btnTop) {
            if (window.scrollY > 300) {
                btnTop.classList.add('visible');
            } else {
                btnTop.classList.remove('visible');
            }
        }
    });

});

// ---- FONCTION RETOUR EN HAUT (appelée par onclick="scrollToTop()" dans le HTML) ----
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}