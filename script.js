// ===== CUSTOM CURSOR EFFECT =====
const cursor = document.querySelector('.cursor');
const cursorTrail = document.querySelector('.cursor-trail');

let mouseX = 0;
let mouseY = 0;
let trailX = 0;
let trailY = 0;
let currentHue = 0;

// Update cursor position
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Update cursor with dynamic gradient
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
    
    // Update trail with delay for smooth effect
    requestAnimationFrame(() => {
        trailX += (mouseX - trailX) * 0.1;
        trailY += (mouseY - trailY) * 0.1;
        
        cursorTrail.style.left = trailX + 'px';
        cursorTrail.style.top = trailY + 'px';
        
        // Dynamic color shift
        currentHue += 0.5;
        if (currentHue > 360) currentHue = 0;
        
        const hue = currentHue;
        cursorTrail.style.boxShadow = `
            0 0 30px hsl(${hue}, 100%, 60%),
            0 0 60px hsl(${hue + 60}, 100%, 60%),
            0 0 90px hsl(${hue + 120}, 100%, 60%)
        `;
        
        cursor.style.boxShadow = `
            0 0 25px hsl(${hue}, 100%, 60%),
            0 0 50px hsl(${hue + 60}, 100%, 60%)
        `;
    });
});

// Cursor hover effects on interactive elements
const interactiveElements = document.querySelectorAll('a, button, .btn');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursor.style.borderColor = '#00ffff';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.borderColor = '#0084ff';
    });
});

// ===== SMOOTH SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .about-card, .skill-category, .project-card, .contact-card').forEach(el => {
    observer.observe(el);
});

// ===== NAVIGATION FUNCTIONALITY =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when clicking nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section');
const navLinksArray = Array.from(document.querySelectorAll('.nav-link'));

function updateActiveNavLink() {
    let scrollPos = window.scrollY + 100;
    
    sections.forEach((section, index) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        
        if (scrollPos >= top && scrollPos < top + height) {
            navLinksArray.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                    link.style.color = '#00ffff';
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);
window.addEventListener('load', updateActiveNavLink);

// ===== SMOOTH SCROLL FOR NAV LINKS =====
navLinksArray.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== SECTION FADE-IN ANIMATION =====
let hasScrolled = false;

window.addEventListener('scroll', () => {
    if (!hasScrolled) {
        hasScrolled = true;
    }
    
    // Parallax effect for home section
    const home = document.querySelector('.home');
    if (home) {
        const scrolled = window.pageYOffset;
        home.style.transform = `translateY(${scrolled * 0.5}px)`;
        home.style.opacity = 1 - scrolled / 500;
    }
});

// ===== DYNAMIC BACKGROUND GRADIENT =====
function updateBackgroundGradient() {
    const body = document.body;
    const time = Date.now() * 0.0005;
    
    const gradient1 = `hsl(${(Math.sin(time) * 60 + 210)}deg, 100%, 20%)`;
    const gradient2 = `hsl(${(Math.sin(time + 2) * 60 + 270)}deg, 100%, 15%)`;
    
    body.style.background = `linear-gradient(135deg, ${gradient1} 0%, ${gradient2} 100%)`;
}

setInterval(updateBackgroundGradient, 50);

// ===== SKILL TAGS ANIMATION =====
const skillTags = document.querySelectorAll('.skill-tag');
let animationFrame = 0;

function animateSkillTags() {
    animationFrame++;
    
    skillTags.forEach((tag, index) => {
        const delay = index * 0.05;
        const wave = Math.sin((animationFrame + delay) * 0.1) * 0.5;
        tag.style.transform = `translateY(${wave}px)`;
    });
    
    requestAnimationFrame(animateSkillTags);
}

animateSkillTags();

// ===== PROJECT CARDS TILT EFFECT =====
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ===== CONTACT CARD HOVER EFFECT =====
const contactCards = document.querySelectorAll('.contact-card');

contactCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.05)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ===== SCROLL INDICATOR ON HOME =====
const scrollIndicator = document.querySelector('.scroll-indicator');

scrollIndicator.addEventListener('click', () => {
    document.querySelector('#about').scrollIntoView({
        behavior: 'smooth'
    });
});

// ===== TEXT TYPING EFFECT (Optional Enhancement) =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ===== PARTICLE EFFECT FOR CURSOR =====
function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.width = '4px';
    particle.style.height = '4px';
    particle.style.borderRadius = '50%';
    particle.style.background = `hsl(${currentHue}, 100%, 60%)`;
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9997';
    particle.style.boxShadow = `0 0 10px hsl(${currentHue}, 100%, 60%)`;
    
    document.body.appendChild(particle);
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = 2 + Math.random() * 2;
    
    let life = 20;
    
    function animateParticle() {
        particle.style.left = parseFloat(particle.style.left) + Math.cos(angle) * velocity + 'px';
        particle.style.top = parseFloat(particle.style.top) + Math.sin(angle) * velocity + 'px';
        particle.style.opacity = life / 20;
        
        life--;
        
        if (life > 0) {
            requestAnimationFrame(animateParticle);
        } else {
            particle.remove();
        }
    }
    
    animateParticle();
}

// Add particle effect on click
document.addEventListener('click', (e) => {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => createParticle(e.clientX, e.clientY), i * 20);
    }
});

// ===== LOADING ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Initialize animations
    updateActiveNavLink();
    
    // Add loaded class for transition
    document.body.classList.add('loaded');
});

// ===== PERFORMANCE OPTIMIZATION =====
let ticking = false;

function optimizeScroll() {
    updateActiveNavLink();
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(optimizeScroll);
        ticking = true;
    }
}, { passive: true });

// ===== CONSOLE GREETING =====
console.log('%c👋 Welcome to S. Vinay Kumar\'s Portfolio!', 'color: #00ffff; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS, and Vanilla JavaScript', 'color: #0084ff; font-size: 14px;');
