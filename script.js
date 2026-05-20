document.addEventListener("DOMContentLoaded", () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initial Load Animation (Home Section)
    initHomeAnimations();

    // ==========================================================================
    // SPA Routing Logic
    // ==========================================================================
    const navLinks = document.querySelectorAll(".nav-links a[data-target], .logo[data-target]");
    const sections = document.querySelectorAll(".page-section");

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("data-target");
            
            // Update Active Nav Link
            document.querySelectorAll(".nav-links a").forEach(nav => nav.classList.remove("active"));
            if (link.classList.contains('logo')) {
                document.querySelector(`.nav-links a[data-target="home"]`).classList.add("active");
            } else {
                link.classList.add("active");
            }

            // If already on target, do nothing
            const currentSection = document.querySelector(".page-section.active");
            if (currentSection && currentSection.id === targetId) return;

            // Transition Animation
            const targetSection = document.getElementById(targetId);
            
            // Fade out current
            gsap.to(currentSection, {
                opacity: 0,
                duration: 0.4,
                onComplete: () => {
                    currentSection.classList.remove("active");
                    
                    // Show target
                    targetSection.classList.add("active");
                    gsap.fromTo(targetSection, 
                        { opacity: 0, y: 20 },
                        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
                    );

                    // Re-initialize animations based on section
                    if (targetId === "home") {
                        initHomeAnimations();
                    } else if (targetId === "gallery") {
                        initGalleryAnimations();
                    } else if (targetId === "game") {
                        initGameAnimations();
                    }
                    
                    // Scroll to top
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        });
    });

    // ==========================================================================
    // GSAP Animations
    // ==========================================================================
    
    function initHomeAnimations() {
        // Hero Section Stagger Animation
        const tl = gsap.timeline();
        
        tl.fromTo(".hero-bg", 
            { scale: 1.1 },
            { scale: 1, duration: 1.5, ease: "power2.out" }
        )
        .fromTo(".greeting", 
            { opacity: 0, y: 20 }, 
            { opacity: 1, y: 0, duration: 0.6 }, 
            "-=1.0"
        )
        .fromTo(".main-title", 
            { opacity: 0, y: 20 }, 
            { opacity: 1, y: 0, duration: 0.6 }, 
            "-=0.4"
        )
        .fromTo(".subtitle", 
            { opacity: 0, y: 20 }, 
            { opacity: 1, y: 0, duration: 0.6 }, 
            "-=0.4"
        );

        // About Card Animation (ScrollTrigger)
        gsap.fromTo(".about-card",
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: ".about-card",
                    start: "top 85%", // Trigger when top of card is 85% down viewport
                    toggleActions: "play none none reverse"
                }
            }
        );

        // Hobbies Badge Stagger Animation
        gsap.fromTo(".hobby-badge",
            { opacity: 0, scale: 0.8 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                stagger: 0.1,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: ".hobbies-grid",
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }

    function initGalleryAnimations() {
        // Clear previous ScrollTriggers to avoid duplicates
        ScrollTrigger.getAll().forEach(trigger => {
            // only kill gallery triggers if we marked them (for complex setups), but here killing all and recreating is fine since we re-init home on switch too. 
            // Better approach: just animate them once they enter.
        });
        ScrollTrigger.refresh();

        // Gallery Title
        gsap.fromTo("#gallery .section-title", 
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.2 }
        );

        // Gallery Photos Stagger on scroll
        const photos = gsap.utils.toArray(".photo-item");
        photos.forEach((photo, i) => {
            gsap.fromTo(photo,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: photo,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });
    }

    function initGameAnimations() {
        // Game Title
        gsap.fromTo("#game .section-title", 
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.2 }
        );

        // Game Cards Stagger
        gsap.fromTo(".game-card",
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.15,
                ease: "power2.out",
                delay: 0.4
            }
        );
    }

    // Interactive Hover on Logo
    const logo = document.querySelector(".logo");
    logo.addEventListener("mouseenter", () => {
        gsap.to(".logo span", { color: "#ec4899", duration: 0.3 });
    });
    logo.addEventListener("mouseleave", () => {
        gsap.to(".logo span", { color: "#6366f1", duration: 0.3 });
    });
});
