// Initialize CodeMirror editor
let editor;
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Sample courses data
const sampleCourses = [
    {
        id: 1,
        title: 'Python for Beginners',
        description: 'Learn Python from scratch with hands-on exercises',
        language: 'python',
        content: '# Welcome to Python!\nprint("Hello, Python!")\n\n# This is a comment\nx = 5\ny = 10\nprint(f"{x} + {y} = {x + y}")',
        level: 'Beginner'
    },
    {
        id: 2,
        title: 'JavaScript Fundamentals',
        description: 'Master the basics of JavaScript programming',
        language: 'javascript',
        content: '// Welcome to JavaScript!\nconsole.log("Hello, JavaScript!");\n\n// This is a comment\nconst x = 5;\nconst y = 10;\nconsole.log(`${x} + ${y} = ${x + y}`);',
        level: 'Beginner'
    },
    {
        id: 3,
        title: 'Web Development with Python',
        description: 'Build web applications using Python and Flask',
        language: 'python',
        content: 'from flask import Flask\n\napp = Flask(__name__)\n\n@app.route("/")\ndef home():\n    return "Hello, Web!"\n\nif __name__ == "__main__":\n    app.run(debug=True)',
        level: 'Intermediate'
    }
];

// Initialize the application
function initApp() {
    // Initialize CodeMirror
    editor = CodeMirror.fromTextArea(document.getElementById('code-editor'), {
        mode: 'python',
        theme: 'monokai',
        lineNumbers: true,
        autofocus: true,
        extraKeys: { "Ctrl-Enter": runCode }
    });

    // Load courses
    loadCourses();
    
    // Set up event listeners
    document.getElementById('loginForm')?.addEventListener('submit', handleLogin);
    document.getElementById('registerForm')?.addEventListener('submit', handleRegister);
    
    // Set up language switcher
    document.querySelectorAll('.language-switcher button').forEach(button => {
        button.addEventListener('click', (e) => {
            const lang = e.target.dataset.lang;
            switchLanguage(lang);
            document.querySelectorAll('.language-switcher button').forEach(btn => 
                btn.classList.toggle('active', btn === e.target)
            );
        });
    });
    
    // Show appropriate UI based on authentication
    updateAuthUI();
    
    // Show home section by default
    showSection('home');
}

// Handle user login
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = { username: user.username, email: user.email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        
        // Close the modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        modal.hide();
        
        // Show success message
        alert('Login successful!');
    } else {
        alert('Invalid username or password');
    }
}

// Handle user registration
function handleRegister(e) {
    e.preventDefault();
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    if (users.some(u => u.username === username)) {
        alert('Username already exists');
        return;
    }
    
    if (users.some(u => u.email === email)) {
        alert('Email already registered');
        return;
    }
    
    users.push({ username, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto-login the new user
    currentUser = { username, email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateAuthUI();
    
    // Close the modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
    modal.hide();
    
    // Show success message
    alert('Registration successful! You are now logged in.');
}

// Log out the current user
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showSection('home');
}

// Update UI based on authentication state
function updateAuthUI() {
    const authButtons = document.getElementById('auth-buttons');
    const userInfo = document.getElementById('user-info');
    const welcomeMessage = document.getElementById('welcome-message');
    
    if (currentUser) {
        authButtons.classList.add('d-none');
        userInfo.classList.remove('d-none');
        welcomeMessage.textContent = `Welcome, ${currentUser.username}!`;
    } else {
        authButtons.classList.remove('d-none');
        userInfo.classList.add('d-none');
    }
}

// Show a specific section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('[id$="-section"]').forEach(section => {
        section.classList.add('d-none');
    });
    
    // Show the selected section
    const section = document.getElementById(`${sectionId}-section`);
    if (section) {
        section.classList.remove('d-none');
    } else if (sectionId === 'login') {
        new bootstrap.Modal(document.getElementById('loginModal')).show();
    } else if (sectionId === 'register') {
        new bootstrap.Modal(document.getElementById('registerModal')).show();
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.textContent.toLowerCase() === sectionId);
    });
}

// Load courses into the UI
function loadCourses() {
    const coursesList = document.getElementById('courses-list');
    if (!coursesList) return;
    
    const courses = sampleCourses; // In a real app, this would come from localStorage or an API
    
    coursesList.innerHTML = courses.map(course => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100">
                <div class="card-body">
                    <h5 class="card-title">${course.title}</h5>
                    <h6 class="card-subtitle mb-2 text-muted">${course.language} • ${course.level}</h6>
                    <p class="card-text">${course.description}</p>
                    <button class="btn btn-sm btn-outline-primary" onclick="startCourse(${course.id})">
                        Start Learning
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Start a course
function startCourse(courseId) {
    const course = sampleCourses.find(c => c.id === courseId);
    if (!course) return;
    
    // Set the editor to the course language
    switchLanguage(course.language);
    
    // Update the editor content
    editor.setValue(course.content);
    
    // Switch to the editor tab
    showSection('editor');
}

// Run the code in the editor
function runCode() {
    const code = editor.getValue();
    const outputDiv = document.getElementById('output');
    
    try {
        // In a real app, you would send this to a backend for execution
        // For this demo, we'll just show the code
        outputDiv.textContent = `Running code...\n\n${code}`;
        
        // For demonstration, we'll use eval() for JavaScript
        // WARNING: Using eval() is generally unsafe and should not be used in production
        if (editor.getMode().name === 'javascript') {
            const originalConsoleLog = console.log;
            let output = '';
            
            // Override console.log to capture output
            console.log = function() {
                const args = Array.from(arguments);
                output += args.join(' ') + '\n';
                originalConsoleLog.apply(console, arguments);
            };
            
            try {
                // Execute the code
                eval(code);
                outputDiv.textContent = output || 'Code executed (no output)';
            } catch (e) {
                outputDiv.textContent = `Error: ${e.message}`;
            }
            
            // Restore original console.log
            console.log = originalConsoleLog;
        }
    } catch (e) {
        outputDiv.textContent = `Error: ${e.message}`;
    }
}

// Reset the editor to default content
function resetEditor() {
    if (confirm('Are you sure you want to reset the editor? This will clear your current code.')) {
        editor.setValue(editor.getMode().name === 'python' ? 
            '# Welcome to CodeLearn!\n# Type your Python code here and click Run\n\ndef hello_world():\n    print(\"Hello, World!\")\n\nhello_world()' : 
            '// Welcome to CodeLearn!\n// Type your JavaScript code here and click Run\n\nfunction helloWorld() {\n    console.log(\"Hello, World!\");\n}\n\nhelloWorld();');
        document.getElementById('output').textContent = '';
    }
}

// Load a code example
function loadExample(language) {
    switchLanguage(language);
    
    const examples = {
        python: `# Python Example: Fibonacci Sequence\n\ndef fibonacci(n):\n    if n <= 0:\n        return []\n    elif n == 1:\n        return [0]\n    \n    sequence = [0, 1]\n    while len(sequence) < n:\n        next_num = sequence[-1] + sequence[-2]\n        sequence.append(next_num)\n    \n    return sequence\n\n# Generate first 10 Fibonacci numbers\nprint(fibonacci(10))`,
        
        javascript: `// JavaScript Example: Fibonacci Sequence\n\nfunction fibonacci(n) {\n    if (n <= 0) return [];\n    if (n === 1) return [0];\n    \n    const sequence = [0, 1];\n    while (sequence.length < n) {\n        const nextNum = sequence[sequence.length - 1] + sequence[sequence.length - 2];\n        sequence.push(nextNum);\n    }\n    \n    return sequence;\n}\n\n// Generate first 10 Fibonacci numbers\nconsole.log(fibonacci(10));`
    };
    
    editor.setValue(examples[language]);
    document.getElementById('output').textContent = '';
}

// Switch the editor's language mode
function switchLanguage(language) {
    editor.setOption('mode', language === 'python' ? 'python' : 'javascript');
    // Update the editor's content type
    editor.setOption('mode', { name: language === 'python' ? 'python' : 'javascript' });
    
    // Update the language switcher buttons
    document.querySelectorAll('.language-switcher button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === language);
    });
}

// Initialize the app when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', initApp);
