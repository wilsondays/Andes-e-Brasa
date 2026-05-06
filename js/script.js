// Menu mobile
const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

if (toggle && nav) {
    toggle.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}

// Scroll suave (apenas se o botão existir na página)
const btnProdutos = document.getElementById("btn-produtos");
if (btnProdutos) {
    btnProdutos.addEventListener("click", function() {
        const section = document.getElementById("produtos");
        if (section) section.scrollIntoView({behavior: "smooth"});
    });
}

// Header shrink
window.addEventListener("scroll", function() {
    const header = document.getElementById("header");
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Fade-in ao rolar
const faders = document.querySelectorAll(".fade-in");
const appearOptions = { threshold: 0.3 };

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});