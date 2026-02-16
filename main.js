/**
 * CONFIGURACIÓN PRINCIPAL
 * Edita este objeto para cambiar los textos e imágenes del sitio.
 */
const config = {
    title: "Dos Meses de Nosotros",
    subtitle: "Nuestra historia de amor • Desde el primer día",
    anniversaryDate: "2025-11-17T15:00:00", // Formato: AAAA-MM-DDTHH:MM:SS
    message: "Dos meses pueden parecer poco tiempo para muchos, pero a tu lado han sido una vida entera de felicidad. Gracias por cada risa, cada abrazo y por hacer que mi mundo sea más bonito.",
    letter: "No puedo creer lo rápido que pasa el tiempo cuando estoy contigo. Hoy cumplimos dos meses de novios, pero en mi mente y en mi corazón, la cuenta va mucho más allá. Me pongo a pensar en aquellos primeros días, hace ya cuatro meses, cuando apenas empezábamos a salir y a descubrir quién era el otro.\n\nEs increíble recordar los nervios de la primera salida, y cuando te pedi ser novios, y ver en lo que nos hemos convertido hoy. Esos dos meses previos a ser novios fueron muy especiales para mi; ahí fue donde me enamoré de tu forma de reír, de cómo piensas y de la paz que me das.\n\nGracias por estos 60 días de ser oficialmente el motivo de mis sonrisas, pero sobre todo, gracias por esos 124 días de enseñarme que el amor puede ser bonito, ligero y real. Me encanta que seamos equipo, que seamos cómplices y que, a pesar de que apenas estamos empezando , ya sienta que te conozco de toda la vida.\n\nEstoy emocionado por todo lo que nos falta vivir, por las citas que vienen y por seguir construyendo esto que tenemos. Te amo no solo por lo que eres, sino por cómo me haces sentir cuando estoy a tu lado.",
    heroImage: "foto 1.jpeg",
    timeline: [
        { date: "17 Dic", event: "El día que todo comenzó", desc: "El momento en que decidimos caminar juntos." },
        { date: "1 Ene", event: "Nuestro primer Año Nuevo", desc: "Empezamos el año de la mejor manera: unidos." },
        { date: "14 Feb", event: "San Valentín", desc: "Nuestro primer día de los enamorados oficial." },
        { date: "17 Feb", event: "Hoy", desc: "Celebramos 2 meses increíbles. Te amo mucho mi amor. Dicen que el tiempo vuela, y contigo es verdad. Han pasado 4 meses desde que entraste a mi vida y 2 desde que decidimos caminar juntos de la mano. No cambiaría ni un solo segundo de lo que hemos vivido. ¡Felices 2 meses! y los que se vienen" }
    ],
    photos: [
        "foto 2.jpeg",
        "foto 3.jpeg",
        "foto 4.jpeg",
        "foto 5.jpeg",
        "foto 6.jpeg",
        "foto 7.jpeg",
        "Foto 8.jpeg"
    ]
};

/**
 * LÓGICA DEL SITIO
 */

document.addEventListener('DOMContentLoaded', () => {
    initContent();
    startCounter();
    initGallery();
    initAnimations();

    // Event Listener para el botón de Sorpresa
    document.getElementById('surprise-btn').addEventListener('click', () => {
        throwHearts();
        showLetter();
    });

    // Cerrar carta
    document.getElementById('close-letter').addEventListener('click', hideLetter);
});

// Inicializar textos e imágenes desde el objeto config
function initContent() {
    document.getElementById('hero-img').src = config.heroImage;
    document.getElementById('hero-title').innerText = config.title;
    document.getElementById('hero-subtitle').innerText = config.subtitle;
    document.getElementById('footer-message').innerText = config.message;
    document.getElementById('letter-text').innerText = config.letter;
    document.getElementById('year').innerText = new Date().getFullYear();

    // Inyectar Timeline
    const timelineContainer = document.getElementById('timeline-content');
    config.timeline.forEach(item => {
        const div = document.createElement('div');
        div.className = 'timeline-item opacity-0 translate-x-[-20px] transition-all duration-700';
        div.innerHTML = `
            <span class="text-[#B76E79] font-bold text-sm uppercase tracking-widest">${item.date}</span>
            <h3 class="text-2xl font-['Playfair_Display'] mt-1 text-[#8E735B]">${item.event}</h3>
            <p class="text-[#8E735B]/70 mt-2">${item.desc}</p>
        `;
        timelineContainer.appendChild(div);
    });

    // Revelar Hero con delay
    setTimeout(() => {
        document.getElementById('hero-title').classList.add('opacity-100', 'translate-y-0');
    }, 300);
    setTimeout(() => {
        document.getElementById('hero-subtitle').classList.add('opacity-100');
    }, 800);
}

// Contador Dinámico
function startCounter() {
    const anniversary = new Date(config.anniversaryDate).getTime();

    function updateCounter() {
        const now = new Date().getTime();
        const difference = now - anniversary;

        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = d;
        document.getElementById('hours').innerText = h;
        document.getElementById('minutes').innerText = m;
        document.getElementById('seconds').innerText = s;
    }

    updateCounter();
    setInterval(updateCounter, 1000);
}

// Galería de Fotos Esparcidas
function initGallery() {
    const spread = document.getElementById('photo-spread');
    const isMobile = window.innerWidth <= 768;

    config.photos.forEach((src, index) => {
        const polaroid = document.createElement('div');
        polaroid.className = 'polaroid';

        // Posiciones y rotaciones aleatorias para desktop
        if (!isMobile) {
            const randomX = Math.random() * 70; // 0 - 70%
            const randomY = Math.random() * 60; // 0 - 60%
            const randomRotate = (Math.random() * 20) - 10; // -10deg a 10deg

            polaroid.style.left = `${randomX}%`;
            polaroid.style.top = `${randomY}%`;
            polaroid.style.transform = `rotate(${randomRotate}deg)`;
            polaroid.style.zIndex = index;
        }

        polaroid.innerHTML = `<img src="${src}" alt="Recuerdo ${index + 1}">`;
        spread.appendChild(polaroid);
    });
}

// Efecto de Lluvia de Corazones (Confetti)
function throwHearts() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // shapes: ['circle', 'square'] es por defecto, pero podemos usar colores y escala
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#B76E79', '#f9bec7', '#ffffff']
        }));
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#B76E79', '#f9bec7', '#ffffff']
        }));
    }, 250);
}

// Animaciones al hacer scroll
function initAnimations() {
    const options = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-x-0');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });

    // Parallax suave al scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImg = document.getElementById('hero-img');
        if (heroImg) {
            heroImg.style.transform = `translateY(${scrolled * 0.4}px) scale(1.1)`;
        }
    });
}
// Mostrar/Ocultar Carta
function showLetter() {
    const modal = document.getElementById('letter-modal');
    modal.classList.remove('hidden');
    setTimeout(() => {
        document.getElementById('letter-content').classList.remove('scale-90');
        document.getElementById('letter-content').classList.add('scale-100');
    }, 10);
}

function hideLetter() {
    const modal = document.getElementById('letter-modal');
    document.getElementById('letter-content').classList.remove('scale-100');
    document.getElementById('letter-content').classList.add('scale-90');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}
