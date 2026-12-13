document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('zoom-modal');
    const modalImg = document.getElementById('img-zoom');
    const skillInfo = document.getElementById('modal-skill-info');
    const closeBtn = document.querySelector('.close-modal');

    if (!modal) return; // Sécurité si la modal n'est pas dans la page

    // On sélectionne toutes les images avec la classe zoomable
    document.querySelectorAll('.zoomable').forEach(img => {
        img.addEventListener('click', () => {
            modal.style.display = "block";
            modalImg.src = img.src;

            // Récupération des données data-skill et data-desc
            const title = img.getAttribute('data-skill') || "Compétence";
            const desc = img.getAttribute('data-desc') || "Aucune description fournie.";

            // Injection dans la partie gauche de la modal
            skillInfo.innerHTML = `
                <span style="color:var(--pink-neon); font-weight:bold; text-transform:uppercase; font-size:0.8rem; letter-spacing:1px;">Détails Réalisation</span>
                <h2 style="color:var(--yellow-pop); font-size:2.5rem; margin:10px 0 20px 0; text-transform:uppercase;">${title}</h2>
                <p style="color:#ccc; line-height:1.6; font-size:1.1rem;">${desc}</p>
            `;
        });
    });

    // Fermeture au clic sur la croix
    if (closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none";
    }

    // Fermeture au clic en dehors de l'image (sur le fond sombre)
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };
});