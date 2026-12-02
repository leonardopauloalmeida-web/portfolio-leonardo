
// =================================
// MENU PARA CELULARES
// =================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const menuAberto = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", menuAberto);
    menuToggle.textContent = menuAberto ? "✕" : "☰";
});

// Fechar menu ao clicar em um link

const linksMenu = document.querySelectorAll(".nav-links a");

linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// =================================
// ANO AUTOMÁTICO NO RODAPÉ
// =================================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

// =================================
// ANIMAÇÃO DAS SEÇÕES
// =================================

const elementos = document.querySelectorAll(
    ".section-heading, .about-content, .about-decoration, .skill-card, .project-card, .contact-card"
);

elementos.forEach((elemento) => {
    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(25px)";
    elemento.style.transition = "opacity 0.7s ease, transform 0.7s ease";
});

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.style.opacity = "1";
            entrada.target.style.transform = "translateY(0)";

            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.12
});

elementos.forEach((elemento) => {
    observador.observe(elemento);
});

// =================================
// DESTAQUE DO MENU AO ROLAR A PÁGINA
// =================================

const secoes = document.querySelectorAll("main section[id]");

const observadorMenu = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            const id = entrada.target.id;

            linksMenu.forEach((link) => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${id}`
                );
            });
        }
    });
}, {
    rootMargin: "-35% 0px -55% 0px"
});

secoes.forEach((secao) => {
    observadorMenu.observe(secao);
});
