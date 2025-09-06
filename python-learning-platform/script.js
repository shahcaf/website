// Course modules data
const modules = [
    {
        title: "Module 1: Introduction to Python",
        topics: [
            "What is Python?",
            "Setting up Python (or using online IDE)",
            "Writing your first print('Hello, World!')",
            "Variables & Data Types",
            "Comments"
        ]
    },
    {
        title: "Module 2: Operators & Expressions",
        topics: [
            "Arithmetic, Comparison, Logical Operators",
            "Assignment and Compound Operators"
        ]
    },
    {
        title: "Module 3: Control Flow",
        topics: [
            "if, else, elif",
            "while and for loops",
            "break and continue"
        ]
    },
    {
        title: "Module 4: Functions",
        topics: [
            "Defining and calling functions",
            "Parameters and return values",
            "Scope and lifetime of variables"
        ]
    },
    {
        title: "Module 5: Data Structures",
        topics: [
            "Lists and list methods",
            "Tuples",
            "Dictionaries",
            "Sets"
        ]
    },
    {
        title: "Module 6: Error Handling",
        topics: [
            "Exceptions",
            "Try/Except/Finally",
            "Common errors beginners face"
        ]
    },
    {
        title: "Module 7: Object-Oriented Programming",
        topics: [
            "Classes and Objects",
            "__init__, self",
            "Inheritance and Polymorphism"
        ]
    },
    {
        title: "Module 8: File Handling",
        topics: [
            "Reading/writing files",
            "Working with text and CSV"
        ]
    },
    {
        title: "Module 9: Mini Projects",
        topics: [
            "Calculator",
            "Quiz App",
            "Rock Paper Scissors",
            "Simple Web Scraper (Bonus)"
        ]
    },
    {
        title: "Module 10: Final Assessment & Certificate",
        topics: [
            "Quiz + Final Project Submission",
            "Downloadable Certificate"
        ]
    }
];

// Populate modules
document.addEventListener('DOMContentLoaded', () => {
    const moduleGrid = document.querySelector('.module-grid');
    moduleGrid.innerHTML = ''; // Clear placeholder

    modules.forEach(module => {
        const moduleCard = document.createElement('div');
        moduleCard.className = 'module-card';
        
        const html = `
            <h3>${module.title}</h3>
            <ul>
                ${module.topics.map(topic => `<li>${topic}</li>`).join('')}
            </ul>
        `;
        
        moduleCard.innerHTML = html;
        moduleGrid.appendChild(moduleCard);
    });

    // Add click event to CTA button
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', () => {
        document.querySelector('#curriculum').scrollIntoView({ 
            behavior: 'smooth' 
        });
    });
});
