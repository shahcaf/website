// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for fixed header
                behavior: 'smooth'
            });
            
            // Update URL without page jump
            history.pushState(null, null, targetId);
        }
    });
});

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(26, 58, 106, 0.95)';
    } else {
        navbar.style.backgroundColor = 'rgba(26, 58, 106, 0.9)';
    }
});

// Mobile menu toggle
const menuToggle = document.createElement('div');
menuToggle.className = 'menu-toggle';
menuToggle.innerHTML = '☰';
const navLinks = document.querySelector('.nav-links');
const navbarContainer = document.querySelector('.navbar .container');

function createMobileMenu() {
    if (window.innerWidth <= 768) {
        if (!document.querySelector('.menu-toggle')) {
            navbarContainer.insertBefore(menuToggle, navLinks);
            navLinks.classList.add('mobile-hidden');
        }
    } else {
        if (document.querySelector('.menu-toggle')) {
            navbarContainer.removeChild(menuToggle);
            navLinks.classList.remove('mobile-hidden');
        }
    }
}

// Initial check
createMobileMenu();

// Check on resize
window.addEventListener('resize', createMobileMenu);

// Toggle mobile menu
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-hidden');
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navLinks.classList.add('mobile-hidden');
        }
    });
});

// Add active class to current section in navigation
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
