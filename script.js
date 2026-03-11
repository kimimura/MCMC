// ============================================
// OHANA CLINIC - Premium Interactive Scripts
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function () {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function (e) {
            if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Header scroll effect
    const header = document.getElementById('header');
    let lastScroll = 0;

    function handleScroll() {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleScroll);

    // AOS-like scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animateObserver = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add delay if specified
                const delay = entry.target.dataset.aosDelay || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
                animateObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(element => {
        animateObserver.observe(element);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function () {
            const scrolled = window.scrollY;
            const heroContent = hero.querySelector('.hero-content');
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
            }
        });
    }

    // Add hover effect sounds (optional - requires user interaction first)
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function () {
            this.style.transform = this.style.transform || '';
        });
    });

    // Counter animation for stats
    const animateCounter = (element, target, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);

        const updateCounter = () => {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    };

    // Observe stat items for counter animation
    const statNumbers = document.querySelectorAll('.stat-showcase-number');
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const value = target.textContent;
                // Only animate if it's a pure number
                if (!isNaN(parseInt(value)) && value.indexOf('%') === -1) {
                    animateCounter(target, parseInt(value));
                }
                statObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        statObserver.observe(stat);
    });

    // Add ripple effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                background: rgba(255,255,255,0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
                left: ${x}px;
                top: ${y}px;
                width: 100px;
                height: 100px;
                margin-left: -50px;
                margin-top: -50px;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Lazy load images
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });

    // Initialize on page load
    handleScroll();

    // Load dynamic content from localStorage (Admin Panel)
    loadDynamicContent();

    console.log('Ohana Clinic website initialized successfully');
});

// Load content from admin panel localStorage
function loadDynamicContent() {
    const saved = localStorage.getItem('ohanaContent');
    if (!saved) return;

    const content = JSON.parse(saved);

    // Update Hero Section
    const heroTitle = document.querySelector('.modern-hero-text h1');
    if (heroTitle && content.hero) {
        heroTitle.innerHTML = `${content.hero.title} <span>${content.hero.highlight}</span>`;
    }

    const heroDesc = document.querySelector('.modern-hero-text p');
    if (heroDesc && content.hero) {
        heroDesc.textContent = content.hero.description;
    }

    const heroBadge = document.querySelector('.modern-badge');
    if (heroBadge && content.hero) {
        heroBadge.innerHTML = `<i data-lucide="heart-pulse"></i> ${content.hero.badge}`;
    }

    // Update Doctors
    const doctorCards = document.querySelectorAll('.doctor-card');
    if (doctorCards.length && content.doctors) {
        content.doctors.forEach((doc, i) => {
            if (doctorCards[i]) {
                const img = doctorCards[i].querySelector('.doctor-photo img');
                const name = doctorCards[i].querySelector('h4');
                const role = doctorCards[i].querySelector('.doctor-role');
                const desc = doctorCards[i].querySelector('.doctor-details p');

                if (img && doc.image) img.src = doc.image;
                if (name) name.textContent = doc.name;
                if (role) role.textContent = doc.role;
                if (desc) desc.textContent = doc.desc;
            }
        });
    }

    // Update Promos/News
    const newsCards = document.querySelectorAll('.news-card');
    if (newsCards.length && content.promos) {
        content.promos.forEach((promo, i) => {
            if (newsCards[i]) {
                const img = newsCards[i].querySelector('.news-img img');
                const title = newsCards[i].querySelector('h3');
                const desc = newsCards[i].querySelector('.news-content p');
                const badge = newsCards[i].querySelector('.news-badge');

                if (img && promo.image) img.src = promo.image;
                if (title) title.textContent = promo.title;
                if (desc) desc.textContent = promo.desc;
                if (badge) {
                    if (promo.badge) {
                        badge.textContent = promo.badge;
                        badge.style.display = 'block';
                    } else {
                        badge.style.display = 'none';
                    }
                }
            }
        });
    }

    // Update Services
    const serviceCards = document.querySelectorAll('.service-card');
    if (serviceCards.length && content.services) {
        content.services.forEach((service, i) => {
            if (serviceCards[i]) {
                const name = serviceCards[i].querySelector('h3');
                const desc = serviceCards[i].querySelector('p');

                if (name) name.textContent = service.name;
                if (desc) desc.textContent = service.desc;
            }
        });
    }

    // Re-initialize Lucide icons for any new elements
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

