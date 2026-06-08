

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init on load


    // --- 2. Mobile Menu Toggle ---
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Create overlay element for mobile menu
    const overlay = document.createElement('div');
    overlay.classList.add('nav-menu-overlay');
    document.body.appendChild(overlay);

    const openMenu = () => {
        navMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        navbar.classList.add('scrolled');
        navbar.classList.add('menu-open');
        navToggle.querySelector('iconify-icon').setAttribute('icon', 'tabler:x');
    };

    const closeMenu = () => {
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        navbar.classList.remove('menu-open');
        navToggle.querySelector('iconify-icon').setAttribute('icon', 'tabler:menu-deep');
        // Restore navbar state based on scroll position
        if (window.scrollY <= 50) {
            navbar.classList.remove('scrolled');
        }
    };

    navToggle.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu when clicking overlay
    overlay.addEventListener('click', closeMenu);

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();

            // Set active class
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });


    // --- 3. Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();

                // Calculate offset for fixed navbar
                const navHeight = navbar.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // --- 4. Hero Slider Logic ---
    const heroPictures = document.querySelectorAll('.hero-picture');
    const heroContents = document.querySelectorAll('.hero-content');
    const sliderDots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const slideInterval = 5000;
    let sliderTimer;

    const goToSlide = (index) => {
        // Remove active class from all
        heroPictures.forEach(v => v.classList.remove('active'));
        heroContents.forEach(c => c.classList.remove('active'));
        sliderDots.forEach(d => d.classList.remove('active'));

        // Add active class to target
        heroPictures[index].classList.add('active');
        heroContents[index].classList.add('active');
        sliderDots[index].classList.add('active');

        currentSlide = index;
    };

    const nextSlide = () => {
        let next = currentSlide + 1;
        if (next >= heroPictures.length) next = 0;
        goToSlide(next);
    };

    // Initialize timer
    const startSlider = () => {
        clearInterval(sliderTimer);
        sliderTimer = setInterval(nextSlide, slideInterval);
    };

    // Dot click handlers
    sliderDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            startSlider(); // reset timer
        });
    });

    startSlider();


    // --- 5. Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                // Add delay if specified via custom property in inline style
                const delay = entry.target.style.getPropertyValue('--delay');
                if (delay) {
                    entry.target.style.transitionDelay = delay;
                }

                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // --- 6. Programs Slider (Infinite Loop) ---
    const programSlider = document.getElementById('programSlider');
    const btnPrev = document.getElementById('programPrev');
    const btnNext = document.getElementById('programNext');

    if (programSlider && btnPrev && btnNext) {
        let isTransitioning = false;

        const slideNext = () => {
            if (isTransitioning) return;
            isTransitioning = true;

            const itemWidth = programSlider.querySelector('.rz-program-item').offsetWidth;
            const gap = 32; // 2rem gap

            programSlider.style.transition = 'transform 0.5s ease-in-out';
            programSlider.style.transform = `translateX(-${itemWidth + gap}px)`;

            setTimeout(() => {
                programSlider.style.transition = 'none';
                programSlider.appendChild(programSlider.firstElementChild);
                programSlider.style.transform = 'translateX(0)';
                isTransitioning = false;
            }, 500);
        };

        const slidePrev = () => {
            if (isTransitioning) return;
            isTransitioning = true;

            const itemWidth = programSlider.querySelector('.rz-program-item').offsetWidth;
            const gap = 32;

            // Move last item to front instantly
            programSlider.style.transition = 'none';
            programSlider.prepend(programSlider.lastElementChild);
            // Offset it so it looks like it hasn't moved yet
            programSlider.style.transform = `translateX(-${itemWidth + gap}px)`;

            // Force browser reflow
            void programSlider.offsetWidth;

            // Animate it sliding into view
            programSlider.style.transition = 'transform 0.5s ease-in-out';
            programSlider.style.transform = 'translateX(0)';

            setTimeout(() => {
                isTransitioning = false;
            }, 500);
        };

        btnNext.addEventListener('click', slideNext);
        btnPrev.addEventListener('click', slidePrev);

        // Auto play every 4 seconds
        let autoPlayInterval = setInterval(slideNext, 2000);

        // Pause on hover
        const sliderWrapper = document.querySelector('.slider-wrapper');
        if (sliderWrapper) {
            sliderWrapper.addEventListener('mouseenter', () => {
                clearInterval(autoPlayInterval);
            });
            sliderWrapper.addEventListener('mouseleave', () => {
                autoPlayInterval = setInterval(slideNext, 2000);
            });
        }
    }

});
