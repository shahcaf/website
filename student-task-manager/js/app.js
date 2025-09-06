// Main application class
class TaskManagerApp {
    constructor() {
        this.tasks = [];
        this.categories = [
            { id: '1', name: 'Homework', color: '#4e73df' },
            { id: '2', name: 'Assignment', color: '#1cc88a' },
            { id: '3', name: 'Exam Prep', color: '#f6c23e' },
            { id: '4', name: 'Project', color: '#e74a3b' },
            { id: '5', name: 'Reading', color: '#6f42c1' }
        ];
        this.currentView = 'list';
        this.editingTaskId = null;
        this.darkMode = false;
        this.initElements();
        this.setupEventListeners();
        this.loadData();
        this.checkDarkModePreference();
        this.renderCategories();
        this.renderTasks();
    }

    initElements() {
        this.elements = {
            taskList: document.getElementById('taskList'),
            taskForm: document.getElementById('taskForm'),
            taskModal: new bootstrap.Modal(document.getElementById('taskModal')),
            categoryModal: new bootstrap.Modal(document.getElementById('categoryModal')),
            addTaskBtn: document.getElementById('addTaskBtn'),
            saveTaskBtn: document.getElementById('saveTaskBtn'),
            deleteTaskBtn: document.getElementById('deleteTaskBtn'),
            taskTitle: document.getElementById('taskTitle'),
            taskDescription: document.getElementById('taskDescription'),
            taskDueDate: document.getElementById('taskDueDate'),
            taskPriority: document.getElementById('taskPriority'),
            taskCategory: document.getElementById('taskCategory'),
            taskType: document.getElementById('taskType'),
            darkModeSwitch: document.getElementById('darkModeSwitch'),
            categoryList: document.getElementById('categoryList'),
            taskSearch: document.getElementById('taskSearch'),
            filterPriority: document.getElementById('filterPriority'),
            viewCalendarBtn: document.getElementById('viewCalendarBtn'),
            viewListBtn: document.getElementById('viewListBtn'),
            taskListView: document.getElementById('taskListView'),
            calendarView: document.getElementById('calendarView'),
            modalTitle: document.getElementById('modalTitle'),
            saveCategoryBtn: document.getElementById('saveCategoryBtn'),
            newCategoryName: document.getElementById('newCategoryName'),
            categoryColor: document.getElementById('categoryColor'),
            addCategoryBtn: document.getElementById('addCategoryBtn'),
            exportPdfBtn: document.getElementById('exportPdfBtn')
        };
    }

    setupEventListeners() {
        // Task management
        this.elements.saveTaskBtn.addEventListener('click', () => this.saveTask());
        this.elements.deleteTaskBtn.addEventListener('click', () => this.deleteTask(this.editingTaskId));
        this.elements.addTaskBtn.addEventListener('click', () => this.openAddTaskModal());
        
        // Search and filter
        this.elements.taskSearch.addEventListener('input', () => this.filterTasks());
        this.elements.filterPriority.addEventListener('change', () => this.filterTasks());
        
        // UI controls
        this.elements.darkModeSwitch.addEventListener('change', () => this.toggleDarkMode());
        this.elements.viewCalendarBtn.addEventListener('click', () => this.switchView('calendar'));
        this.elements.viewListBtn.addEventListener('click', () => this.switchView('list'));
        this.elements.exportPdfBtn.addEventListener('click', () => this.exportToPdf());
        
        // Category management
        this.elements.saveCategoryBtn.addEventListener('click', () => this.saveCategory());
        this.elements.addCategoryBtn.addEventListener('click', () => this.elements.categoryModal.show());
        
        // Task list event delegation
        this.elements.taskList.addEventListener('click', (e) => {
            const target = e.target.closest('.edit-task, .complete-task');
            if (!target) return;
            
            const taskId = target.dataset.id;
            if (target.classList.contains('edit-task')) {
                this.openEditTaskModal(taskId);
            } else if (target.classList.contains('complete-task')) {
                this.toggleTaskComplete(taskId);
            }
        });
    }

    loadData() {
        try {
            const savedTasks = localStorage.getItem('tasks');
            const savedCategories = localStorage.getItem('categories');
            
            this.tasks = savedTasks ? JSON.parse(savedTasks) : [];
            this.categories = savedCategories ? JSON.parse(savedCategories) : [];
            
            // If no categories exist, use the default ones
            if (this.categories.length === 0) {
                this.categories = [
                    { id: '1', name: 'Homework', color: '#4e73df' },
                    { id: '2', name: 'Assignment', color: '#1cc88a' },
                    { id: '3', name: 'Exam Prep', color: '#f6c23e' },
                    { id: '4', name: 'Project', color: '#e74a3b' },
                    { id: '5', name: 'Reading', color: '#6f42c1' }
                ];
                this.saveData('categories');
            }
            
            this.renderTasks();
            this.renderCategories();
        } catch (error) {
            console.error('Error loading data:', error);
            // Initialize with default values if there's an error
            this.tasks = [];
            this.categories = [];
        }
    }

    saveData() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
        localStorage.setItem('categories', JSON.stringify(this.categories));
    }

    renderTasks() {
        const filteredTasks = this.filterTasks();
        if (filteredTasks.length === 0) {
            this.elements.taskList.innerHTML = `
                <div class="text-center py-5">
                    <i class="bi bi-inbox" style="font-size: 3rem; opacity: 0.5;"></i>
                    <p class="mt-3">No tasks found. Add a new task to get started!</p>
                </div>`;
        } else {
            this.elements.taskList.innerHTML = filteredTasks.map(task => this.createTaskElement(task)).join('');
        }
        
        // Update task count in the UI if needed
        const taskCount = document.getElementById('taskCount');
        if (taskCount) {
            taskCount.textContent = `${filteredTasks.length} task${filteredTasks.length !== 1 ? 's' : ''}`;
        }
    }

    // Generate a unique ID for new tasks
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Open modal to add a new task
    openAddTaskModal() {
        this.editingTaskId = null;
        this.elements.modalTitle.textContent = 'Add New Task';
        this.elements.taskForm.reset();
        this.elements.taskDueDate.value = new Date().toISOString().slice(0, 16);
        this.elements.deleteTaskBtn.style.display = 'none';
        this.elements.taskModal.show();
    }

    // Open modal to edit an existing task
    openEditTaskModal(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;

        this.editingTaskId = taskId;
        this.elements.modalTitle.textContent = 'Edit Task';
        this.elements.taskTitle.value = task.title;
        this.elements.taskDescription.value = task.description || '';
        this.elements.taskDueDate.value = task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 16) : '';
        this.elements.taskPriority.value = task.priority || 'medium';
        this.elements.taskCategory.value = task.category || '';
        this.elements.taskType.value = task.type || 'homework';
        this.elements.deleteTaskBtn.style.display = 'block';
        this.elements.taskModal.show();
    }

    // Save task (create or update)
    saveTask() {
        const taskData = {
            id: this.editingTaskId || this.generateId(),
            title: this.elements.taskTitle.value.trim(),
            description: this.elements.taskDescription.value.trim(),
            dueDate: this.elements.taskDueDate.value ? new Date(this.elements.taskDueDate.value).toISOString() : null,
            priority: this.elements.taskPriority.value,
            category: this.elements.taskCategory.value,
            type: this.elements.taskType.value,
            completed: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        if (!taskData.title) {
            alert('Please enter a task title');
            return;
        }

        if (this.editingTaskId) {
            // Update existing task
            const index = this.tasks.findIndex(t => t.id === this.editingTaskId);
            if (index !== -1) {
                taskData.completed = this.tasks[index].completed; // Preserve completion status
                taskData.createdAt = this.tasks[index].createdAt; // Preserve creation date
                this.tasks[index] = taskData;
            }
        } else {
            // Add new task
            this.tasks.unshift(taskData);
        }

        this.saveData();
        this.renderTasks();
        this.elements.taskModal.hide();
    }

    // Delete a task
    deleteTask(taskId) {
        if (!confirm('Are you sure you want to delete this task?')) return;
        
        this.tasks = this.tasks.filter(task => task.id !== taskId);
        this.saveData();
        this.renderTasks();
        this.elements.taskModal.hide();
    }

    // Toggle task completion status
    toggleTaskComplete(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            task.updatedAt = new Date().toISOString();
            this.saveData();
            this.renderTasks();
        }
    }

    // Filter tasks based on search and priority
    filterTasks() {
        const searchTerm = this.elements.taskSearch.value.toLowerCase();
        const priorityFilter = this.elements.filterPriority.value;
        
        return this.tasks.filter(task => {
            const matchesSearch = !searchTerm || 
                task.title.toLowerCase().includes(searchTerm) || 
                (task.description && task.description.toLowerCase().includes(searchTerm));
                
            const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
            
            return matchesSearch && matchesPriority;
        }).sort((a, b) => {
            // Sort by due date (earlier first), then by priority (high to low), then by creation date (newest first)
            const dateA = a.dueDate ? new Date(a.dueDate) : new Date('9999-12-31');
            const dateB = b.dueDate ? new Date(b.dueDate) : new Date('9999-12-31');
            
            if (dateA.getTime() !== dateB.getTime()) {
                return dateA - dateB;
            }
            
            const priorityOrder = { high: 3, medium: 2, low: 1 };
            if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
                return priorityOrder[b.priority] - priorityOrder[a.priority];
            }
            
            return new Date(b.createdAt) - new Date(a.createdAt);
        });
    }

    // Create HTML for a task card
    createTaskElement(task) {
        const dueDate = task.dueDate ? new Date(task.dueDate) : null;
        const formattedDate = dueDate ? dueDate.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }) : 'No due date';
        
        const priorityText = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);
        const category = this.categories.find(c => c.id === task.category);
        
        return `
            <div class="card mb-3 task-card ${task.completed ? 'completed' : ''} ${task.priority}-priority" 
                 data-task-id="${task.id}">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <h5 class="card-title d-flex align-items-center">
                                <span class="me-2">${task.title}</span>
                                <span class="badge bg-${this.getPriorityClass(task.priority)} me-2">
                                    ${priorityText}
                                </span>
                                ${category ? `<span class="badge" style="background-color: ${category.color};">
                                    ${category.name}
                                </span>` : ''}
                            </h5>
                            <p class="card-text">${task.description}</p>
                            <div class="d-flex flex-wrap">
                                <span class="badge bg-${this.getPriorityClass(task.priority)} me-2">
                                    ${task.priority}
                                </span>
                                ${task.category ? `<span class="badge bg-secondary me-2">${task.category}</span>` : ''}
                                <span class="text-muted"><i class="bi bi-calendar"></i> ${formattedDate}</span>
                                ${task.completed ? `<span class="badge bg-success ms-2">
                                    <i class="bi bi-check-circle"></i> Completed
                                </span>` : ''}
                            </div>
                        </div>
                        <div class="btn-group">
                            <button class="btn btn-sm btn-outline-primary edit-task" data-id="${task.id}" title="Edit">
                                <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-success complete-task" data-id="${task.id}" 
                                title="${task.completed ? 'Mark as Incomplete' : 'Mark as Complete'}">
                                <i class="bi ${task.completed ? 'bi-check-circle-fill' : 'bi-check-circle'}"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Render categories in the sidebar and task form
    renderCategories() {
        // Render in sidebar
        this.elements.categoryList.innerHTML = this.categories.map(category => `
            <div class="form-check">
                <input class="form-check-input category-filter" type="checkbox" 
                       value="${category.id}" id="cat-${category.id}">
                <label class="form-check-label d-flex align-items-center" for="cat-${category.id}">
                    <span class="category-badge me-2" style="background-color: ${category.color}"></span>
                    ${category.name}
                </label>
            </div>
        `).join('');

        // Render in task form
        const categorySelect = this.elements.taskCategory;
        categorySelect.innerHTML = '<option value="">Select a category</option>' +
            this.categories.map(cat => 
                `<option value="${cat.id}" data-color="${cat.color}">${cat.name}</option>`
            ).join('');
    }

    // Save a new category
    saveCategory() {
        const name = this.elements.newCategoryName.value.trim();
        const color = this.elements.categoryColor.value;
        
        if (!name) {
            alert('Please enter a category name');
            return;
        }

        const newCategory = {
            id: this.generateId(),
            name,
            color
        };

        this.categories.push(newCategory);
        this.saveData();
        this.renderCategories();
        this.elements.categoryModal.hide();
        this.elements.newCategoryName.value = '';
    }

    // Get CSS class for priority
    getPriorityClass(priority) {
        switch (priority) {
            case 'high': return 'danger';
            case 'medium': return 'warning';
            case 'low': return 'success';
            default: return 'secondary';
        }
    }

    // Toggle dark mode
    toggleDarkMode() {
        this.darkMode = this.elements.darkModeSwitch.checked;
        document.body.classList.toggle('dark-mode', this.darkMode);
        localStorage.setItem('darkMode', this.darkMode);
    }

    // Check for saved dark mode preference
    checkDarkModePreference() {
        const darkMode = localStorage.getItem('darkMode') === 'true';
        this.darkMode = darkMode;
        this.elements.darkModeSwitch.checked = darkMode;
        document.body.classList.toggle('dark-mode', darkMode);
    }

    // Switch between list and calendar views
    switchView(view) {
        this.currentView = view;
        
        if (view === 'calendar') {
            this.elements.taskListView.classList.add('d-none');
            this.elements.calendarView.classList.remove('d-none');
            this.elements.viewListBtn.classList.remove('d-none');
            this.elements.viewCalendarBtn.classList.add('d-none');
            this.initializeCalendar();
        } else {
            this.elements.taskListView.classList.remove('d-none');
            this.elements.calendarView.classList.add('d-none');
            this.elements.viewListBtn.classList.add('d-none');
            this.elements.viewCalendarBtn.classList.remove('d-none');
        }
    }

    // Initialize the calendar view
    initializeCalendar() {
        // This is a simplified version - you might want to use a library like FullCalendar
        const calendarEl = document.getElementById('calendar');
        if (!calendarEl) return;
        
        // Simple calendar implementation
        const today = new Date();
        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
            
        const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
        const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
        
        let calendarHTML = `
            <div class="calendar-header">
                <h3>${monthNames[today.getMonth()]} ${today.getFullYear()}</h3>
            </div>
            <div class="calendar-grid">
                <div class="calendar-weekdays">
                    ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => 
                        `<div class="calendar-weekday">${day}</div>`).join('')}
                </div>
                <div class="calendar-days">
        `;
        
        // Add empty cells for days before the first day of the month
        for (let i = 0; i < firstDayOfMonth; i++) {
            calendarHTML += '<div class="calendar-day empty"></div>';
        }
        
        // Add days of the month
        const days = daysInMonth(today.getFullYear(), today.getMonth());
        for (let day = 1; day <= days; day++) {
            const date = new Date(today.getFullYear(), today.getMonth(), day);
            const dayTasks = this.getTasksForDate(date);
            calendarHTML += `
                <div class="calendar-day ${day === today.getDate() ? 'today' : ''}">
                    <div class="day-number">${day}</div>
                    ${dayTasks.length > 0 ? 
                        `<div class="day-tasks">
                            ${dayTasks.slice(0, 2).map(task => 
                                `<div class="task-dot" style="background-color: ${
                                    this.categories.find(c => c.id === task.category)?.color || '#4e73df'
                                }"></div>`
                            ).join('')}
                            ${dayTasks.length > 2 ? '<div class="more-tasks">+' + (dayTasks.length - 2) + '</div>' : ''}
                        </div>` : ''
                    }
                </div>
            `;
        }
        
        calendarHTML += '</div></div>';
        calendarEl.innerHTML = calendarHTML;
    }
    
    // Get tasks for a specific date
    getTasksForDate(date) {
        return this.tasks.filter(task => {
            if (!task.dueDate) return false;
            const taskDate = new Date(task.dueDate);
            return taskDate.getDate() === date.getDate() && 
                   taskDate.getMonth() === date.getMonth() && 
                   taskDate.getFullYear() === date.getFullYear();
        });
    }
    
    // Export tasks to PDF
    exportToPdf() {
        // This is a simplified version - in a real app, you'd use a library like jsPDF
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Title
        doc.setFontSize(22);
        doc.text('My Tasks', 105, 20, { align: 'center' });
        
        // Date
        doc.setFontSize(12);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);
        
        // Tasks
        let y = 50;
        const tasks = this.filterTasks();
        
        if (tasks.length === 0) {
            doc.text('No tasks to display', 14, y);
        } else {
            tasks.forEach((task, index) => {
                if (y > 270) { // Add new page if needed
                    doc.addPage();
                    y = 20;
                }
                
                // Task title
                doc.setFontSize(14);
                doc.setFont('helvetica', 'bold');
                doc.text(`${index + 1}. ${task.title}`, 14, y);
                
                // Task details
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(10);
                y += 7;
                
                if (task.description) {
                    const splitDesc = doc.splitTextToSize(task.description, 180);
                    doc.text(splitDesc, 20, y);
                    y += splitDesc.length * 5 + 5;
                }
                
                // Task metadata
                const metadata = [
                    `Priority: ${task.priority}`,
                    task.dueDate ? `Due: ${new Date(task.dueDate).toLocaleDateString()}` : 'No due date',
                    task.category ? `Category: ${this.categories.find(c => c.id === task.category)?.name || task.category}` : '',
                    `Status: ${task.completed ? 'Completed' : 'Pending'}`
                ].filter(Boolean).join(' | ');
                
                doc.text(metadata, 20, y);
                y += 15;
                
                // Add a line between tasks
                if (index < tasks.length - 1) {
                    doc.line(14, y - 5, 196, y - 5);
                    y += 5;
                }
            });
        }
        
        // Save the PDF
        doc.save(`tasks_${new Date().toISOString().split('T')[0]}.pdf`);
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.taskManager = new TaskManagerApp();
});
