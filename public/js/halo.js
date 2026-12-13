const halo = document.querySelector('.halo-bg');
        document.addEventListener('mousemove', (e) => {
            // On met à jour les coordonnées X et Y du halo en suivant la souris
            halo.style.setProperty('--mouse-x', `${e.clientX}px`);
            halo.style.setProperty('--mouse-y', `${e.clientY}px`);
        });