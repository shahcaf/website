/**
 * Portfolio Website JavaScript
 * Complete implementation with robust modal functionality
 * and improved button interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all major functionality
    setupMobileMenu();
    setupSmoothScrolling();
    initializePortfolioModals();
    setupScrollAnimations();
    setupNavbarEffects();
    addLuxuryAnimations();

    // Initialize code highlighting (for JSONC examples)
    if (typeof setupCodeHighlighting === 'function') {
        setupCodeHighlighting();
    }
});

/**
 * Mobile Menu Functionality
 */
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (!menuToggle || !navLinks) return;
    
    // Toggle menu when clicking the hamburger icon
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a navigation link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') && 
            !e.target.closest('.nav-links') && 
            !e.target.closest('.menu-toggle')) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        }
    });
}

/**
 * Smooth Scrolling for Navigation Links
 */
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Skip portfolio modal links
        if (anchor.classList.contains('portfolio-link')) return;
        
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return; // Skip empty anchors
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            // Calculate scroll position with header offset
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;
            
            // Perform smooth scroll
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Update URL hash without causing jump
            history.pushState(null, null, targetId);
        });
    });
}

/**
 * Portfolio Modal System
 * Comprehensive implementation for modal windows and image galleries
 */
function initializePortfolioModals() {
    const portfolioLinks = document.querySelectorAll('.portfolio-link');
    if (!portfolioLinks.length) return;
    
    // Get all related modal elements
    const portfolioModals = document.querySelectorAll('.portfolio-modal');
    const modalCloseButtons = document.querySelectorAll('.modal-close');
    
    // Clean up any previous event listeners to prevent duplicates
    cleanupExistingListeners();
    
    // Setup event listeners for portfolio links (to open modals)
    portfolioLinks.forEach(link => {
        link.addEventListener('click', handlePortfolioLinkClick);
    });
    
    // Setup close buttons for all modals
    modalCloseButtons.forEach(button => {
        button.addEventListener('click', handleCloseButtonClick);
    });
    
    // Setup background click to close modal
    portfolioModals.forEach(modal => {
        modal.addEventListener('click', handleBackgroundClick);
    });
    
    // Setup keyboard event to close modal with Escape key
    document.addEventListener('keydown', handleEscapeKeyPress);
    
    /**
     * Helper Functions for Modal System
     */
    function cleanupExistingListeners() {
        // This is a placeholder for old listeners cleanup if needed
        // Modern browsers generally handle this well, but we could implement
        // specific cleanup code here if needed
    }
    
    // Opens the modal for a specific portfolio item
    function handlePortfolioLinkClick(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const modalId = this.getAttribute('data-portfolio');
        if (!modalId) return;
        
        const modal = document.getElementById(modalId);
        if (!modal) return;
        
        openModal(modal);
    }
    
    // Function to open a specific modal
    function openModal(modal) {
        if (!modal) return;
        
        // First close any open modals
        const openModals = document.querySelectorAll('.portfolio-modal.active');
        openModals.forEach(m => closeModal(m, false));
        
        // Prevent page scrolling while modal is open
        document.body.style.overflow = 'hidden';
        
        // Show the modal with a slight delay for animation
        setTimeout(() => {
            modal.classList.add('active');
            setupModalThumbnails(modal);
        }, 10);
    }
    
    // Setup thumbnails within a modal
    function setupModalThumbnails(modal) {
        const mainImage = modal.querySelector('.modal-gallery > img');
        const thumbnails = modal.querySelectorAll('.modal-thumbnails img');
        
        if (!mainImage || !thumbnails.length) return;
        
        // Reset any previous active states
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        
        // Set first thumbnail as active by default
        thumbnails[0].classList.add('active');
        
        // Make sure main image matches first thumbnail
        updateMainImage(mainImage, thumbnails[0]);
        
        // Add click events to all thumbnails
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                // Update active state
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Update main image
                updateMainImage(mainImage, this);
            });
        });
    }
    
    // Update main image based on thumbnail
    function updateMainImage(mainImage, thumbnail) {
        if (!mainImage || !thumbnail || !thumbnail.src) return;
        
        const highResUrl = thumbnail.src.replace('300x200', '1200x800');
        
        // Only update if different to avoid flickering
        if (mainImage.src !== highResUrl) {
            // Add loading state
            mainImage.classList.add('loading');
            
            // Set new image source
            mainImage.src = highResUrl;
            
            // Remove loading state when image is loaded
            mainImage.onload = () => {
                mainImage.classList.remove('loading');
            };
        }
    }
    
    // Handles close button clicks
    function handleCloseButtonClick() {
        const modal = this.closest('.portfolio-modal');
        if (modal) closeModal(modal);
    }
    
    // Handles background clicks (outside modal content)
    function handleBackgroundClick(e) {
        // Only close if clicking directly on the modal background
        if (e.target === this) {
            closeModal(this);
        }
    }
    
    // Handles Escape key press
    function handleEscapeKeyPress(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.portfolio-modal.active');
            if (activeModal) closeModal(activeModal);
        }
    }
    
    // Close modal and cleanup
    function closeModal(modal, enableScroll = true) {
        if (!modal) return;
        
        // Hide the modal
        modal.classList.remove('active');
        
        // Reset thumbnails if needed
        const thumbnails = modal.querySelectorAll('.modal-thumbnails img');
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        
        // Re-enable scrolling if this was the last open modal
        if (enableScroll) {
            const activeModals = document.querySelectorAll('.portfolio-modal.active');
            if (activeModals.length === 0) {
                document.body.style.overflow = 'auto';
            }
        }
    }
}

/**
 * Scroll Animation Setup
 */
function setupScrollAnimations() {
    // Options for the Intersection Observer
    const observerOptions = {
        threshold: 0.15,  // Trigger when 15% of the element is visible
        rootMargin: '0px 0px -100px 0px'  // Negative bottom margin to trigger earlier
    };
    
    // Create observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                // Once animated, no need to observe anymore
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all sections for animation
    document.querySelectorAll('section').forEach((section) => {
        observer.observe(section);
    });
    
    // Observe individual elements that need animations
    document.querySelectorAll('.portfolio-item, .service-card, .code-example-card').forEach(item => {
        observer.observe(item);
    });
}

/**
 * Navbar Effects on Scroll
 */
function setupNavbarEffects() {
    const header = document.querySelector('header');
    if (!header) return;
    
    // Function to update header based on scroll position
    function updateHeaderStyle() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    // Initial call to set correct state based on current scroll position
    updateHeaderStyle();
    
    // Add scroll event listener with throttling for performance
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateHeaderStyle();
                ticking = false;
            });
            ticking = true;
        }
    });
}

/**
 * Add Luxury Animations to Elements
 */
function addLuxuryAnimations() {
    // Elements to animate
    const elements = document.querySelectorAll('.badge, .hero-cta a, .section-subtitle, .social-icon');
    
    // Add animation with staggered timing
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('animate');
        }, 100 + (index * 150));
    });
    
    // Add subtle animation to hero shapes
    document.querySelectorAll('.hero-shapes .shape').forEach((shape, index) => {
        shape.style.animationDelay = `${index * 0.7}s`;
    });
}

// On full page load
window.addEventListener('load', () => {
    // Add loaded class to enable transitions
    document.body.classList.add('loaded');
    
    // Reinitialize portfolio modals to ensure everything works with loaded assets
    setTimeout(initializePortfolioModals, 100);
});


