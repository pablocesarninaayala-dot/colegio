/* CARRUSEL */

const slides = Array.from(document.querySelectorAll('.carousel__slide'));
const backgrounds = Array.from(document.querySelectorAll('.hero__backgrounds img'));
const dotsContainer = document.querySelector('.carousel__dots');
const slideCount = document.querySelector('.carousel__count');
let activeSlide = 0;
let carouselTimer;

function showSlide(index) {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeSlide;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
        backgrounds[slideIndex].classList.toggle('is-active', isActive);
        dotsContainer.children[slideIndex].classList.toggle('is-active', isActive);
        dotsContainer.children[slideIndex].setAttribute('aria-current', isActive ? 'true' : 'false');
    });
    slideCount.innerHTML = `${String(activeSlide + 1).padStart(2, '0')} <span>/</span> ${String(slides.length).padStart(2, '0')}`;
}

slides.forEach((slide, index) => {
    const dot = document.createElement('button');
    dot.className = 'carousel__dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Mostrar diapositiva ${index + 1}`);
    dot.addEventListener('click', () => {
        showSlide(index);
        restartCarousel();
    });
    dotsContainer.appendChild(dot);
});

document.querySelectorAll('.carousel__arrow').forEach((button) => {
    button.addEventListener('click', () => {
        showSlide(activeSlide + Number(button.dataset.direction));
        restartCarousel();
    });
});

function restartCarousel() {
    window.clearInterval(carouselTimer);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        carouselTimer = window.setInterval(() => showSlide(activeSlide + 1), 6000);
    }
}
/* TERMINA EL CARRUSEL */

showSlide(0);
restartCarousel();

const experiences = [
    { title: 'Explorar y descubrir', category: 'Aprendizaje', icon: '✳', text: 'Despertar la curiosidad, hacer preguntas y encontrar nuevas formas de comprender el mundo.' },
    { title: 'Crear con imaginación', category: 'Creatividad', icon: '✦', text: 'Dar espacio a las ideas, la expresión y la creatividad en cada etapa del aprendizaje.' },
    { title: 'Aprender en equipo', category: 'Comunidad', icon: '◉', text: 'Compartir ideas, escuchar a los demás y avanzar con respeto y colaboración.' },
    { title: 'Crecer con confianza', category: 'Bienestar', icon: '♡', text: 'Reconocer las fortalezas propias y desarrollar confianza para asumir nuevos retos.' },
    { title: 'Practicar el respeto', category: 'Comunidad', icon: '❋', text: 'Construir relaciones basadas en la empatía, la amabilidad y el cuidado mutuo.' },
    { title: 'Imaginar el futuro', category: 'Aprendizaje', icon: '↗', text: 'Explorar intereses y talentos para descubrir nuevas posibilidades cada día.' }
];

const experienceGrid = document.querySelector('#experience-grid');
const cardFilters = document.querySelector('.card-filters');
const categories = ['Todas', ...new Set(experiences.map((experience) => experience.category))];

function renderExperiences(filter = 'Todas') {
    const visibleExperiences = experiences.filter((experience) => filter === 'Todas' || experience.category === filter);
    experienceGrid.innerHTML = visibleExperiences.map((experience, index) => `
        <article class="experience-card" style="animation-delay: ${index * 55}ms">
            <div class="experience-card__top">
                <span class="experience-card__icon" aria-hidden="true">${experience.icon}</span>
                <span class="experience-card__category">${experience.category}</span>
            </div>
            <h3>${experience.title}</h3>
            <p>${experience.text}</p>
            <span class="experience-card__link">Una experiencia para crecer <span aria-hidden="true">→</span></span>
        </article>
    `).join('');
}

categories.forEach((category, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `filter-button${index === 0 ? ' is-active' : ''}`;
    button.textContent = category;
    button.setAttribute('aria-pressed', String(index === 0));
    button.addEventListener('click', () => {
        cardFilters.querySelectorAll('.filter-button').forEach((filterButton) => {
            const isActive = filterButton === button;
            filterButton.classList.toggle('is-active', isActive);
            filterButton.setAttribute('aria-pressed', String(isActive));
        });
        renderExperiences(category);
    });
    cardFilters.appendChild(button);
});

renderExperiences();

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
    mainNav.classList.toggle('is-open', !isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú');
        mainNav.classList.remove('is-open');
    });
});

document.querySelector('#current-year').textContent = new Date().getFullYear();
