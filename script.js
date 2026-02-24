document.addEventListener('DOMContentLoaded', () => {
    // ------------------- Lógica del Carrusel -------------------

    const track = document.getElementById('carouselTrack');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.next-button');
    const prevButton = document.querySelector('.prev-button');
    const dotsContainer = document.getElementById('carouselDots');
    const dots = Array.from(dotsContainer.children);

    let currentSlideIndex = 0;
    const slideWidth = slides[0].getBoundingClientRect().width;

    // Función principal para mover el carrusel
    const moveToSlide = (track, currentSlide, targetSlide) => {
        // Mueve el track horizontalmente
        track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
        
        // Actualiza el índice
        currentSlideIndex = slides.indexOf(targetSlide);
    };

    // Función para actualizar los puntos y botones de navegación
    const updateNavigation = (targetIndex) => {
        // Puntos
        dots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === targetIndex) {
                dot.classList.add('active');
            }
        });
    };

    // 1. Organizar slides y asignar sus posiciones (left)
    const setSlidePosition = (slide, index) => {
        slide.style.left = slideWidth * index + 'px';
    };
    slides.forEach(setSlidePosition);

    // 2. Control de botones
    nextButton.addEventListener('click', e => {
        let nextIndex = (currentSlideIndex + 1) % slides.length;
        const targetSlide = slides[nextIndex];

        moveToSlide(track, slides[currentSlideIndex], targetSlide);
        updateNavigation(nextIndex);
    });

    prevButton.addEventListener('click', e => {
        let prevIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
        const targetSlide = slides[prevIndex];

        moveToSlide(track, slides[currentSlideIndex], targetSlide);
        updateNavigation(prevIndex);
    });

    // 3. Control de puntos
    dots.forEach(dot => {
        dot.addEventListener('click', e => {
            const targetIndex = parseInt(e.target.dataset.slideIndex);
            const targetSlide = slides[targetIndex];

            moveToSlide(track, slides[currentSlideIndex], targetSlide);
            updateNavigation(targetIndex);
        });
    });

    // 4. Autoplay (Opcional: para que se mueva cada 5 segundos)
    const startAutoplay = () => {
        return setInterval(() => {
            let nextIndex = (currentSlideIndex + 1) % slides.length;
            const targetSlide = slides[nextIndex];
            moveToSlide(track, slides[currentSlideIndex], targetSlide);
            updateNavigation(nextIndex);
        }, 5000); // Cambia cada 5 segundos
    };

    let autoplayInterval = startAutoplay();

    // Detener el autoplay al interactuar y reiniciarlo
    const stopAutoplay = () => {
        clearInterval(autoplayInterval);
    };

    // Pausar el carrusel al pasar el ratón (desktop) o tocar (móvil)
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', stopAutoplay);
    carouselContainer.addEventListener('mouseleave', () => {
        autoplayInterval = startAutoplay();
    });

    // Recalcular posiciones y ancho al redimensionar la ventana (para responsividad)
    window.addEventListener('resize', () => {
        const newSlideWidth = slides[0].getBoundingClientRect().width;
        slides.forEach((slide, index) => {
            slide.style.left = newSlideWidth * index + 'px';
        });
        
        // Mover a la posición actual para ajustarse al nuevo ancho
        const targetSlide = slides[currentSlideIndex];
        moveToSlide(track, null, targetSlide); 
    });


    // ------------------- Lógica del Menú Móvil (Hamburguesa) -------------------

    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    // Simple toggle para mostrar/ocultar el menú en móviles
    menuToggle.addEventListener('click', () => {
        // En este diseño, el menú en sí es el botón "☰ MENÚ", así que simplemente lo vamos a ocultar/mostrar
        // Para una implementación real de menú hamburguesa, se expandiría el navMenu.
        // Dado que solo replicamos el diseño, no hay una lista de links para expandir.
        // Si tuviera links, el código sería: navMenu.classList.toggle('active');
        
        // Para la réplica exacta, no hace nada al hacer clic, ya que no hay menú desplegable implementado.
    });
});