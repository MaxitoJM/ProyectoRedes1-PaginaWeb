// ===================================
// DATOS DE PROYECTOS
// ===================================
const proyectosData = {
    1: {
        titulo: 'EcoShop Verde',
        tipo: 'Tienda virtual',
        descripcion: 'Plataforma de e-commerce completa para productos ecológicos y sostenibles. Incluye carrito de compras, pasarela de pagos integrada, gestión de inventario en tiempo real y sistema de reseñas de clientes.',
        link: 'https://ecoshop-demo.com'
    },
    2: {
        titulo: 'TechConsulting Pro',
        tipo: 'Landing Page',
        descripcion: 'Landing page moderna y optimizada para empresa de consultoría tecnológica. Diseño enfocado en conversión con formularios de contacto inteligentes, testimonios dinámicos y sección de servicios destacados.',
        link: 'https://techconsulting-demo.com'
    },
    3: {
        titulo: 'Sabores del Mundo',
        tipo: 'Blog empresarial',
        descripcion: 'Blog gastronómico con sistema de gestión de contenidos personalizado. Incluye categorías de recetas, búsqueda avanzada, newsletter integrado y galería de imágenes optimizada para SEO.',
        link: 'https://saboresdelmundo-demo.com'
    },
    4: {
        titulo: 'Studio Creativo',
        tipo: 'Portafolio',
        descripcion: 'Portafolio minimalista para estudio de diseño. Presenta proyectos con animaciones sutiles, filtros por categoría, lightbox para galería de imágenes y formulario de contacto personalizado.',
        link: 'https://studiocreativo-demo.com'
    },
    5: {
        titulo: 'FitLife Gym',
        tipo: 'Sitio corporativo',
        descripcion: 'Sitio web completo para gimnasio moderno. Incluye sistema de reserva de clases online, perfiles de entrenadores, planes de membresía interactivos y blog de salud y fitness.',
        link: 'https://fitlifegym-demo.com'
    },
    6: {
        titulo: 'Arquitectura Moderna',
        tipo: 'Catálogo web',
        descripcion: 'Catálogo digital para estudio de arquitectura. Galería de proyectos con filtros avanzados, tours virtuales 360°, información detallada de cada proyecto y formulario de cotización.',
        link: 'https://arquitecturamoderna-demo.com'
    }
};

// ===================================
// NAVBAR: EFECTO SCROLL Y MENU MOBILE
// ===================================
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Efecto de scroll en navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
    }
});

// Toggle menu mobile
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menu al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ===================================
// SCROLL SUAVE
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// BOTÓN "VER PROYECTOS" EN HERO
// ===================================
const verProyectosBtn = document.getElementById('verProyectosBtn');

verProyectosBtn.addEventListener('click', () => {
    const proyectosSection = document.getElementById('proyectos');
    const offsetTop = proyectosSection.offsetTop - 80;

    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
});

// ===================================
// MODAL DE PROYECTOS
// ===================================
const modal = document.getElementById('proyectoModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalTitulo = document.getElementById('modalTitulo');
const modalTipo = document.getElementById('modalTipo');
const modalDescripcion = document.getElementById('modalDescripcion');
const modalLink = document.getElementById('modalLink');

// Abrir modal al hacer clic en un proyecto
const proyectoCards = document.querySelectorAll('.proyecto-card');

proyectoCards.forEach(card => {
    const verDemoBtn = card.querySelector('.btn-ver-demo');

    verDemoBtn.addEventListener('click', (e) => {
        e.stopPropagation();

        const proyectoId = card.getAttribute('data-proyecto');
        const proyecto = proyectosData[proyectoId];

        if (proyecto) {
            modalTitulo.textContent = proyecto.titulo;
            modalTipo.textContent = proyecto.tipo;
            modalDescripcion.textContent = proyecto.descripcion;
            modalLink.setAttribute('href', proyecto.link);

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Cerrar modal
const cerrarModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
};

modalClose.addEventListener('click', cerrarModal);
modalOverlay.addEventListener('click', cerrarModal);

// Cerrar modal con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        cerrarModal();
    }
});

// ===================================
// FORMULARIO DE CONTACTO
// ===================================
const contactoForm = document.getElementById('contactoForm');

contactoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const asunto = document.getElementById('asunto').value;
    const mensaje = document.getElementById('mensaje').value;

    console.log('Formulario enviado:', {
        nombre,
        email,
        asunto,
        mensaje
    });

    alert(`¡Gracias por contactarnos, ${nombre}! Hemos recibido tu mensaje y te responderemos pronto.`);

    contactoForm.reset();
});

// ===================================
// ANIMACIONES AL HACER SCROLL
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos con animación
const animatedElements = document.querySelectorAll('.servicio-card, .proyecto-card, .stat');

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// SMOOTH REVEAL AL CARGAR LA PÁGINA
// ===================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});
