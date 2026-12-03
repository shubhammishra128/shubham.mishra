/* =========================
   CUSTOM CURSOR
========================= */

const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
});

function animateCursor() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = (ringX - 18) + 'px';
    cursorRing.style.top = (ringY - 18) + 'px';
    requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .skill-tags span, .project-card, .about-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorRing.style.transform = 'scale(1.5)';
        cursorRing.style.borderColor = '#00aaff';
    });
    el.addEventListener('mouseleave', () => {
        cursorRing.style.transform = 'scale(1)';
        cursorRing.style.borderColor = 'rgba(0, 170, 255, 0.5)';
    });
});

/* =========================
   NAVBAR SCROLL
========================= */

const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/* =========================
   TYPEWRITER EFFECT
========================= */

const phrases = [
    'cloud infrastructure.',
    'reliable pipelines.',
    'Kubernetes platforms.',
    'scalable systems.',
    'automated workflows.',
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;
const typeEl = document.getElementById('typewriter');

function type() {
    const current = phrases[phraseIndex];

    if (!deleting) {
        typeEl.textContent = current.slice(0, charIndex + 1);
        charIndex++;

        if (charIndex === current.length) {
            deleting = true;
            setTimeout(type, 2200);
            return;
        }
    } else {
        typeEl.textContent = current.slice(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }
    }

    setTimeout(type, deleting ? 60 : 90);
}

type();

/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('active');
            }, i * 100);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => observer.observe(el));

/* =========================
   COUNTER ANIMATION
========================= */

function animateCounter(el, target, suffix) {
    let current = 0;
    const duration = 2000;
    const step = target / (duration / 16);

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = Math.floor(current);
    }, 16);
}

const statsSection = document.querySelector('.stats-bar');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !statsAnimated) {
        statsAnimated = true;
        document.querySelectorAll('.counter').forEach(counter => {
            const target = parseInt(counter.textContent);
            animateCounter(counter, target, '');
        });
    }
}, { threshold: 0.5 });

if (statsSection) statsObserver.observe(statsSection);

/* =========================
   ACTIVE NAV LINK
========================= */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function setActiveNav() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + current) {
            link.style.color = '#00aaff';
        }
    });
}

window.addEventListener('scroll', setActiveNav);

/* =========================
   SMOOTH SCROLL
========================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

/* =========================
   SKILL TAGS HOVER RIPPLE
========================= */

document.querySelectorAll('.skill-tags span').forEach(span => {
    span.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        ripple.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            background: rgba(0, 170, 255, 0.4);
            border-radius: 50%;
            transform: scale(0);
            animation: rippleAnim 0.5s linear;
            left: ${e.clientX - rect.left - 10}px;
            top: ${e.clientY - rect.top - 10}px;
        `;
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 500);
    });
});

// Inject ripple keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleAnim {
        to { transform: scale(10); opacity: 0; }
    }
`;
document.head.appendChild(style);

/* =========================
   TERMINAL LINE ANIMATION
========================= */

const terminalLines = document.querySelectorAll('.terminal-body .t-line');
terminalLines.forEach((line, i) => {
    line.style.opacity = '0';
    line.style.transform = 'translateX(-10px)';
    line.style.transition = 'all 0.4s ease';
    setTimeout(() => {
        line.style.opacity = '1';
        line.style.transform = 'translateX(0)';
    }, 500 + i * 200);
});
