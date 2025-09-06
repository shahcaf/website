// Load GSAP with ScrollTrigger
const gsapScript = document.createElement('script');
gsapScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.4/gsap.min.js';
gsapScript.onload = () => {
    const scrollScript = document.createElement('script');
    scrollScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.4/ScrollTrigger.min.js';
    scrollScript.onload = () => {
        // Initialize GSAP and ScrollTrigger
        gsap.registerPlugin(ScrollTrigger);
        initAnimations();
    };
    document.head.appendChild(scrollScript);
};
document.head.appendChild(gsapScript);

// Fallback in case GSAP takes time to load
setTimeout(initAnimations, 1000);

// Mobile menu elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li a');

function initAnimations() {
    // Check if GSAP is loaded
    if (typeof gsap === 'undefined') {
        console.error('GSAP not loaded yet');
        return;
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            gsap.to('nav', {
                padding: '0.8rem 0',
                background: 'rgba(13, 29, 49, 0.98)',
                duration: 0.3,
                ease: 'power2.out'
            });
        } else {
            gsap.to('nav', {
                padding: '1.2rem 0',
                background: 'rgba(13, 29, 49, 0.95)',
                duration: 0.3,
                ease: 'power2.out'
            });
        }
    });
    
    // Hero section animations
    const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    heroTimeline
        .from('.hero h1', { 
            y: 50, 
            opacity: 0, 
            duration: 1,
            ease: 'back.out(1.7)'
        })
        .from('.hero .tagline', { 
            y: 30, 
            opacity: 0, 
            duration: 0.8 
        }, '-=0.4')
        .from('.hero .intro', { 
            y: 30, 
            opacity: 0, 
            duration: 0.8 
        }, '-=0.3')
        .from('.hero .cta-button', { 
            y: 20, 
            opacity: 0, 
            duration: 0.6,
            ease: 'back.out(1.7)'
        }, '-=0.3');

    // Feature cards animation
    gsap.utils.toArray('.feature').forEach((feature, i) => {
        gsap.from(feature, {
            scrollTrigger: {
                trigger: feature,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.15,
            ease: 'back.out(1.2)'
        });
    });

    // Section headers animation
    gsap.utils.toArray('h2').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            scale: 0.8,
            opacity: 0,
            duration: 0.8,
            ease: 'back.out(1.7)'
        });
    });

    // Connect buttons animation
    gsap.utils.toArray('.connect-button').forEach((btn, i) => {
        gsap.from(btn, {
            scrollTrigger: {
                trigger: btn,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.15,
            ease: 'back.out(1.7)'
        });
    });

    // Add hover effect to buttons
    const allButtons = document.querySelectorAll('a, button');
    allButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            gsap.to(this, { 
                scale: 1.05, 
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        btn.addEventListener('mouseleave', function() {
            gsap.to(this, { 
                scale: 1, 
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });

    // Mobile menu toggle with GSAP
    let menuOpen = false;
    const menuTimeline = gsap.timeline({ paused: true, reversed: true });

    // Set initial state
    gsap.set(navLinks, { x: '100%' });
    gsap.set(navLinksItems, { x: '50px', opacity: 0 });

    // Create animation timeline
    menuTimeline
        .to(navLinks, { 
            x: '0%', 
            duration: 0.5, 
            ease: 'power3.inOut' 
        })
        .to(navLinksItems, { 
            x: '0',
            opacity: 1,
            duration: 0.4,
            stagger: 0.1,
            ease: 'power3.out'
        }, '-=0.3');

    hamburger.addEventListener('click', () => {
        menuOpen = !menuOpen;
        
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
            menuTimeline.play();
        } else {
            document.body.style.overflow = '';
            menuTimeline.reverse();
        }
        
        // Hamburger animation
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a nav link
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            menuOpen = false;
            document.body.style.overflow = '';
            menuTimeline.reverse();
            hamburger.classList.remove('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#!') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                if (menuOpen) {
                    menuOpen = false;
                    document.body.style.overflow = '';
                    menuTimeline.reverse();
                    hamburger.classList.remove('active');
                }
                
                gsap.to(window, {
                    scrollTo: {
                        y: targetElement.offsetTop - 80,
                        autoKill: false
                    },
                    duration: 1,
                    ease: 'power2.inOut'
                });
            }
        });
    });

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 30;
            const y = (window.innerHeight / 2 - e.pageY) / 30;
            
            gsap.to('.hero .container', {
                x: x,
                y: y,
                duration: 1,
                ease: 'power1.out'
            });
        });
    }

    // Add ripple effect to buttons
    const clickButtons = document.querySelectorAll('.cta-button, .connect-button');
    clickButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Remove any existing ripples
            const existingRipple = this.querySelector('.ripple');
            if (existingRipple) {
                existingRipple.remove();
            }
            
            // Create ripple element
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            // Get position
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            
            // Set ripple size and position
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size/2}px`;
            ripple.style.top = `${e.clientY - rect.top - size/2}px`;
            
            // Add ripple to button
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 1000);
        });
    });
