export const courses = [
  {
    id: "python-basics",
    title: "Python for Beginners",
    description: "Start your Python journey with fundamental concepts and hands-on practice.",
    level: "Beginner",
    totalLessons: 12,
    modules: [
      {
        title: "Introduction to Python",
        lessons: [
          {
            id: "intro-1",
            title: "What is Python?",
            content: `
# Welcome to Python!

Python is a high-level, interpreted programming language known for its:
- Simple, readable syntax
- Large standard library
- Active community
- Versatility across different domains

Let's write our first Python program:
            `,
            starterCode: 'print("Hello, Python!")',
          },
          {
            id: "intro-2",
            title: "Variables and Data Types",
            content: `
# Variables and Data Types

In Python, you can store data in variables. Python has several basic data types:
- Strings (text)
- Numbers (integers and decimals)
- Booleans (True/False)
- Lists (collections of items)

Try creating some variables:
            `,
            starterCode: `# Create variables
name = "Alice"
age = 25
height = 1.75
is_student = True

# Print them out
print(f"Name: {name}")
print(f"Age: {age}")
print(f"Height: {height}m")
print(f"Student: {is_student}")`,
          },
        ],
      },
      {
        title: "Control Flow",
        lessons: [
          {
            id: "control-1",
            title: "If Statements",
            content: `
# Control Flow with If Statements

If statements help your program make decisions. They use conditions to determine which code to run.

Structure:
\`\`\`python
if condition:
    # code to run if condition is True
else:
    # code to run if condition is False
\`\`\`

Try this example:
            `,
            starterCode: `age = 18

if age >= 18:
    print("You are an adult")
else:
    print("You are a minor")

# Try changing the age to see different results`,
          },
        ],
      },
    ],
  },
  {
    id: "python-intermediate",
    title: "Intermediate Python",
    description: "Level up your Python skills with advanced concepts and real-world applications.",
    level: "Intermediate",
    totalLessons: 15,
    modules: [
      {
        title: "Functions and Modules",
        lessons: [
          {
            id: "func-1",
            title: "Creating Functions",
            content: `
# Functions in Python

Functions are reusable blocks of code that perform specific tasks. They help you organize your code and avoid repetition.

Basic function structure:
\`\`\`python
def function_name(parameters):
    # function body
    return result
\`\`\`

Try this example:
            `,
            starterCode: `def greet(name):
    return f"Hello, {name}!"

# Test the function
print(greet("Alice"))
print(greet("Bob"))`,
          },
        ],
      },
    ],
  },
];
