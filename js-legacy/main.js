// Bugatti Chiron Clone Interactions

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

document.addEventListener("DOMContentLoaded", () => {
    // Allow browser to maintain scroll position on refresh
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'auto';
    }

    // Simple Preloader Fadeout
    const initSite = () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            gsap.to(preloader, {
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
                delay: 0.2, // Tiny delay just to ensure smooth transition
                onComplete: () => {
                    preloader.style.display = 'none';
                    document.dispatchEvent(new CustomEvent('site-loaded'));
                }
            });
        } else {
            document.dispatchEvent(new CustomEvent('site-loaded'));
        }
    };

    if (document.readyState === 'complete') {
        initSite();
    } else {
        window.addEventListener('load', initSite);
    }

    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. GSAP ScrollTrigger Integration with Lenis
    gsap.registerPlugin(ScrollTrigger);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Fullscreen Overlay Menu Interactions
    const menuIcon = document.querySelector('.menu-icon');
    const navOverlay = document.getElementById('nav-overlay');
    const overlayLinks = document.querySelectorAll('.overlay-link');

    if (menuIcon && navOverlay) {
        menuIcon.addEventListener('click', () => {
            menuIcon.classList.toggle('nav-active');
            navOverlay.classList.toggle('active');

            // Staggered fade-in of links when active
            if (navOverlay.classList.contains('active')) {
                gsap.fromTo(overlayLinks,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power2.out", delay: 0.3 }
                );
            }
        });

        // Smooth scroll to target sections via Lenis
        overlayLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');

                // Close menu
                menuIcon.classList.remove('nav-active');
                navOverlay.classList.remove('active');

                // Smooth scroll using Lenis
                lenis.scrollTo(targetId, {
                    duration: 1.5,
                    immediate: false
                });
            });

            // Interactive Background Swapping on Hover
            link.addEventListener('mouseenter', () => {
                const bgUrl = link.getAttribute('data-bg');
                const bgPreview = document.getElementById('nav-bg-preview');
                if (bgPreview && bgUrl) {
                    bgPreview.style.backgroundImage = `url(${bgUrl})`;
                    bgPreview.style.opacity = '1';
                }
            });

            link.addEventListener('mouseleave', () => {
                const bgPreview = document.getElementById('nav-bg-preview');
                if (bgPreview) {
                    bgPreview.style.opacity = '0';
                }
            });
        });
    }

    // 3. Setup Animations

    // Hero Text Reveal (Triggered once site/3D loader completes)
    document.addEventListener('site-loaded', () => {
        gsap.from(".reveal-text", {
            y: 50,
            opacity: 0,
            duration: 1.5,
            ease: "power4.out",
            stagger: 0.2,
            delay: 0.1
        });

        gsap.from(".line-separator", {
            scaleY: 0,
            transformOrigin: "top center",
            duration: 1,
            ease: "power3.inOut",
            delay: 0.4
        });

        gsap.from(".scroll-indicator", {
            opacity: 0,
            duration: 1,
            delay: 0.8
        });

        // Recalculate ScrollTrigger offsets now that the page height is final
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);
    });

    // Pin the Hero Section so the next section slides OVER it
    ScrollTrigger.create({
        trigger: ".hero-section",
        start: "top top",
        pin: true,
        pinSpacing: false // This allows the next section to slide over
    });

    // Premium Masked Line Reveal Animation
    const maskContents = document.querySelectorAll('.mask-content');
    if (maskContents.length > 0) {
        gsap.fromTo(maskContents,
            { yPercent: 120 },
            {
                yPercent: 0, // Slide up to original position
                duration: 1.2,
                stagger: 0.15, // One line after another
                ease: "power4.out", // Very premium smooth easing
                scrollTrigger: {
                    trigger: ".statement-section",
                    start: "top 30%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }

    // Image Showcase Text Animation
    const showcaseContent = document.querySelector('.showcase-content');
    if (showcaseContent) {
        gsap.fromTo(showcaseContent,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".image-showcase",
                    start: "top 75%", // Triggers as soon as the image comes into view
                    toggleActions: "play none none reverse"
                }
            }
        );
    }

    // INTERACTIVE PARTS TRACK
    const trackSection = document.querySelector('.track-section');
    if (trackSection) {
        // 1. Scrub the car ALONG THE SVG PATH
        gsap.to('.mini-car-wrapper', {
            motionPath: {
                path: "#roadPath",
                align: "#roadPath",
                alignOrigin: [0.5, 0.5],
                autoRotate: true // Rotates automatically along the path
            },
            ease: "none",
            scrollTrigger: {
                trigger: ".track-section",
                start: "top center", // Start when section hits center
                end: "bottom center", // End when section finishes
                scrub: 1.5 // Smooth catch-up scrub
            }
        });

        // 2. Reveal part nodes and draw laser lines
        const partNodes = document.querySelectorAll('.part-node');
        partNodes.forEach(node => {
            const connectLine = node.querySelector('.connect-line');

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: node,
                    start: "top 60%", // Trigger when car reaches it
                    end: "bottom 40%", // When it leaves the car area
                    toggleClass: "active", // Adds the massive glow
                    toggleActions: "play reverse play reverse"
                }
            });

            // Fade in node
            tl.fromTo(node,
                { opacity: 0, y: 50, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" }
            );

            // Shoot the laser line out
            if (connectLine) {
                tl.to(connectLine, {
                    width: "10%", // Bridges the 10% gap between dot and text panel
                    duration: 0.3,
                    ease: "power2.out"
                }, "-=0.1");
            }
        });
    }
    // Simple Left-to-Right Slide for Stats Section & Counters
    const slideRightTexts = document.querySelectorAll('.slide-right-text');

    // 3. Trigger massive headlight beams at the end of the track (hitting Section 5)
    gsap.to('.massive-beam', {
        opacity: 1,
        duration: 0.5,
        scrollTrigger: {
            trigger: ".track-section",
            start: "bottom 60%", // Activates as it touches the black strip
            toggleActions: "play reverse play reverse"
        }
    });

    const counters = document.querySelectorAll('.counter');

    gsap.from(slideRightTexts, {
        x: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".stats-section",
            start: "top 80%",
            onEnter: () => {
                // Animate counters when scrolling into view
                counters.forEach(counter => {
                    const target = parseFloat(counter.getAttribute('data-target'));
                    const decimals = counter.getAttribute('data-decimals') ? parseInt(counter.getAttribute('data-decimals')) : 0;
                    const val = { value: 0 };

                    gsap.to(val, {
                        value: target,
                        duration: 2.5,
                        ease: "power3.out",
                        onUpdate: function () {
                            if (decimals === 0) {
                                counter.innerHTML = Math.round(val.value).toLocaleString('en-US');
                            } else {
                                counter.innerHTML = val.value.toFixed(decimals);
                            }
                        }
                    });
                });
            },
            toggleActions: "play none none reverse"
        }
    });

    // 3D Magnetic Hover & Glow Effect for Stats
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element

            // Update CSS variables for the glow
            item.style.setProperty('--mouse-x', `${x}px`);
            item.style.setProperty('--mouse-y', `${y}px`);

            // Calculate 3D tilt (max 15 degrees)
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;

            gsap.to(item, {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.4,
                ease: "power2.out",
                transformPerspective: 1000
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                rotateX: 0,
                rotateY: 0,
                duration: 1.2,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });

    // Image Showcase Reveal Sequence
    gsap.fromTo(".showcase-img-wrapper",
        { clipPath: "inset(0 0 100% 0)" }, // Hidden at top
        {
            clipPath: "inset(0 0 0% 0)", // Revealed fully
            duration: 1.5,
            ease: "power4.inOut",
            scrollTrigger: {
                trigger: ".image-showcase",
                start: "top 60%", // Triggers when section is 60% in view
            }
        }
    );

    gsap.fromTo(".showcase-text",
        { y: 100, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            stagger: 0.3,
            ease: "none",
            scrollTrigger: {
                trigger: ".image-showcase",
                start: "top 40%", // Triggers later than the image
                end: "center center",
                scrub: 1 // Tied directly to scrollbar
            }
        }
    );

    // Image Reveals for split sections
    const revealImages = document.querySelectorAll('.reveal-img');
    revealImages.forEach(img => {
        gsap.to(img, {
            scale: 1,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: img,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    });
    // Fade Up Text scroll trigger
    const fadeUpTexts = document.querySelectorAll('.fade-up-text');
    fadeUpTexts.forEach(text => {
        gsap.fromTo(text,
            { y: 40, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: text,
                    start: "top 70%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Header effect (hide/show on scroll or add background)
    let lastScroll = 0;
    const header = document.querySelector('.bugatti-header');

    lenis.on('scroll', (e) => {
        const currentScroll = e.animatedScroll;
        if (currentScroll > 50) {
            header.style.background = 'rgba(0,0,0,0.9)';
        } else {
            header.style.background = 'linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0))';
        }
        lastScroll = currentScroll;
    });
});
