document.addEventListener("DOMContentLoaded", () => {
    // --- GESTION DES ONGLETS ---
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    tabLinks.forEach(link => {
        link.addEventListener('click', () => {
            tabLinks.forEach(item => item.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            link.classList.add('active');
            const target = link.getAttribute('data-tab');
            document.getElementById(target).classList.add('active');
        });
    });

    // --- GESTION DE L'APERÇU IMAGE (MODAL) ---
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const closeBtn = document.querySelector(".modal-close");
    
    // Sélectionner toutes les images avec la classe clickable-image
    const clickableImages = document.querySelectorAll(".clickable-image");

    // Ouvre la modale au clic sur l'image
    clickableImages.forEach(img => {
        img.addEventListener("click", function() {
            modal.style.display = "block";
            modalImg.src = this.src; // Récupère la source de l'image cliquée
        });
    });

    // Ferme la modale au clic sur la croix
    if (closeBtn) {
        closeBtn.addEventListener("click", function() {
            modal.style.display = "none";
        });
    }

    // Ferme la modale si on clique dans le vide (fond noir)
    window.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});