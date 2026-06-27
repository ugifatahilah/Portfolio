document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // HERO
    gsap.fromTo(
        ".hero-content > *",
        { y: 35, autoAlpha: 0 },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.15,
            clearProps: "transform,opacity,visibility"
        }
    );

    // NAVBAR
    gsap.fromTo(
        ".navbar",
        { y: 20, autoAlpha: 0 },
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            delay: 0.5,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility"
        }
    );

    // SECTION HEADER
    gsap.utils.toArray(".story-header, .works-header, .experience-header, .contact-content").forEach((el) => {
        gsap.fromTo(
            el,
            { y: 45, autoAlpha: 0 },
            {
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    once: true
                },
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility"
            }
        );
    });

    // STORY ITEMS
    gsap.utils.toArray(".story-item").forEach((item, index) => {
        gsap.fromTo(
            item,
            { y: 35, autoAlpha: 0 },
            {
                scrollTrigger: {
                    trigger: item,
                    start: "top 90%",
                    once: true
                },
                y: 0,
                autoAlpha: 1,
                duration: 0.75,
                delay: index * 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility"
            }
        );
    });

    // WORK ITEMS
    gsap.utils.toArray(".work-item").forEach((item) => {
        gsap.fromTo(
            item,
            { y: 45, autoAlpha: 0 },
            {
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    once: true
                },
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility"
            }
        );
    });

    // EXPERIENCE ITEMS
    gsap.utils.toArray(".experience-item").forEach((item) => {
        gsap.fromTo(
            item,
            { y: 40, autoAlpha: 0 },
            {
                scrollTrigger: {
                    trigger: item,
                    start: "top 90%",
                    once: true
                },
                y: 0,
                autoAlpha: 1,
                duration: 0.8,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility"
            }
        );
    });

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".lightbox-close");

document.querySelectorAll(".work-link").forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        const img = link.dataset.img;

        lightboxImg.src = img;
        lightbox.classList.add("show");
    });
});

closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove("show");
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        lightbox.classList.remove("show");
    }
});