/**
 * Sushant Kumar & Associates – Main JS
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Page Transition Loader
    const transitionScreen = document.querySelector('.page-transition');
    if (transitionScreen) {
        window.addEventListener('load', () => {
            transitionScreen.classList.add('loaded');
        });
        // Fallback in case load event already fired
        setTimeout(() => {
            transitionScreen.classList.add('loaded');
        }, 600);
    }

    // 2. Scroll Progress Bar
    const progressBar = document.querySelector('.scroll-progress-bar');
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
        }

        // Sticky Header & Back to top visibility
        const header = document.querySelector('header');
        const backToTop = document.getElementById('backToTop');
        
        if (window.scrollY > 50) {
            header?.classList.add('sticky');
        } else {
            header?.classList.remove('sticky');
        }

        if (window.scrollY > 300) {
            backToTop?.classList.add('active');
        } else {
            backToTop?.classList.remove('active');
        }
    });

    // Back to top click action
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 3. Theme Toggle — not used in current design

    // 4. Mobile Menu Toggler
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-xmark');
                }
            }
        });
    }

    // Mobile Navigation Dropdowns
    const dropdowns = document.querySelectorAll('.dropdown, .mega-dropdown, .nav-dropdown');
    dropdowns.forEach(dd => {
        const link = dd.querySelector('.nav-link');
        if (link && window.innerWidth <= 768) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                dd.classList.toggle('active');
            });
        }
    });

    // 5. Search Overlay Functionality
    const searchToggle = document.querySelector('.search-toggle');
    const searchOverlay = document.querySelector('.search-overlay');
    const searchClose = document.querySelector('.search-close');
    
    if (searchToggle && searchOverlay && searchClose) {
        searchToggle.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            searchOverlay.querySelector('.search-input')?.focus();
        });

        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
                searchOverlay.classList.remove('active');
            }
        });
    }

    // 6. FAQ Accordion Functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(q => {
        q.addEventListener('click', () => {
            const item = q.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // 7. Modals (Booking & Upload)
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modals = document.querySelectorAll('.modal');
    
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = trigger.getAttribute('data-modal');
            const targetModal = document.getElementById(modalId);
            if (targetModal) {
                targetModal.classList.add('active');
            }
        });
    });

    modals.forEach(modal => {
        const closeBtn = modal.querySelector('.modal-close');
        closeBtn?.addEventListener('click', () => {
            modal.classList.remove('active');
        });

        // Close on clicking overlay
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // 8. Stats Count-Up Animation
    const stats = document.querySelectorAll('.stat-number');
    const startCountUp = (el) => {
        const target = +el.getAttribute('data-target');
        const suffix = el.getAttribute('data-suffix') || '+';
        let count = 0;
        const speed = Math.max(target / 60, 1);
        const updateCount = () => {
            count += speed;
            if (count < target) {
                el.innerText = Math.ceil(count) + suffix;
                requestAnimationFrame(updateCount);
            } else {
                el.innerText = target + suffix;
            }
        };
        updateCount();
    };

    // Intersection Observer for counter animation
    const statsSection = document.querySelector('.stats-section');
    if (statsSection && stats.length > 0) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    stats.forEach(stat => startCountUp(stat));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // 9. Contact Form Validation and Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simple validation check
            let isValid = true;
            const inputs = contactForm.querySelectorAll('.form-control[required]');
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ef4444';
                } else {
                    input.style.borderColor = '';
                }
            });

            if (isValid) {
                // Show standard beautiful success alert without page reload
                const formGrid = contactForm.querySelector('.form-grid') || contactForm;
                const successMsg = document.createElement('div');
                successMsg.className = 'glass-card';
                successMsg.style.textAlign = 'center';
                successMsg.style.padding = '40px';
                successMsg.style.gridColumn = '1 / -1';
                successMsg.innerHTML = `
                    <i class="fa-solid fa-circle-check" style="font-size: 3.5rem; color: var(--accent-color); margin-bottom: 20px;"></i>
                    <h3 style="margin-bottom: 10px;">Message Sent Successfully!</h3>
                    <p style="color: var(--text-muted);">Thank you for contacting us. We will get back to you shortly.</p>
                `;
                
                contactForm.style.opacity = '0';
                setTimeout(() => {
                    contactForm.innerHTML = '';
                    contactForm.appendChild(successMsg);
                    contactForm.style.opacity = '1';
                }, 300);
            }
        });
    }

    // 10. Simple Testimonial Carousel
    const testSlides = document.querySelectorAll('.testimonial-slide');
    const testDots = document.querySelectorAll('.testimonial-dot');
    let currentSlide = 0;
    
    if (testSlides.length > 0) {
        const showSlide = (index) => {
            testSlides.forEach((slide, i) => {
                slide.style.display = i === index ? 'block' : 'none';
            });
            testDots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
            currentSlide = index;
        };

        // Initialize first slide
        showSlide(0);

        testDots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                showSlide(i);
            });
        });

        // Auto rotate
        setInterval(() => {
            let next = (currentSlide + 1) % testSlides.length;
            showSlide(next);
        }, 5000);
    }

    // 11. Initialize AOS Animations
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic',
            offset: 100
        });
    }
});
