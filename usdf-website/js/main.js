// Navigation scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (hamburger && hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        }
    });
});

// Ranks data
const ranks = [
    {
        title: 'Commanding Officer',
        icon: 'fa-star',
        description: 'Leads the entire USDF division with strategic vision and decisive leadership.'
    },
    {
        title: 'Executive Officer',
        icon: 'fa-star',
        description: 'Second in command, assists the CO and ensures smooth operations.'
    },
    {
        title: 'Brigadier General',
        icon: 'fa-star',
        description: 'Senior officer responsible for major operational commands.'
    },
    {
        title: 'Colonel',
        icon: 'fa-star',
        description: 'Commands battalions and oversees multiple companies.'
    },
    {
        title: 'Major',
        icon: 'fa-star',
        description: 'Senior field officer with significant command responsibilities.'
    },
    {
        title: 'Captain',
        icon: 'fa-star',
        description: 'Commands companies and leads platoons in operations.'
    },
    {
        title: 'Lieutenant',
        icon: 'fa-star-half-alt',
        description: 'Junior officer responsible for platoon leadership.'
    },
    {
        title: 'Sergeant Major',
        icon: 'fa-shield-alt',
        description: 'Senior enlisted advisor with extensive experience.'
    },
    {
        title: 'Staff Sergeant',
        icon: 'fa-shield-alt',
        description: 'Experienced NCO with leadership responsibilities.'
    },
    {
        title: 'Corporal',
        icon: 'fa-shield-alt',
        description: 'Junior NCO responsible for fireteam leadership.'
    },
    {
        title: 'Private First Class',
        icon: 'fa-user',
        description: 'Experienced enlisted member with specialized training.'
    },
    {
        title: 'Private',
        icon: 'fa-user',
        description: 'Entry-level enlisted member in training.'
    }
];

// Populate ranks
function populateRanks() {
    const ranksGrid = document.querySelector('.ranks-grid');
    if (!ranksGrid) return;

    ranks.forEach(rank => {
        const rankCard = document.createElement('div');
        rankCard.className = 'rank-card';
        rankCard.innerHTML = `
            <div class="rank-icon">
                <i class="fas ${rank.icon}"></i>
            </div>
            <h3>${rank.title}</h3>
            <p>${rank.description}</p>
        `;
        ranksGrid.appendChild(rankCard);
    });
}

// Initialize animations on scroll
function initAnimations() {
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });

    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    populateRanks();
    initAnimations();
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});
