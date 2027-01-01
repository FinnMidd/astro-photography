import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Runs only when motion is welcome, and reverts itself if that changes.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.utils.toArray<HTMLElement>('.reveal-image').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top bottom-=100',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: (i % 3) * 0.1,
            ease: 'power3.out',
        });
    });

    const aboutImage = document.querySelector('[data-parallax]');

    if (aboutImage) {
        gsap.to(aboutImage, {
            scrollTrigger: {
                trigger: aboutImage.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
            },
            y: -50,
            ease: 'none',
        });
    }
});

document.addEventListener('gallery:filtered', () => ScrollTrigger.refresh());
