// ============================================
// MCMC MIRI - Premium Interactive Scripts
// ============================================

// ---- Preloader ----
(function () {
    const preloader = document.getElementById('mcmc-preloader');
    const bar = document.getElementById('preloaderBar');
    const percent = document.getElementById('preloaderPercent');
    const heroText = document.querySelector('.hero-text-enhanced');

    if (!preloader || !bar) return;

    // Lock scroll while preloader is showing
    document.body.classList.add('preloader-active');

    let progress = 0;
    const totalDuration = 2600; // ms total
    const intervalMs = 30;

    const timer = setInterval(() => {
        // Ease-out curve: fast at start, slows near 100%
        const remaining = 100 - progress;
        let increment;

        if (progress < 80) {
            increment = remaining * 0.06;       // fast fill
        } else if (progress < 95) {
            increment = remaining * 0.03;      // slow down
        } else {
            increment = remaining * 0.025;      // near crawl at the end
        }

        progress = Math.min(progress + increment, 99.5);
        bar.style.width = progress + '%';
        if (percent) percent.textContent = Math.floor(progress) + '%';

        // Once "close enough" to 100%, snap to 100% then reveal
        if (progress >= 99.4) {
            clearInterval(timer);
            bar.style.transition = 'width 0.25s ease';
            bar.style.width = '100%';
            if (percent) percent.textContent = '100%';

            setTimeout(() => {
                // Trigger iris-reveal
                preloader.classList.add('reveal');
                document.body.classList.remove('preloader-active');

                // After reveal animation finishes, remove preloader from flow
                preloader.addEventListener('transitionend', () => {
                    preloader.style.display = 'none';
                }, { once: true });

                // Stagger hero text in
                if (heroText) {
                    setTimeout(() => {
                        heroText.classList.add('text-revealed');
                    }, 200);
                }
            }, 320); // short pause after bar hits 100%
        }
    }, intervalMs);
})();

document.addEventListener('DOMContentLoaded', function () {


    // ---- GSAP & Lenis Smooth Scroll Integration ----
    if (typeof Lenis !== 'undefined' && typeof gsap !== 'undefined') {
        console.log('GSAP & Lenis detected, initializing premium scroll stack...');

        // Register ScrollTrigger plugin
        gsap.registerPlugin(ScrollTrigger);

        window.lenis = new Lenis({
            duration: 1.5,
            lerp: 0.08,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false,
        });

        // Connect Lenis to GSAP ScrollTrigger
        window.lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            window.lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);

        console.log('GSAP + Lenis scroll stack is active');
    } else {
        console.error('GSAP or Lenis library missing! Check your CDN links.');
    }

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

    // Header scroll effect (guarded in case header is missing on this page)
    const header = document.getElementById('header');
    let lastScroll = 0;

    function handleScroll() {
        if (!header) return;

        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    if (header) {
        window.addEventListener('scroll', handleScroll);
    }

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

    // Smooth scroll for anchor links (prefer Lenis when available)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const headerHeight = header ? header.offsetHeight : 0;
                    const offset = -headerHeight;

                    if (window.lenis) {
                        window.lenis.scrollTo(target, {
                            offset
                        });
                    } else {
                        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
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

    // Flowing promo menu (vanilla port of FlowingMenu, click keeps hover state)
    const promoMenuItems = document.querySelectorAll('#promoMenu .menu__item');

    if (promoMenuItems.length && typeof gsap !== 'undefined') {
        const animationDefaults = { duration: 0.6, ease: 'expo' };
        let activeItem = null;

        const distMetric = (x, y, x2, y2) => {
            const xDiff = x - x2;
            const yDiff = y - y2;
            return xDiff * xDiff + yDiff * yDiff;
        };

        const findClosestEdge = (mouseX, mouseY, width, height) => {
            const topEdgeDist = distMetric(mouseX, mouseY, width / 2, 0);
            const bottomEdgeDist = distMetric(mouseX, mouseY, width / 2, height);
            return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
        };

        promoMenuItems.forEach((item) => {
            const marquee = item.querySelector('.marquee');
            const marqueeInner = item.querySelector('.marquee__inner');
            const marqueePart = item.querySelector('.marquee__part');
            const marqueeImg = item.querySelector('.marquee__img');
            const link = item.querySelector('.menu__item-link');
            const imageSrc = item.getAttribute('data-image');

            if (!marquee || !marqueeInner || !marqueePart || !link) return;

            if (imageSrc && marqueeImg) {
                marqueeImg.style.backgroundImage = `url(${imageSrc})`;
            }

            let repetitions = 4;
            let animation = null;

            const setupRepetitions = () => {
                const contentWidth = marqueePart.offsetWidth;
                if (!contentWidth) return;

                const viewportWidth = window.innerWidth;
                const needed = Math.ceil(viewportWidth / contentWidth) + 2;
                repetitions = Math.max(4, needed);

                marqueeInner.innerHTML = '';
                for (let i = 0; i < repetitions; i++) {
                    const clone = marqueePart.cloneNode(true);
                    marqueeInner.appendChild(clone);
                }
            };

            const setupMarquee = () => {
                const firstPart = marqueeInner.querySelector('.marquee__part');
                if (!firstPart) return;
                const contentWidth = firstPart.offsetWidth;
                if (!contentWidth) return;

                if (animation) {
                    animation.kill();
                }

                animation = gsap.to(marqueeInner, {
                    x: -contentWidth,
                    duration: 15,
                    ease: 'none',
                    repeat: -1
                });
            };

            const handleResize = () => {
                setupRepetitions();
                setTimeout(setupMarquee, 50);
            };

            handleResize();
            window.addEventListener('resize', handleResize);

            const handleMouseEnter = (ev) => {
                if (item === activeItem) return;
                const rect = item.getBoundingClientRect();
                const x = ev.clientX - rect.left;
                const y = ev.clientY - rect.top;
                const edge = findClosestEdge(x, y, rect.width, rect.height);

                gsap
                    .timeline({ defaults: animationDefaults })
                    .set(marquee, { y: edge === 'top' ? '-101%' : '101%' }, 0)
                    .set(marqueeInner, { y: edge === 'top' ? '101%' : '-101%' }, 0)
                    .to([marquee, marqueeInner], { y: '0%' }, 0);
            };

            const handleMouseLeave = (ev) => {
                if (item === activeItem) return;
                const rect = item.getBoundingClientRect();
                const x = ev.clientX - rect.left;
                const y = ev.clientY - rect.top;
                const edge = findClosestEdge(x, y, rect.width, rect.height);

                gsap
                    .timeline({ defaults: animationDefaults })
                    .to(marquee, { y: edge === 'top' ? '-101%' : '101%' }, 0)
                    .to(marqueeInner, { y: edge === 'top' ? '101%' : '-101%' }, 0);
            };

            link.addEventListener('mouseenter', handleMouseEnter);
            link.addEventListener('mouseleave', handleMouseLeave);

            // --- Click logic for Hybrid Dropdown ---
            const track = item.querySelector('.carousel-track');
            const nextBtn = item.querySelector('.next-btn');
            const prevBtn = item.querySelector('.prev-btn');
            let currentIndex = 0;

            const updateCarousel = () => {
                const items = item.querySelectorAll('.poster-item');
                const itemWidth = items[0].offsetWidth + 32; // item width + gap
                const moveAmount = currentIndex * itemWidth;
                
                gsap.to(track, {
                    x: -moveAmount,
                    duration: 0.8,
                    ease: 'expo.out'
                });

                // Update button states
                const visibleCount = Math.floor(track.parentElement.offsetWidth / itemWidth) || 1;
                if (prevBtn) prevBtn.disabled = currentIndex === 0;
                if (nextBtn) nextBtn.disabled = currentIndex >= items.length - visibleCount;
            };

            if (nextBtn) {
                nextBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const items = item.querySelectorAll('.poster-item');
                    const visibleCount = Math.floor(track.parentElement.offsetWidth / items[0].offsetWidth) || 1;
                    if (currentIndex < items.length - visibleCount) {
                        currentIndex++;
                        updateCarousel();
                    }
                });
            }

            if (prevBtn) {
                prevBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (currentIndex > 0) {
                        currentIndex--;
                        updateCarousel();
                    }
                });
            }

            // Click keeps marquee "hovered" (active) and shows canvas
            link.addEventListener('click', (ev) => {
                ev.preventDefault();
                ev.stopPropagation();

                const isAlreadyActive = item.classList.contains('is-active');

                // Close other items
                promoMenuItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('is-active')) {
                        otherItem.classList.remove('is-active');
                        const otherMarquee = otherItem.querySelector('.marquee');
                        const otherInner = otherItem.querySelector('.marquee__inner');
                        gsap.timeline({ defaults: animationDefaults })
                            .to(otherMarquee, { y: '101%' }, 0)
                            .to(otherInner, { y: '-101%' }, 0);
                    }
                });

                if (isAlreadyActive) {
                    item.classList.remove('is-active');
                    activeItem = null;
                    // Reset marquee on close - explicitly animate out
                    gsap.timeline({ defaults: animationDefaults })
                        .to(marquee, { y: '101%' }, 0)
                        .to(marqueeInner, { y: '-101%' }, 0);
                } else {
                    item.classList.add('is-active');
                    activeItem = item;
                    // Marquee already shown by hover usually, but ensure it's pinned
                    gsap.to([marquee, marqueeInner], { y: '0%', duration: 0.4 });
                    
                    // Trigger initial carousel update to set button states
                    setTimeout(updateCarousel, 100);
                }
            });

            // Initial button state
            setTimeout(updateCarousel, 500);
        });
    }

    // Initialize on page load
    handleScroll();

    // Load dynamic content from localStorage (Admin Panel)
    loadDynamicContent();

    // ---- Video Intro Toggle ----
    const videoCheck = document.getElementById("video_check");
    const titleWatch = document.querySelector(".watch-title");
    const titleClose = document.querySelector(".close-title");

    if (videoCheck) {
        videoCheck.addEventListener("change", function () {
            if (this.checked) {
                titleWatch.style.display = "none";
                titleClose.style.display = "block";
                document.body.style.overflow = "hidden"; // Lock scroll when open
            } else {
                titleWatch.style.display = "block";
                titleClose.style.display = "none";
                document.body.style.overflow = "";
            }
        });
    }

    console.log('MCMC Miri website initialized successfully');
});

// Load content from admin panel localStorage
function loadDynamicContent() {
    const saved = localStorage.getItem('mcmcContent');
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

