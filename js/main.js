/**
 * Prof. Manoj Ramachandran - Personal Website
 * Main JavaScript file
 */

(function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================

    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const impactNumbers = document.querySelectorAll('.impact-number');

    // ============================================
    // Navigation
    // ============================================

    /**
     * Handle scroll effects on navbar
     */
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    /**
     * Toggle mobile menu
     */
    function toggleMobileMenu() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }

    /**
     * Close mobile menu
     */
    function closeMobileMenu() {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    /**
     * Handle smooth scrolling for anchor links
     */
    function handleSmoothScroll(e) {
        const href = this.getAttribute('href');

        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                closeMobileMenu();

                const navHeight = navbar.offsetHeight;
                const targetPosition = target.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    }

    // ============================================
    // Scroll Animations
    // ============================================

    /**
     * Intersection Observer for scroll animations
     */
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Check if this is an impact number and animate it
                const impactNumber = entry.target.querySelector('.impact-number');
                if (impactNumber && !impactNumber.dataset.animated) {
                    animateCounter(impactNumber);
                    impactNumber.dataset.animated = 'true';
                }
            }
        });
    }, observerOptions);

    /**
     * Initialize scroll animations
     */
    function initScrollAnimations() {
        animatedElements.forEach(el => {
            scrollObserver.observe(el);
        });
    }

    // ============================================
    // Counter Animation
    // ============================================

    /**
     * Animate number counter
     * @param {HTMLElement} element - The element containing the number
     */
    function animateCounter(element) {
        const target = parseInt(element.dataset.target, 10);
        const prefix = element.dataset.prefix || '';
        const suffix = element.dataset.suffix || '';
        const duration = 2000;
        const steps = 60;
        const stepDuration = duration / steps;
        let current = 0;
        const increment = target / steps;

        function updateCounter() {
            current += increment;

            if (current < target) {
                element.textContent = prefix + Math.floor(current) + suffix;
                setTimeout(updateCounter, stepDuration);
            } else {
                element.textContent = prefix + target + suffix;
            }
        }

        updateCounter();
    }

    // ============================================
    // Active Navigation Highlighting
    // ============================================

    /**
     * Highlight current section in navigation
     */
    function highlightCurrentSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + navbar.offsetHeight + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ============================================
    // Image Loading
    // ============================================

    /**
     * Handle image loading errors with placeholder
     */
    function handleImageErrors() {
        const images = document.querySelectorAll('img');

        images.forEach(img => {
            img.addEventListener('error', function() {
                // Create a placeholder background
                this.style.backgroundColor = '#f0f0f0';
                this.style.display = 'flex';
                this.style.alignItems = 'center';
                this.style.justifyContent = 'center';

                // Add alt text if not showing
                if (this.alt) {
                    const altSpan = document.createElement('span');
                    altSpan.textContent = this.alt;
                    altSpan.style.color = '#999';
                    altSpan.style.fontSize = '0.75rem';
                    altSpan.style.textAlign = 'center';
                    altSpan.style.padding = '1rem';
                    this.parentElement.appendChild(altSpan);
                }
            });
        });
    }

    // ============================================
    // Keyboard Navigation
    // ============================================

    /**
     * Handle keyboard events for accessibility
     */
    function handleKeyboard(e) {
        // Close mobile menu on Escape
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    }

    // ============================================
    // Throttle Function
    // ============================================

    /**
     * Throttle function for scroll events
     * @param {Function} func - Function to throttle
     * @param {number} limit - Time limit in ms
     */
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // ============================================
    // Initialize
    // ============================================

    function init() {
        // Event Listeners
        window.addEventListener('scroll', throttle(handleNavbarScroll, 100));
        window.addEventListener('scroll', throttle(highlightCurrentSection, 100));
        window.addEventListener('keydown', handleKeyboard);

        if (navToggle) {
            navToggle.addEventListener('click', toggleMobileMenu);
        }

        navLinks.forEach(link => {
            link.addEventListener('click', handleSmoothScroll);
        });

        // Initialize scroll animations
        initScrollAnimations();

        // Handle image loading errors
        handleImageErrors();

        // Initial calls
        handleNavbarScroll();
        highlightCurrentSection();

        // Add loaded class to body for initial animations
        document.body.classList.add('loaded');
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
