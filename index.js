// ==================== Initialize AOS Animation ====================
AOS.init({
    duration: 1000,
    easing: 'ease-in-out',
    once: false,
    offset: 100,
    delay: 100
});

// ==================== Loading Screen ====================
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 3000);
});

// ==================== Particles Background ====================
function createParticles() {
    const container = document.getElementById('particlesContainer');
    const particleCount = 80;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 15 + 5;
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 20 + 15;
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
            opacity: ${Math.random() * 0.5 + 0.2};
        `;
        
        container.appendChild(particle);
    }
}

createParticles();

// ==================== Navbar Scroll Effect ====================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ==================== Mobile Menu Toggle ====================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.querySelector('i').classList.toggle('fa-bars');
    menuToggle.querySelector('i').classList.toggle('fa-times');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.querySelector('i').classList.add('fa-bars');
        menuToggle.querySelector('i').classList.remove('fa-times');
    });
});

// ==================== Active Navigation Link ====================
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 300) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==================== Dark/Light Mode Toggle ====================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
    themeToggle.querySelector('.toggle-text').textContent = 'Light';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    const text = themeToggle.querySelector('.toggle-text');
    
    if (body.classList.contains('dark-mode')) {
        icon.classList.replace('fa-moon', 'fa-sun');
        text.textContent = 'Light';
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
        text.textContent = 'Dark';
        localStorage.setItem('theme', 'light');
    }
});

// ==================== Typing Effect ====================
const typingText = document.querySelector('.typing-text');
const texts = ['أحمد فرحات', 'Full Stack Developer', 'Node.js Expert', 'Web Developer'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

typeEffect();

// ==================== Counter Animation ====================
const statNumbers = document.querySelectorAll('.stat-number');
let counted = false;

function animateCounters() {
    if (counted) return;
    
    const heroSection = document.querySelector('.hero');
    const heroTop = heroSection.offsetTop;
    
    if (window.scrollY >= heroTop - window.innerHeight + 300) {
        counted = true;
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            let count = 0;
            const increment = target / 60;
            
            const updateCount = () => {
                if (count < target) {
                    count += increment;
                    stat.textContent = Math.ceil(count) + '+';
                    setTimeout(updateCount, 30);
                } else {
                    stat.textContent = target + '+';
                }
            };
            
            updateCount();
        });
    }
}

window.addEventListener('scroll', animateCounters);

// ==================== Skills Category Toggle ====================
const categoryCards = document.querySelectorAll('.category-card-3d');
const skillCategories = document.querySelectorAll('.skill-category-3d');

categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        categoryCards.forEach(c => c.classList.remove('active'));
        skillCategories.forEach(s => s.classList.remove('active'));
        
        card.classList.add('active');
        const category = card.getAttribute('data-category');
        document.getElementById(category).classList.add('active');
        
        animateSkillBars();
    });
});

function animateSkillBars() {
    const activeCategory = document.querySelector('.skill-category-3d.active');
    if (activeCategory) {
        const progressBars = activeCategory.querySelectorAll('.skill-progress-3d');
        setTimeout(() => {
            progressBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            });
        }, 300);
    }
}

setTimeout(() => {
    animateSkillBars();
}, 1000);

// ==================== GSAP 3D Animations ====================
gsap.registerPlugin(ScrollTrigger);

// Hero Image Animation
gsap.from('.image-wrapper-3d', {
    duration: 2,
    scale: 0.5,
    opacity: 0,
    ease: 'elastic.out(1, 0.5)'
});

// Floating Icons Animation
gsap.utils.toArray('.tech-icon').forEach((icon, index) => {
    gsap.from(icon, {
        duration: 1.5,
        y: 100,
        opacity: 0,
        delay: 0.3 + (index * 0.15),
        ease: 'back.out(1.7)'
    });
});

// Rings Animation
gsap.from('.image-ring', {
    duration: 2,
    scale: 0,
    opacity: 0,
    stagger: 0.3,
    ease: 'elastic.out(1, 0.5)'
});

// Section Headers Animation
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        scrollTrigger: {
            trigger: header,
            start: 'top 80%',
        },
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power3.out'
    });
});

// ==================== Swiper Projects Slider 3D ====================
const projectsSwiper = new Swiper('.projects-slider-3d', {
    slidesPerView: 1,
    spaceBetween: 40,
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },
    effect: 'coverflow',
    coverflowEffect: {
        rotate: 5,
        stretch: 0,
        depth: 100,
        modifier: 2,
        slideShadows: true
    },
    breakpoints: {
        640: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        }
    }
});

// ==================== Contact Form ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Show success animation
    const submitBtn = contactForm.querySelector('.btn-submit-3d');
    const originalContent = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-check"></i><span>تم الإرسال!</span>';
    submitBtn.style.background = 'var(--gradient-secondary)';
    
    setTimeout(() => {
        submitBtn.innerHTML = originalContent;
        submitBtn.style.background = '';
        contactForm.reset();
    }, 3000);
    
    alert('شكراً لتواصلك معي! سأرد عليك قريباً. 🚀');
    console.log('Form submitted:', formData);
});

// ==================== Scroll to Top ====================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== Smooth Scroll ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== 3D Tilt Effect on Cards ====================
document.querySelectorAll('.project-card-3d, .contact-card-3d, .info-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ==================== Newsletter Form ====================
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('شكراً لاشتراكك في النشرة البريدية! 📧');
        newsletterForm.reset();
    });
}

// ==================== Photo Upload Functionality ====================
const userPhoto = document.getElementById('userPhoto');
const photoPlaceholder = document.getElementById('photoPlaceholder');

// Check if photo exists
if (userPhoto) {
    userPhoto.addEventListener('error', () => {
        userPhoto.style.display = 'none';
        photoPlaceholder.style.display = 'flex';
    });
    
    userPhoto.addEventListener('load', () => {
        userPhoto.style.display = 'block';
        photoPlaceholder.style.display = 'none';
    });
}

// ==================== Console Welcome Message ====================
console.log('%c🚀 Welcome to Ahmed Farhat Portfolio!', 'color: #6366f1; font-size: 24px; font-weight: bold;');
console.log('%c✨ Built with ❤️ using HTML, CSS & JavaScript', 'color: #10b981; font-size: 16px;');
console.log('%c🎨 3D 4K Enhanced Version', 'color: #ec4899; font-size: 14px;');

// ==================== Performance Optimization ====================
// Lazy load images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});