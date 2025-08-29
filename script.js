// Fonction pour faire défiler la page vers une section spécifique
function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Fonction pour ajouter un produit au panier (version simple)
function ajouterAuPanier(produitNom, prix) {
    alert(`"${produitNom}" (Prix: ${prix} FCFA) a été ajouté à votre panier !`);
    console.log(`Produit ajouté : ${produitNom}, Prix : ${prix} FCFA`);
}

// Fonction pour gérer l'envoi du formulaire de contact (version simple)
function envoyerMessage(event) {
    event.preventDefault(); // Empêche le rechargement de la page
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
    const sujet = document.getElementById('sujet').value;
    const message = document.getElementById('message').value;

    alert(`Message envoyé !
Nom: ${nom}
Email: ${email}
Sujet: ${sujet}
Message: ${message}
(Envoi réel non implémenté)`);

    // Réinitialise le formulaire
    document.getElementById('contactForm').reset();
}

// Ajoute les écouteurs d'événements une fois que le DOM est chargé
document.addEventListener('DOMContentLoaded', (event) => {

    // Gestion du bouton "Découvrir nos produits"
    const btnDecouvrir = document.getElementById('btn-decouvrir');
    if (btnDecouvrir) {
        btnDecouvrir.addEventListener('click', () => {
            scrollToSection('produits');
        });
    }

    // Gestion des liens de navigation
    document.querySelectorAll('header nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    // Gestion des boutons "Ajouter au panier"
    document.querySelectorAll('.carte-produit button').forEach(button => {
        button.addEventListener('click', (e) => {
            const produitNom = e.target.dataset.produit;
            const prix = e.target.dataset.prix;
            ajouterAuPanier(produitNom, prix);
        });
    });

    // Gestion de l'envoi du formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', envoyerMessage);
    }
    
    // Gestion du lien "Nous Contacter" de la carte info
    const btnContacter = document.querySelector('.choisir-mossolessi .btn-contacter');
    if (btnContacter) {
        btnContacter.addEventListener('click', function (e) {
            e.preventDefault();
            scrollToSection('contact');
        });
    }
});