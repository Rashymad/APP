document.addEventListener('DOMContentLoaded', function () {

    // --- LOCOMOTIVE SCROLL & GSAP ---
    gsap.registerPlugin(ScrollTrigger);

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("[data-scroll-container]"),
        smooth: true,
        lerp: 0.05,
    });

    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy("[data-scroll-container]", {
        scrollTop(value) {
            return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
        },
        pinType: document.querySelector("[data-scroll-container]").style.transform ? "transform" : "fixed"
    });

    // --- GSAP ANIMATIONS ---
    // Reveal Up Animation
    gsap.utils.toArray('.reveal-up').forEach(elem => {
        gsap.fromTo(elem, {y: 100, autoAlpha: 0}, {
            y: 0,
            autoAlpha: 1,
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
                trigger: elem,
                scroller: "[data-scroll-container]",
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // --- SWIPER INITIALIZATION ---
    if (document.querySelector('.portfolio-swiper')) {
        var portfolioSwiper = new Swiper('.portfolio-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                640: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 3, spaceBetween: 40 },
                1024: { slidesPerView: 4, spaceBetween: 50 },
            }
        });
    }

    if (document.querySelector('.testimonials-swiper')) {
        var testimonialsSwiper = new Swiper('.testimonials-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
        });
    }

    // --- ISOTOPE INITIALIZATION ---
    if (document.querySelector('.grid')) {
        var iso = new Isotope( '.grid', {
            itemSelector: '.grid-item',
            layoutMode: 'masonry'
        });

        var filterButtons = document.querySelectorAll('.filter-button');
        filterButtons.forEach(function(button) {
            button.addEventListener('click', function() {
                filterButtons.forEach(function(btn) {
                    btn.classList.remove('bg-electric-blue', 'text-white');
                    btn.classList.add('bg-gray-200', 'text-charcoal');
                });
                this.classList.add('bg-electric-blue', 'text-white');
                this.classList.remove('bg-gray-200', 'text-charcoal');

                var filterValue = this.getAttribute('data-filter');
                iso.arrange({ filter: filterValue });
            });
        });
    }

    // Refresh ScrollTrigger and update LocomotiveScroll
    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();

    // Page Transition
    window.addEventListener('beforeunload', function() {
        document.body.classList.add('fade-out');
    });
});
