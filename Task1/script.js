/* ==========================================================================
   CHRONO LANDING - INTERACTIVE JAVASCRIPT LOGIC
   SkillCraft Technology Internship Task 1
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. STICKY NAVBAR & PROGRESS BAR
       ========================================== */
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    const handleScroll = () => {
        const scrollY = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Sticky Header State
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll Progress Bar
        if (totalHeight > 0) {
            const progress = (scrollY / totalHeight) * 100;
            scrollProgress.style.width = `${progress}%`;
        } else {
            scrollProgress.style.width = '0%';
        }

        // Back To Top Visibility
        if (scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial run on mount

    // Back to Top trigger
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==========================================
       2. LIGHT / DARK THEME TOGGLE
       ========================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;
    const body = document.body;

    // Check localStorage or default to dark (no light class)
    const savedTheme = localStorage.getItem('chrono-theme') || 'dark';
    
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        if (themeIcon) {
            themeIcon.className = 'fa-solid fa-sun';
        }
    } else {
        body.classList.remove('light-theme');
        if (themeIcon) {
            themeIcon.className = 'fa-solid fa-moon';
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            const isLight = body.classList.contains('light-theme');
            
            // Save settings
            localStorage.setItem('chrono-theme', isLight ? 'light' : 'dark');
            
            // Swap icon
            if (themeIcon) {
                themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
            }
        });
    }

    /* ==========================================
       3. MOBILE NAVIGATION HAMBURGER DRAWER
       ========================================== */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close drawer when link clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================
       4. HERO TYPING EFFECT
       ========================================== */
    const typingTextElement = document.getElementById('typing-text');
    const phrases = ["SaaS Pipelines.", "Dynamic Interfaces.", "Agile Workspaces.", "High Performance."];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const runTypingEffect = () => {
        if (!typingTextElement) return;

        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            // Delete character
            typingTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deletion
        } else {
            // Add character
            typingTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Natural typing speed
        }

        // State machine checks
        if (!isDeleting && charIndex === currentPhrase.length) {
            // Pause at complete phrase
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Move to next phrase
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Pause before typing next phrase
        }

        setTimeout(runTypingEffect, typingSpeed);
    };

    if (typingTextElement) {
        runTypingEffect();
    }

    /* ==========================================
       5. SCROLL REVEAL OBSERVER
       ========================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Stop observing once revealed to maintain state
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            root: null, // viewport
            threshold: 0.15, // trigger when 15% is visible
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(element => element.classList.add('active'));
    }

    /* ==========================================
       6. ACTIVE NAVIGATION OBSERVER
       ========================================== */
    const sections = document.querySelectorAll('section[id]');
    
    if ('IntersectionObserver' in window) {
        const activeNavObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    
                    navLinks.forEach(link => {
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        }, {
            root: null,
            threshold: 0.5, // trigger when 50% is inside view
            rootMargin: '-80px 0px -30% 0px' // adjust for nav bar height
        });

        sections.forEach(section => {
            activeNavObserver.observe(section);
        });
    }

    /* ==========================================
       7. STATS ANIMATED COUNTERS
       ========================================== */
    const statsNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    const animateCounters = () => {
        statsNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds animation
            const startTime = performance.now();
            
            const updateCount = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                
                const currentCount = Math.floor(easeProgress * target);
                
                // Append standard suffix symbols
                if (target === 99) {
                    stat.textContent = `${currentCount}%`;
                } else if (target === 450) {
                    stat.textContent = `${currentCount}+`;
                } else {
                    stat.textContent = currentCount;
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    if (target === 99) {
                        stat.textContent = `${target}%`;
                    } else if (target === 450) {
                        stat.textContent = `${target}+`;
                    } else {
                        stat.textContent = target;
                    }
                }
            };
            
            requestAnimationFrame(updateCount);
        });
    };

    if ('IntersectionObserver' in window && statsNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                    countersAnimated = true;
                    statsObserver.disconnect(); // Only run once
                }
            });
        }, { threshold: 0.5 });

        // Observe the parent container
        const statsContainer = document.querySelector('.stats-container');
        if (statsContainer) {
            statsObserver.observe(statsContainer);
        }
    } else {
        // Fallback
        animateCounters();
    }

    /* ==========================================
       8. TESTIMONIALS SLIDER CAROUSEL
       ========================================== */
    const track = document.getElementById('testimonial-track');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const dotsContainer = document.getElementById('slider-dots');
    
    if (track) {
        const cards = Array.from(track.children);
        let currentIndex = 0;

        // Clear existing dots and build them dynamically
        if (dotsContainer) {
            dotsContainer.innerHTML = '';
            cards.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.className = `dot ${index === 0 ? 'active' : ''}`;
                dot.setAttribute('data-slide', index);
                dotsContainer.appendChild(dot);
                
                dot.addEventListener('click', () => {
                    goToSlide(index);
                });
            });
        }

        const goToSlide = (index) => {
            if (index < 0 || index >= cards.length) return;
            
            currentIndex = index;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            // Update Active Dot states
            const dots = dotsContainer ? dotsContainer.querySelectorAll('.dot') : [];
            dots.forEach((dot, idx) => {
                if (idx === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        };

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                let prevIdx = currentIndex - 1;
                if (prevIdx < 0) prevIdx = cards.length - 1; // loop back
                goToSlide(prevIdx);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                let nextIdx = (currentIndex + 1) % cards.length;
                goToSlide(nextIdx);
            });
        }

        // Auto slide every 8 seconds
        let autoSlideTimer = setInterval(() => {
            let nextIdx = (currentIndex + 1) % cards.length;
            goToSlide(nextIdx);
        }, 8000);

        // Pause timer on slider hover
        const sliderElement = document.querySelector('.testimonial-slider');
        if (sliderElement) {
            sliderElement.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
            sliderElement.addEventListener('mouseleave', () => {
                autoSlideTimer = setInterval(() => {
                    let nextIdx = (currentIndex + 1) % cards.length;
                    goToSlide(nextIdx);
                }, 8000);
            });
        }
    }

    /* ==========================================
       9. CONTACT FORM VALIDATION & SUCCESS SUBMISSION
       ========================================== */
    const form = document.getElementById('contact-form');
    const successOverlay = document.getElementById('form-success');
    const successCloseBtn = document.getElementById('success-close-btn');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isFormValid = true;

            // Fields to validate
            const fields = [
                {
                    id: 'name',
                    errorId: 'name-error',
                    validate: (value) => value.trim().length > 0
                },
                {
                    id: 'email',
                    errorId: 'email-error',
                    validate: (value) => {
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        return emailRegex.test(value.trim());
                    }
                },
                {
                    id: 'subject',
                    errorId: 'subject-error',
                    validate: (value) => value.trim().length > 0
                },
                {
                    id: 'message',
                    errorId: 'message-error',
                    validate: (value) => value.trim().length >= 15
                }
            ];

            // Run Validation Check
            fields.forEach(field => {
                const element = document.getElementById(field.id);
                const errorElement = document.getElementById(field.errorId);
                const formGroup = element ? element.closest('.form-group') : null;

                if (element && errorElement && formGroup) {
                    const isValid = field.validate(element.value);
                    
                    if (!isValid) {
                        formGroup.classList.add('invalid');
                        isFormValid = false;
                    } else {
                        formGroup.classList.remove('invalid');
                    }
                }
            });

            if (isFormValid) {
                // Show loading state on button
                const submitBtn = form.querySelector('.submit-btn');
                const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
                
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = `
                        <i class="fa-solid fa-spinner fa-spin"></i>
                        <span>Sending Message...</span>
                    `;
                }

                // Simulate brief server delay for production feel
                setTimeout(() => {
                    if (successOverlay) {
                        successOverlay.classList.add('active');
                    }
                    form.reset();
                    
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnHtml;
                    }
                }, 1200);
            }
        });

        // Close Success Panel
        if (successCloseBtn && successOverlay) {
            successCloseBtn.addEventListener('click', () => {
                successOverlay.classList.remove('active');
            });
        }

        // Live reset on key typing/interaction
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                const formGroup = input.closest('.form-group');
                if (formGroup && formGroup.classList.contains('invalid')) {
                    formGroup.classList.remove('invalid');
                }
            });
        });
    }

    /* ==========================================
       10. SMOOTH SCROLL BEHAVIOR FOR NAV LINKS
       ========================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                if (mobileToggle) {
                    mobileToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                }

                const offsetPosition = targetElement.getBoundingClientRect().top + window.scrollY - 70; // Header height offset
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==========================================
       11. PARALLAX FLOATING GRAPHICS MOVEMENT
       ========================================== */
    window.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 50;
        const y = (window.innerHeight / 2 - e.clientY) / 50;

        // Move blobs slightly
        const blob1 = document.querySelector('.blob-1');
        const blob2 = document.querySelector('.blob-2');
        const blob3 = document.querySelector('.blob-3');

        if (blob1) blob1.style.transform = `translate(${x}px, ${y}px)`;
        if (blob2) blob2.style.transform = `translate(${-x}px, ${-y}px)`;
        if (blob3) blob3.style.transform = `translate(${x * 0.5}px, ${-y * 0.5}px)`;
    }, { passive: true });

});
