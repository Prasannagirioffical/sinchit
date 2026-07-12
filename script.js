const text = [
    "BIT Student",
    "Web Developer",
    "Digital Marketer",
    "Future Software Engineer"
];

let count = 0;
let index = 0;
let isDeleting = false;

function type() {
    const el = document.getElementById("typing");
    const current = text[count];

    if (isDeleting) {
        el.textContent = current.slice(0, index--);
    } else {
        el.textContent = current.slice(0, index++);
    }

    let speed = isDeleting ? 60 : 100;

    if (!isDeleting && index === current.length + 1) {
        isDeleting = true;
        speed = 1800;
        index = current.length;
    } else if (isDeleting && index === 0) {
        isDeleting = false;
        count = (count + 1) % text.length;
        speed = 400;
    }

    setTimeout(type, speed);
}

type();

const header = document.querySelector("header");
const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);

    let current = "";
    sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
});

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
});

navLinks.forEach(link => {
    link.addEventListener("click", () => nav.classList.remove("open"));
});

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    { threshold: 0.15 }
);

revealElements.forEach(el => revealObserver.observe(el));

const skillFills = document.querySelectorAll(".skill-fill");
const skillObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const level = entry.target.dataset.level;
                entry.target.style.width = level + "%";
            }
        });
    },
    { threshold: 0.5 }
);

skillFills.forEach(bar => skillObserver.observe(bar));

const statNumbers = document.querySelectorAll(".stat-number[data-target]");
const statObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const el = entry.target;
            const target = parseInt(el.dataset.target);
            let current = 0;
            const step = Math.max(1, Math.floor(target / 30));

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    el.textContent = target + "+";
                    clearInterval(timer);
                } else {
                    el.textContent = current;
                }
            }, 40);

            statObserver.unobserve(el);
        });
    },
    { threshold: 0.5 }
);

statNumbers.forEach(el => statObserver.observe(el));

const glow = document.querySelector(".cursor-glow");
if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", e => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });
} else {
    glow.style.display = "none";
}
