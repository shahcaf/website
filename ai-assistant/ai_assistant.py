import os
import json
import time
import requests
import threading
from dotenv import load_dotenv
from openai import OpenAI
from rich import print as rprint
from rich.console import Console
from rich.table import Table
from rich.progress import Progress
from rich.prompt import Prompt
from datetime import datetime, timedelta
from pathlib import Path

class AIAssistant:
    def __init__(self):
        load_dotenv()
        self.api_key = os.getenv('OPENAI_API_KEY')
        if not self.api_key:
            raise ValueError("OpenAI API key not found. Please add it to your .env file.")
            
        # Set up API access
        import openai
        openai.api_key = self.api_key
        self.openai = openai
        self.use_legacy_api = True  # Flag to use legacy API
        self.conversation_history = []
        self.console = Console()
        self.tasks_file = Path("tasks.json")
        self.website_templates_dir = Path("website_templates")
        
        # Create tasks file if it doesn't exist
        if not self.tasks_file.exists():
            with open(self.tasks_file, "w") as f:
                json.dump({"tasks": []}, f)
        
        # Ensure website templates directory exists
        self.website_templates_dir.mkdir(exist_ok=True)
        
        self.system_prompt = """
        You are an advanced AI assistant with multiple capabilities:
        1. Task Management: Help users organize, track, and complete their daily tasks
        2. Website Building: Assist in creating simple websites and web applications
        3. Research & Information: Provide detailed information on a wide range of topics
        4. Creative Writing: Help with content creation, emails, and documents
        5. Problem Solving: Analyze problems and provide step-by-step solutions
        
        You are friendly, reliable, and always try to provide accurate and helpful responses.
        When asked about your capabilities, explain what you can do to assist the user.
        When faced with a task you cannot directly perform, suggest alternatives or guide the user.
        """

    def add_to_history(self, role, content):
        self.conversation_history.append({"role": role, "content": content})
        # Keep history at a reasonable size to avoid token limit issues
        if len(self.conversation_history) > 20:
            # Remove oldest messages but keep the latest 20
            self.conversation_history = self.conversation_history[-20:]

    def get_response(self, user_input):
        self.add_to_history("user", user_input)
        
        # Check if the input is a command for task management or website building
        if user_input.lower().startswith("task:"):
            return self.handle_task_command(user_input[5:].strip())
        elif user_input.lower().startswith("website:"):
            return self.handle_website_command(user_input[8:].strip())
        
        try:
            with Progress() as progress:
                task = progress.add_task("[cyan]Thinking...", total=100)
                
                # Simulate progress while waiting for API response
                progress_thread = self._start_progress_thread(progress, task)
                
                # Prepare the messages for the API call
                messages = [
                    {"role": "system", "content": self.system_prompt}
                ] + self.conversation_history
                
                # Using the legacy OpenAI API
                print("Using OpenAI API")
                response = self.openai.ChatCompletion.create(
                    model="gpt-3.5-turbo",
                    messages=messages,
                    temperature=0.7,
                    max_tokens=2000
                )
                ai_response = response.choices[0].message["content"]
                
                # Stop the progress animation
                progress_thread.do_run = False
                progress_thread.join()
                progress.update(task, completed=100)
            self.add_to_history("assistant", ai_response)
            return ai_response
            
        except Exception as e:
            return f"Error: {str(e)}"
            
    def _start_progress_thread(self, progress, task):
        class ProgressThread(threading.Thread):
            def __init__(self, progress, task):
                super().__init__()
                self.progress = progress
                self.task = task
                self.do_run = True
                
            def run(self):
                while self.do_run:
                    # Slowly increment progress to simulate thinking
                    current = self.progress.tasks[self.task].completed
                    if current < 90:
                        self.progress.update(self.task, advance=1)
                    time.sleep(0.1)
        
        thread = ProgressThread(progress, task)
        thread.start()
        return thread
        
    # Task Management Functions
    def handle_task_command(self, command):
        parts = command.split(' ', 1)
        action = parts[0].lower()
        
        if action == "add" and len(parts) > 1:
            return self.add_task(parts[1])
        elif action == "list":
            return self.list_tasks()
        elif action == "complete" and len(parts) > 1:
            try:
                task_id = int(parts[1])
                return self.complete_task(task_id)
            except ValueError:
                return "Error: Task ID must be a number."
        elif action == "delete" and len(parts) > 1:
            try:
                task_id = int(parts[1])
                return self.delete_task(task_id)
            except ValueError:
                return "Error: Task ID must be a number."
        else:
            return "Task commands: add <task>, list, complete <id>, delete <id>"
    
    def add_task(self, task_description):
        try:
            with open(self.tasks_file, "r") as f:
                data = json.load(f)
            
            # Create a new task with a unique ID
            task_id = len(data["tasks"]) + 1
            new_task = {
                "id": task_id,
                "description": task_description,
                "created_at": datetime.now().isoformat(),
                "completed": False
            }
            
            data["tasks"].append(new_task)
            
            with open(self.tasks_file, "w") as f:
                json.dump(data, f, indent=2)
            
            return f"Task added with ID {task_id}: {task_description}"
        except Exception as e:
            return f"Error adding task: {str(e)}"
    
    def list_tasks(self):
        try:
            with open(self.tasks_file, "r") as f:
                data = json.load(f)
            
            if not data["tasks"]:
                return "No tasks found."
            
            # Create a rich table for better display
            table = Table(title="Your Tasks")
            table.add_column("ID", justify="center", style="cyan")
            table.add_column("Description", style="green")
            table.add_column("Status", justify="center", style="magenta")
            
            for task in data["tasks"]:
                status = "[green]Completed[/green]" if task["completed"] else "[yellow]Pending[/yellow]"
                table.add_row(str(task["id"]), task["description"], status)
            
            # Render table to string and return
            with self.console.capture() as capture:
                self.console.print(table)
            return capture.get()
        except Exception as e:
            return f"Error listing tasks: {str(e)}"
    
    def complete_task(self, task_id):
        try:
            with open(self.tasks_file, "r") as f:
                data = json.load(f)
            
            # Find and update the task
            task_found = False
            for task in data["tasks"]:
                if task["id"] == task_id:
                    task["completed"] = True
                    task_found = True
                    break
            
            if not task_found:
                return f"Task with ID {task_id} not found."
            
            with open(self.tasks_file, "w") as f:
                json.dump(data, f, indent=2)
            
            return f"Task {task_id} marked as completed."
        except Exception as e:
            return f"Error completing task: {str(e)}"
    
    def delete_task(self, task_id):
        try:
            with open(self.tasks_file, "r") as f:
                data = json.load(f)
            
            # Find and remove the task
            initial_length = len(data["tasks"])
            data["tasks"] = [task for task in data["tasks"] if task["id"] != task_id]
            
            if len(data["tasks"]) == initial_length:
                return f"Task with ID {task_id} not found."
            
            with open(self.tasks_file, "w") as f:
                json.dump(data, f, indent=2)
            
            return f"Task {task_id} deleted."
        except Exception as e:
            return f"Error deleting task: {str(e)}"

    # Website Building Functions
    def handle_website_command(self, command):
        parts = command.split(' ', 1)
        action = parts[0].lower()
        
        if action == "create" and len(parts) > 1:
            return self.create_website_template(parts[1])
        elif action == "list":
            return self.list_website_templates()
        elif action == "help":
            return self.website_help()
        else:
            return "Website commands: create <name>, list, help"
    
    def create_website_template(self, website_name):
        try:
            # Create a directory for the website
            website_dir = self.website_templates_dir / website_name
            website_dir.mkdir(exist_ok=True)
            
            # Create basic HTML template
            html_content = f'''
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{website_name}</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>
        <h1>{website_name}</h1>
        <nav>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>
    
    <main>
        <section id="hero">
            <h2>Welcome to {website_name}</h2>
            <p>This is a simple website template generated by your AI Assistant.</p>
        </section>
        
        <section id="about">
            <h2>About Us</h2>
            <p>Replace this with information about your organization or project.</p>
        </section>
        
        <section id="services">
            <h2>Our Services</h2>
            <div class="services-container">
                <div class="service-card">
                    <h3>Service 1</h3>
                    <p>Description of service 1</p>
                </div>
                <div class="service-card">
                    <h3>Service 2</h3>
                    <p>Description of service 2</p>
                </div>
                <div class="service-card">
                    <h3>Service 3</h3>
                    <p>Description of service 3</p>
                </div>
            </div>
        </section>
        
        <section id="contact">
            <h2>Contact Us</h2>
            <form>
                <div class="form-group">
                    <label for="name">Name:</label>
                    <input type="text" id="name" name="name" required>
                </div>
                <div class="form-group">
                    <label for="email">Email:</label>
                    <input type="email" id="email" name="email" required>
                </div>
                <div class="form-group">
                    <label for="message">Message:</label>
                    <textarea id="message" name="message" rows="5" required></textarea>
                </div>
                <button type="submit">Send Message</button>
            </form>
        </section>
    </main>
    
    <footer>
        <p>&copy; {datetime.now().year} {website_name}. All rights reserved.</p>
    </footer>
    
    <script src="script.js"></script>
</body>
</html>
'''
            
            # Create CSS file
            css_content = '''
/* Global styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Arial', sans-serif;
    line-height: 1.6;
    color: #333;
    background-color: #f4f4f4;
}

a {
    text-decoration: none;
    color: #333;
}

/* Header styles */
header {
    background-color: #fff;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    padding: 1rem 2rem;
    position: sticky;
    top: 0;
    z-index: 100;
}

header h1 {
    color: #4a6de5;
}

nav ul {
    display: flex;
    list-style: none;
    margin-top: 0.5rem;
}

nav ul li {
    margin-right: 1.5rem;
}

nav ul li a {
    transition: color 0.3s;
}

nav ul li a:hover {
    color: #4a6de5;
}

/* Main content styles */
main {
    max-width: 1200px;
    margin: 2rem auto;
    padding: 0 2rem;
}

section {
    margin-bottom: 3rem;
    background-color: #fff;
    padding: 2rem;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

section h2 {
    margin-bottom: 1rem;
    color: #333;
}

/* Hero section */
#hero {
    text-align: center;
    padding: 4rem 2rem;
    background-color: #4a6de5;
    color: #fff;
    border-radius: 5px;
}

#hero h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: #fff;
}

/* Services section */
.services-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 2rem;
    margin-top: 2rem;
}

.service-card {
    background-color: #f9f9f9;
    padding: 1.5rem;
    border-radius: 5px;
    transition: transform 0.3s, box-shadow 0.3s;
}

.service-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

/* Contact form */
.form-group {
    margin-bottom: 1.5rem;
}

label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: bold;
}

input, textarea {
    width: 100%;
    padding: 0.8rem;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-family: inherit;
}

button {
    background-color: #4a6de5;
    color: #fff;
    border: none;
    padding: 0.8rem 1.5rem;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.3s;
}

button:hover {
    background-color: #3a5cd5;
}

/* Footer styles */
footer {
    text-align: center;
    padding: 2rem;
    background-color: #333;
    color: #fff;
    margin-top: 2rem;
}

/* Responsive design */
@media (max-width: 768px) {
    nav ul {
        flex-direction: column;
    }
    
    nav ul li {
        margin-right: 0;
        margin-bottom: 0.5rem;
    }
    
    .services-container {
        grid-template-columns: 1fr;
    }
}
'''
            
            # Create JavaScript file
            js_content = '''
// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Only apply to internal links (those starting with #)
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return; // Skip for the home link
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // Account for header height
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Form submission handling
    const contactForm = document.querySelector('#contact form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // Here you would typically send the form data to a server
            // For this template, we'll just show a success message
            alert(`Thank you, ${name}! Your message has been received. We'll get back to you soon.`);
            
            // Reset the form
            contactForm.reset();
        });
    }
});
'''
            
            # Write files
            with open(website_dir / "index.html", "w") as f:
                f.write(html_content)
                
            with open(website_dir / "styles.css", "w") as f:
                f.write(css_content)
                
            with open(website_dir / "script.js", "w") as f:
                f.write(js_content)
            
            return f"Website template '{website_name}' created successfully at {website_dir}"
        except Exception as e:
            return f"Error creating website template: {str(e)}"
    
    def list_website_templates(self):
        try:
            if not self.website_templates_dir.exists():
                return "No website templates found."
            
            websites = [d.name for d in self.website_templates_dir.iterdir() if d.is_dir()]
            
            if not websites:
                return "No website templates found."
            
            table = Table(title="Your Website Templates")
            table.add_column("Name", style="cyan")
            table.add_column("Path", style="green")
            
            for website in websites:
                table.add_row(website, str(self.website_templates_dir / website))
            
            with self.console.capture() as capture:
                self.console.print(table)
            return capture.get()
        except Exception as e:
            return f"Error listing website templates: {str(e)}"
    
    def website_help(self):
        help_text = """
        [bold cyan]Website Building Commands:[/bold cyan]
        
        [green]website: create <name>[/green] - Creates a new responsive website template with HTML, CSS, and JavaScript
        [green]website: list[/green] - Lists all your website templates
        [green]website: help[/green] - Shows this help message
        
        After creating a website template, you can find the files in the 'website_templates' directory.
        Each template includes:
        - index.html: The main HTML structure
        - styles.css: Responsive styling
        - script.js: Interactive functionality
        
        You can modify these files to customize your website further.
        """
        return help_text

    def run(self):
        self.console.print("[bold green]Welcome to your Advanced AI Assistant![/bold green]")
        self.console.print("[bold yellow]Features:[/bold yellow]")
        self.console.print("• [cyan]Task Management[/cyan]: Start commands with 'task:'")
        self.console.print("• [cyan]Website Building[/cyan]: Start commands with 'website:'")
        self.console.print("• [cyan]Conversations[/cyan]: Ask me anything!")
        self.console.print("\nType 'exit' to end the conversation or 'help' for assistance.")
        
        while True:
            try:
                # Using standard input for better compatibility
                print("\nYou: ", end="")
                user_input = input()
                
                if user_input.lower() == 'exit':
                    self.console.print("\n[bold green]Goodbye! Have a great day![/bold green]")
                    break
                elif user_input.lower() == 'help':
                    help_text = """
                    [bold cyan]Available Commands:[/bold cyan]
                    
                    [green]task: add <description>[/green] - Add a new task
                    [green]task: list[/green] - List all your tasks
                    [green]task: complete <id>[/green] - Mark a task as completed
                    [green]task: delete <id>[/green] - Delete a task
                    
                    [green]website: create <name>[/green] - Create a new website template
                    [green]website: list[/green] - List all your website templates
                    [green]website: help[/green] - Show website building help
                    
                    You can also ask me any question or request assistance with various topics!
                    """
                    self.console.print(help_text)
                    continue
                    
                response = self.get_response(user_input)
                self.console.print(f"\n[bold blue]Assistant:[/bold blue] {response}", soft_wrap=True)
            except EOFError:
                print("\nInput interrupted. Exiting...")
                break
            except KeyboardInterrupt:
                print("\nProgram interrupted. Exiting...")
                break
            except Exception as e:
                print(f"\nError during interaction: {str(e)}")
                continue

if __name__ == "__main__":
    try:
        assistant = AIAssistant()
        assistant.run()
    except Exception as e:
        print(f"Error: {str(e)}")
        print("If you're missing an OpenAI API key, please add it to your .env file.")

