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

// MENU HAMBURGER
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
        navLinks.classList.toggle('menu-ouvert');
    });
}

// ---- FILTRAGE DYNAMIQUE DES INTERVENANTS ----
const boutonsFiltre = document.querySelectorAll('.bouton-filtre');
const cartesIntervenants = document.querySelectorAll('.card-intervenants');

boutonsFiltre.forEach(function (bouton) {
    bouton.addEventListener('click', function () {
        boutonsFiltre.forEach(function (b) {
            b.classList.remove('filtre-actif');
        });
        bouton.classList.add('filtre-actif');

        const categorie = bouton.id.replace('filtre-', '').toLowerCase();

        cartesIntervenants.forEach(function (carte) {
            if (categorie === 'tous' || carte.getAttribute('data-categorie') === categorie) {
                carte.style.display = 'block';
            } else {
                carte.style.display = 'none';
            }
        });
    });
});

// ---- VALIDATION DU FORMULAIRE DE CONTACT ----
const formulaire = document.querySelector('form');

if (formulaire) {
    formulaire.addEventListener('submit', function (e) {
        e.preventDefault();
        let formulaireValide = true;

        const nomComplet = document.getElementById('nom-complet');
        const nomCompletErreur = document.getElementById('nom-complet-erreur');
        if (nomComplet.value.trim().length < 2) {
            nomComplet.classList.add('champ-erreur');
            nomComplet.classList.remove('champ-valide');
            nomCompletErreur.textContent = 'Merci de renseigner votre nom complet.';
            formulaireValide = false;
        } else {
            nomComplet.classList.remove('champ-erreur');
            nomComplet.classList.add('champ-valide');
            nomCompletErreur.textContent = '';
        }

        const email = document.getElementById('email');
        const emailErreur = document.getElementById('email-erreur');
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email.value.trim())) {
            email.classList.add('champ-erreur');
            email.classList.remove('champ-valide');
            emailErreur.textContent = 'Adresse email invalide.';
            formulaireValide = false;
        } else {
            email.classList.remove('champ-erreur');
            email.classList.add('champ-valide');
            emailErreur.textContent = '';
        }

        const telephone = document.getElementById('telephone');
        const telephoneErreur = document.getElementById('telephone-erreur');
        const chiffresTelephone = telephone.value.replace(/\D/g, '');
        if (chiffresTelephone.length < 8) {
            telephone.classList.add('champ-erreur');
            telephone.classList.remove('champ-valide');
            telephoneErreur.textContent = 'Numéro trop court (8 chiffres minimum).';
            formulaireValide = false;
        } else {
            telephone.classList.remove('champ-erreur');
            telephone.classList.add('champ-valide');
            telephoneErreur.textContent = '';
        }

        const typeParticipation = document.getElementById('type-participation');
const typeParticipationErreur = document.getElementById('type-participation-erreur');
if (typeParticipation.value === '') {
    typeParticipation.classList.add('champ-erreur');
    typeParticipation.classList.remove('champ-valide');
    typeParticipationErreur.textContent = 'Veuillez choisir un type de participation.';
    formulaireValide = false;
} else {
    typeParticipation.classList.remove('champ-erreur');
    typeParticipation.classList.add('champ-valide');
    typeParticipationErreur.textContent = '';
}

        const pays = document.getElementById('pays');
        const paysErreur = document.getElementById('pays-erreur');
        if (pays.value === '') {
            pays.classList.add('champ-erreur');
            paysErreur.textContent = 'Merci de choisir un pays.';
            formulaireValide = false;
        } else {
            pays.classList.remove('champ-erreur');
            pays.classList.add('champ-valide');
            paysErreur.textContent = '';
        }

        const message = document.getElementById('message');
        if (message.value.trim().length < 20) {
            message.classList.add('champ-erreur');
            message.classList.remove('champ-valide');
            formulaireValide = false;
        } else {
            message.classList.remove('champ-erreur');
            message.classList.add('champ-valide');
        }

        const messageSucces = document.getElementById('message-succes');
        if (formulaireValide) {
            messageSucces.style.display = 'block';
            formulaire.reset();
            document.querySelectorAll('.champ-valide').forEach(function (champ) {
                champ.classList.remove('champ-valide');
            });
        } else {
            messageSucces.style.display = 'none';
        }
    });
}

// ---- ANNEE DYNAMIQUE DANS LE FOOTER ----
const anneeActuelle = document.getElementById('anActu');
if (anneeActuelle) {
    anneeActuelle.textContent = new Date().getFullYear();
}

// ---- COMPTE A REBOURS EN TEMPS REEL ----
const dateCible = new Date('2026-10-25T08:30:00');

function mettreAJourCompteRebours() {
    const elementJours = document.getElementById('jours');
    if (!elementJours) return; // la page n'a pas de compte à rebours (pas index.html)

    const maintenant = new Date();
    const difference = dateCible - maintenant;

    const elementHeures = document.getElementById('heures');
    const elementMinutes = document.getElementById('minutes');
    const elementSecondes = document.getElementById('secondes');

    if (difference <= 0) {
        elementJours.textContent = '0';
        elementHeures.textContent = '0';
        elementMinutes.textContent = '0';
        elementSecondes.textContent = '0';
        return;
    }

    const jours = Math.floor(difference / (1000 * 60 * 60 * 24));
    const heures = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const secondes = Math.floor((difference % (1000 * 60)) / 1000);

    elementJours.textContent = jours;
    elementHeures.textContent = heures;
    elementMinutes.textContent = minutes;
    elementSecondes.textContent = secondes;
}

mettreAJourCompteRebours();
setInterval(mettreAJourCompteRebours, 1000);