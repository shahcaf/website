// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');
const body = document.body;
const header = document.querySelector('header');
const heroSection = document.querySelector('.hero');
const scrollToTopBtn = document.getElementById('scrollToTop');
const loader = document.querySelector('.loader');
const navItems = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');
const statsSection = document.querySelector('.stats-section');

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Get elements
    const loader = document.querySelector('.loader');
    const loaderBar = document.querySelector('.loader-bar');
    const skipButton = document.querySelector('.skip-loader');
    let animationFrameId = null;
    let isLoading = true;

    // Function to hide loader
    const hideLoader = () => {
        if (!isLoading) return; // Prevent multiple calls
        
        isLoading = false;
        
        // Cancel any ongoing animation
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
        }
        
        // Ensure progress bar is complete
        if (loaderBar) {
            loaderBar.style.width = '100%';
        }
        
        // Trigger fade out
        loader.classList.add('fade-out');
        
        // Clean up after animation
        setTimeout(() => {
            document.body.style.overflow = 'auto';
            document.body.classList.remove('loading');
            if (loader) {
                loader.style.display = 'none';
            }
        }, 400);
    };

    // Skip button functionality
    if (skipButton) {
        skipButton.addEventListener('click', (e) => {
            e.preventDefault();
            hideLoader();
        });
        
        // Also allow skipping with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isLoading) {
                e.preventDefault();
                hideLoader();
            }
        });
    }

    // Start loading animation when window loads
    window.addEventListener('load', () => {
        if (!isLoading) return;
        
        const duration = 1800; // 1.8 seconds total
        const startTime = performance.now();
        
        const animateProgress = (currentTime) => {
            if (!isLoading) return;
            
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration * 100, 100);
            
            if (loaderBar) {
                loaderBar.style.width = `${progress}%`;
            }
            
            if (progress < 100) {
                animationFrameId = requestAnimationFrame(animateProgress);
            } else {
                hideLoader();
            }
        };
        
        // Start the animation
        animationFrameId = requestAnimationFrame(animateProgress);
    });

    // Set a maximum loading time (5 seconds)
    setTimeout(() => {
        if (isLoading) {
            hideLoader();
        }
    }, 5000);
});

// Prevent scrolling when loader is active
document.body.classList.add('loading');

// Toggle mobile menu
const toggleMenu = () => {
    // Toggle Nav
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    
    // Animate Links
    links.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.1}s`;
        }
    });
};

hamburger.addEventListener('click', toggleMenu);

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    const isClickInside = navLinks.contains(e.target) || hamburger.contains(e.target);
    if (!isClickInside && navLinks.classList.contains('active')) {
        toggleMenu();
    }
});

// Update active section in navigation
function updateActiveSection() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
}

// Close mobile menu when clicking on a link
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('toggle');
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        // Check if it's an anchor link
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    toggleMenu();
                }
                
                // Smooth scroll to target
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without page jump
                history.pushState(null, null, targetId);
            }
        }
        // External links will follow their default behavior
    });
});

// Scroll to Top Button
function handleScroll() {
    // Show/hide scroll to top button
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
    
    // Sticky header on scroll
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Update active section in navigation
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
}

// Event Listeners
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Listen for scroll events
window.addEventListener('scroll', handleScroll);
// Run once on load to set initial states
window.addEventListener('load', handleScroll);

// Handle scroll events
function handleScroll() {
    // Show/hide scroll to top button
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
    
    // Sticky header on scroll
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Update active section in navigation
    updateActiveSection();
}

// Animation on Scroll with Intersection Observer
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-on-scroll, .feature-card, .stat, .about-text, .about-stats, .hero-content, .join-content');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                // Unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
};

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
    
    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.feature-card, .about-feature, .testimonial, .event-card');
    animateElements.forEach((el, index) => {
        el.classList.add('animate-on-scroll');
        el.style.transitionDelay = `${index * 0.1}s`;
    });
});

// Stats Counter Animation
function startCounting() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the faster
    
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / speed;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target.toLocaleString();
            }
        };
        
        // Only start counting when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCount();
                observer.unobserve(counter);
            }
        });
        
        observer.observe(counter);
    });
}

// Start counting when stats section is in view
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            startCounting();
            observer.unobserve(statsSection);
        }
    });
    
    observer.observe(statsSection);
}

// Initialize tooltips
const tooltipElements = document.querySelectorAll('[data-tooltip]');
tooltipElements.forEach(element => {
    element.addEventListener('mouseenter', (e) => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = element.getAttribute('data-tooltip');
        document.body.appendChild(tooltip);
        
        const rect = element.getBoundingClientRect();
        tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
        tooltip.style.left = `${rect.left + (element.offsetWidth - tooltip.offsetWidth) / 2}px`;
        
        element.addEventListener('mouseleave', () => {
            tooltip.remove();
        }, { once: true });
    });
});

// Initialize AOS (Animate On Scroll) if needed
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize animations
    animateOnScroll();
    
    // Add loaded class to body to enable transitions
    document.body.classList.add('loaded');
    
    // Preload images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, imgObserver) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imgObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(image => imageObserver.observe(image));
    
    // Initialize stats counter if section exists
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                startCounting();
                observer.unobserve(statsSection);
            }
        });
        
        observer.observe(statsSection);
    }
});

// Event Listeners
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Handle scroll events
window.addEventListener('scroll', handleScroll);

// Run once on load to set initial states
window.addEventListener('load', handleScroll);
