// Wait for DOM to load before initializing
document.addEventListener('DOMContentLoaded', () => {
    // Initialize loader
    initLoader();
    
    // Initialize GSAP and ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    
    // Initialize all components
    initCursorEffect();
    initNavigation();
    initScrollAnimations();
    initParticles();
    initTestimonialSlider();
    initContactForm();
    initThemeToggle();
    initCopyToClipboard();
});

// Loader Animation
function initLoader() {
    const loader = document.querySelector('.loader');
    const loaderText = document.querySelector('.loader-text');
    
    // Text animation
    gsap.from(loaderText, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power2.out'
    });
    
    // Hide loader after animation completes
    setTimeout(() => {
        gsap.to(loader, {
            opacity: 0,
            duration: 0.8,
            onComplete: () => {
                loader.style.display = 'none';
                document.body.style.overflow = 'auto';
                
                // Start page animations after loader is gone
                animateHeroSection();
            }
        });
    }, 2500);
}

// Custom Cursor Effect
function initCursorEffect() {
    const cursorOuter = document.querySelector('.cursor-outer');
    const cursorInner = document.querySelector('.cursor-inner');
    
    // Cursor show/hide based on mouse movement
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursorOuter, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3,
            ease: 'power2.out'
        });
        
        gsap.to(cursorInner, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
    });
    
    // Cursor hover effect for links, buttons, and interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .tech-icon, .theme-toggle, .dot, .testimonial-arrow, .project-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorOuter.classList.add('cursor-hover-grow');
            cursorInner.style.transform = 'translate(-50%, -50%) scale(0.5)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursorOuter.classList.remove('cursor-hover-grow');
            cursorInner.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
}

// Navigation and Mobile Menu
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            
            // Close mobile menu if open
            if (mobileMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 100,
                behavior: 'smooth'
            });
        });
    });
}

// Hero Section Animation
function animateHeroSection() {
    // Animation already handled in CSS for simplicity
    // Additional animations can be added here if needed
}

// Scroll Animations with GSAP
function initScrollAnimations() {
    // About section animations
    gsap.from('.about-image-wrapper', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%'
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    // Tech icons staggered animation
    gsap.from('.tech-icon', {
        scrollTrigger: {
            trigger: '.tech-stack',
            start: 'top 90%'
        },
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: 'back.out(1.7)'
    });
    
    // Project cards staggered animation
    gsap.from('.project-card', {
        scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 80%'
        },
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out',
        onComplete: () => {
            document.querySelectorAll('.project-card').forEach(card => {
                card.classList.add('animate');
            });
        }
    });
    
    // Section headings animation
    gsap.utils.toArray('.section-heading').forEach(heading => {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: heading,
                start: 'top 90%'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
    });
    
    // Contact section animation
    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%'
        },
        x: -100,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });
    
    gsap.from('.contact-form-container', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%'
        },
        x: 100,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });
}

// Background Particles
function initParticles() {
    const particlesContainer = document.querySelector('.particles-container');
    
    if (particlesContainer) {
        // Create and append particles
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random size between 2px and 6px
            const size = Math.random() * 4 + 2;
            
            // Random position
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            
            // Random opacity between 0.1 and 0.5
            const opacity = Math.random() * 0.4 + 0.1;
            
            // Apply styles
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.opacity = opacity;
            particle.style.position = 'absolute';
            particle.style.borderRadius = '50%';
            particle.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
            particle.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
            
            // Animation duration between 15s and 30s
            const duration = Math.random() * 15 + 15;
            
            // Apply animation
            particle.style.animation = `float ${duration}s infinite ease-in-out`;
            
            // Append particle to container
            particlesContainer.appendChild(particle);
        }
        
        // Add keyframes for floating animation
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes float {
                0%, 100% {
                    transform: translate(0, 0);
                }
                25% {
                    transform: translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px);
                }
                50% {
                    transform: translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px);
                }
                75% {
                    transform: translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Testimonial Slider
function initTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.testimonial-arrow.prev');
    const nextBtn = document.querySelector('.testimonial-arrow.next');
    
    let currentIndex = 0;
    
    function showTestimonial(index) {
        // Hide all testimonials
        testimonials.forEach(card => {
            card.classList.remove('active');
        });
        
        // Deactivate all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show the current testimonial
        testimonials[index].classList.add('active');
        
        // Activate the current dot
        dots[index].classList.add('active');
        
        currentIndex = index;
    }
    
    // Next button click
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const newIndex = (currentIndex + 1) % testimonials.length;
            showTestimonial(newIndex);
        });
    }
    
    // Previous button click
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const newIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
            showTestimonial(newIndex);
        });
    }
    
    // Dot click
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index);
        });
    });
    
    // Auto play testimonials
    setInterval(() => {
        const newIndex = (currentIndex + 1) % testimonials.length;
        showTestimonial(newIndex);
    }, 5000);
}

// Contact Form Handling
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Validate form
            if (name && email && message) {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('.submit-btn');
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                
                // Simulate API call
                setTimeout(() => {
                    // Success message
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                    submitBtn.style.backgroundColor = '#4CAF50';
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Reset button after 3 seconds
                    setTimeout(() => {
                        submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
                        submitBtn.style.backgroundColor = '';
                    }, 3000);
                }, 1500);
            }
        });
    }
}

// Theme Toggle
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            // Toggle light mode class
            document.body.classList.toggle('light-mode');
            
            // Save theme preference
            const currentTheme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
            localStorage.setItem('theme', currentTheme);
        });
    }
}

// Copy Discord Username
function initCopyToClipboard() {
    const copyBtn = document.getElementById('copy-discord');
    const discordUsername = document.getElementById('discord-username');
    
    if (copyBtn && discordUsername) {
        copyBtn.addEventListener('click', () => {
            // Create a temporary textarea element
            const textarea = document.createElement('textarea');
            textarea.value = discordUsername.textContent;
            document.body.appendChild(textarea);
            
            // Select and copy text
            textarea.select();
            document.execCommand('copy');
            
            // Remove temporary element
            document.body.removeChild(textarea);
            
            // Visual feedback
            copyBtn.innerHTML = '<i class="fas fa-check"></i>';
            
            // Reset after 2 seconds
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
            }, 2000);
        });
    }
}
