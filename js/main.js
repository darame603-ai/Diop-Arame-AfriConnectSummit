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

        if (window.scrollY > 80) {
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

// ---- COMPTEURS ANIMÉS AU SCROLL ----
const compteurs = document.querySelectorAll('.nombre-statistique');

function animerCompteur(element) {
    const cible = parseInt(element.getAttribute('data-target'), 10);
    const prefixe = element.getAttribute('data-prefix') || '';
    const duree = 1500;
    const increment = cible / (duree / 16);
    let valeurActuelle = 0;

    function compter() {
        valeurActuelle += increment;
        if (valeurActuelle < cible) {
            element.textContent = prefixe + Math.floor(valeurActuelle);
            requestAnimationFrame(compter);
        } else {
            element.textContent = prefixe + cible;
        }
    }

    compter();
}

const observateurCompteurs = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
            animerCompteur(entree.target);
            observateurCompteurs.unobserve(entree.target);
        }
    });
}, { threshold: 0.5 });

compteurs.forEach(function (compteur) {
    observateurCompteurs.observe(compteur);
});

// ---- FADE-IN / ZOOM-IN DES SECTIONS AU SCROLL ----
// On exclut #intervenants de l'animation "section entière" (trop grande, animée carte par carte à la place)
const sectionsAnimees = document.querySelectorAll('main section:not(.hero):not(#intervenants)');

const observateurFadeIn = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
            entree.target.classList.add('visible-fade');
            observateurFadeIn.unobserve(entree.target);
        }
    });
}, { threshold: 0.15 });

sectionsAnimees.forEach(function (section) {
    if (!section.classList.contains('anim-zoom')) {
        section.classList.add('avant-fade');
    }
    observateurFadeIn.observe(section);
});

// ---- FADE-IN CARTE PAR CARTE (page Intervenants) ----
const cartesIntervenantsAnim = document.querySelectorAll('.card-intervenants');

const observateurCartes = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
            entree.target.classList.add('visible-fade');
            entree.target.addEventListener('transitionend', function () {
                entree.target.classList.remove('avant-fade');
            }, { once: true });
            observateurCartes.unobserve(entree.target);
        }
    });
}, { threshold: 0.2 });

cartesIntervenantsAnim.forEach(function (carte) {
    carte.classList.add('avant-fade');
    observateurCartes.observe(carte);
});

// ---- ONGLETS DU PROGRAMME ----
const boutonsOnglet = document.querySelectorAll('.bouton-onglet');
const panneauxOnglet = document.querySelectorAll('.panneau-onglet');

if (boutonsOnglet.length > 0) {
    // Au chargement : seul le Jour 1 est visible
    panneauxOnglet.forEach(function (panneau, index) {
        panneau.style.display = index === 0 ? 'block' : 'none';
    });
    boutonsOnglet[0].classList.add('onglet-actif');

    boutonsOnglet.forEach(function (bouton, index) {
        bouton.addEventListener('click', function () {
            panneauxOnglet.forEach(function (panneau) {
                panneau.style.display = 'none';
            });
            boutonsOnglet.forEach(function (b) {
                b.classList.remove('onglet-actif');
            });

            panneauxOnglet[index].style.display = 'block';
            bouton.classList.add('onglet-actif');
        });
    });
}