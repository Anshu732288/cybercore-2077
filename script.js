/**
 * CYBERCORE 2077 - CLIENT INTERACTION LAYER CODE
 * Pure Vanilla JavaScript Framework Built for Ultra Performance Processing
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. NEON CUSTOM CURSOR ENGINE
    const cursor = document.querySelector(".custom-cursor");
    const glow = document.querySelector(".cursor-glow");
    
    document.addEventListener("mousemove", (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
        
        // Slight structural delay lag for tracking aesthetic effect
        setTimeout(() => {
            glow.style.left = `${e.clientX}px`;
            glow.style.top = `${e.clientY}px`;
        }, 50);
    });

    document.addEventListener("mousedown", () => {
        cursor.style.transform = "translate(-50%, -50%) scale(0.6)";
        glow.style.transform = "translate(-50%, -50%) scale(1.4)";
    });

    document.addEventListener("mouseup", () => {
        cursor.style.transform = "translate(-50%, -50%) scale(1)";
        glow.style.transform = "translate(-50%, -50%) scale(1)";
    });


    // 2. STICKY TOP NAVBAR & SCROLL PROGRESS TELEMETRY
    const navbar = document.getElementById("navbar");
    const scrollBar = document.getElementById("scrollProgress");
    
    window.addEventListener("scroll", () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        scrollBar.style.width = `${scrolled}%`;
        
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });


    // 3. RESPONSIVE MOBILE OVERLAY HAMBURGER TOGGLE MENU
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    const toggleMenu = () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    };

    hamburger.addEventListener("click", toggleMenu);
    navLinks.forEach(link => link.addEventListener("click", () => {
        if(navMenu.classList.contains("active")) toggleMenu();
    }));


    // 4. HERO CINEMATIC TEXT TYPING ENGINE
    const typingElement = document.getElementById("typingEffect");
    const phrases = ["cybernetic matrix evolution.", "AI-powered physical transcendency.", "quantum neural interface layer."];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    const runTypingLoop = () => {
        const currentText = phrases[phraseIdx];
        
        if (!isDeleting) {
            typingElement.textContent = currentText.substring(0, charIdx + 1);
            charIdx++;
            
            if (charIdx === currentText.length) {
                isDeleting = true;
                setTimeout(runTypingLoop, 2000); // Wait on complete phrase
                return;
            }
        } else {
            typingElement.textContent = currentText.substring(0, charIdx - 1);
            charIdx--;
            
            if (charIdx === 0) {
                isDeleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
            }
        }
        
        setTimeout(runTypingLoop, isDeleting ? 40 : 80);
    };
    
    runTypingLoop();


    // 5. PARALLAX DESKTOP VISUAL EFFECTS MOUSE INTERPRETATION
    const parallaxEl = document.querySelector(".parallax-element");
    if(parallaxEl) {
        document.addEventListener("mousemove", (e) => {
            const speed = parallaxEl.getAttribute("data-speed") || 2;
            const x = (window.innerWidth - e.clientX * speed) / 100;
            const y = (window.innerHeight - e.clientY * speed) / 100;
            parallaxEl.style.transform = `translateX(${x}px) translateY(${y}px)`;
        });
    }


    // 6. SCROLL REVEAL OBSERVER INTERSECTION MODULE
    const revealOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                
                // Specific structural hook to fire children counters or progress timelines
                if (entry.target.classList.contains("tech-section")) triggerProgressBars();
                if (entry.target.classList.contains("stats-section")) triggerNumericCounters();
                
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // Track targets onto monitor array
    const targets = document.querySelectorAll(".scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .tech-section, .stats-section");
    targets.forEach(t => revealObserver.observe(t));


    // 7. DIAGNOSTICS PROGRESS LINE REWRITE LOOPS
    const triggerProgressBars = () => {
        const progressFills = document.querySelectorAll(".progress-fill");
        progressFills.forEach(fill => {
            const targetWidth = fill.getAttribute("data-width");
            fill.style.width = targetWidth;
        });
    };


    // 8. QUANTUM PERFORMANCE COUNTER MATH PROCESSING INTERPOLATION
    const triggerNumericCounters = () => {
        const counters = document.querySelectorAll(".stat-number");
        
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute("data-target"));
            const suffix = counter.getAttribute("data-suffix") || "";
            const isFloat = counter.getAttribute("data-target").includes(".");
            const duration = 2000; // Complete metrics tick within 2 seconds
            const startTime = performance.now();
            
            const runTick = (currentTime) => {
                const elapsedTime = currentTime - startTime;
                const progress = Math.min(elapsedTime / duration, 1);
                
                // Easing calculation function
                const easeOutQuad = (x) => x * (2 - x);
                const currentVal = easeOutQuad(progress) * target;
                
                if (isFloat) {
                    counter.textContent = currentVal.toFixed(2) + suffix;
                } else {
                    counter.textContent = Math.floor(currentVal).toLocaleString() + suffix;
                }
                
                if (progress < 1) {
                    requestAnimationFrame(runTick);
                } else {
                    counter.textContent = target.toLocaleString() + suffix;
                }
            };
            
            requestAnimationFrame(runTick);
        });
    };


    // 9. HIGHLY INTERACTIVE ACCORDION ELEMENT HOOKS
    const faqTriggers = document.querySelectorAll(".faq-trigger");
    faqTriggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const parent = trigger.parentElement;
            parent.classList.toggle("active");
            
            // Collapse alternate nodes to behave like an official framework terminal dashboard
            faqTriggers.forEach(otherTrigger => {
                if(otherTrigger !== trigger) {
                    otherTrigger.parentElement.classList.remove("active");
                }
            });
        });
    });


    // 10. SYSTEM NAVIGATION TRACKING MAP HIGHLIGHT CONTROLLER
    const sections = document.querySelectorAll("section[id]");
    window.addEventListener("scroll", () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute("id");
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add("active");
            } else {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove("active");
            }
        });
    });


    // 11. GLOBAL BUTTON RIPPLE OSCILLATION INJECTIONS
    const rippleTriggers = document.querySelectorAll(".ripple-trigger, .btn-cyber-primary, .btn-cyber-secondary");
    rippleTriggers.forEach(btn => {
        btn.addEventListener("click", function(e) {
            let x = e.clientX - e.target.getBoundingClientRect().left;
            let y = e.clientY - e.target.getBoundingClientRect().top;
            
            let ripple = document.createElement("span");
            ripple.style.position = "absolute";
            ripple.style.background = "rgba(255, 255, 255, 0.25)";
            ripple.style.width = "100px";
            ripple.style.height = "100px";
            ripple.style.borderRadius = "50%";
            ripple.style.top = `${y}px`;
            ripple.style.left = `${x}px`;
            ripple.style.transform = "translate(-50%, -50%) scale(0)";
            ripple.style.animation = "rippleAnim 0.6s linear";
            ripple.style.pointerEvents = "none";
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Inject keyframe structure natively directly inside operational space script runtime
    const styleSheet = document.styleSheets[0];
    styleSheet.insertRule(`@keyframes rippleAnim { to { transform: translate(-50%, -50%) scale(4); opacity: 0; } }`, styleSheet.cssRules.length);


    // 12. TERMINAL RETURN TOP RESET AXIS LOOP
    const backToTopBtn = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
        if(window.scrollY > 800) {
            backToTopBtn.style.opacity = "1";
        } else {
            backToTopBtn.style.opacity = "0";
        }
    });
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});