// DOM Elements (will be created dynamically)
let taskInput;
let addBtn;
let taskList;
let emptyState;
let clearCompletedBtn;
let filterBtns;
let totalTasksEl;
let activeTasksEl;
let completedTasksEl;

// State
let tasks = [];
let currentFilter = 'all';
let editingTaskId = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createAppStructure();
    loadTasks();
    renderTasks();
    setupEventListeners();
});

// Create entire app structure using JavaScript
function createAppStructure() {
    // Create main container
    const container = document.createElement('div');
    container.className = 'container';
    
    // Create header
    const header = document.createElement('header');
    header.className = 'header';
    
    // Create theme toggle
    const themeToggle = document.createElement('div');
    themeToggle.className = 'theme-toggle';
    themeToggle.id = 'themeToggle';
    
    const toggleSlider = document.createElement('div');
    toggleSlider.className = 'toggle-slider';
    toggleSlider.textContent = '☀️';
    
    themeToggle.appendChild(toggleSlider);
    
    const appTitle = document.createElement('h1');
    appTitle.className = 'app-title';
    
    const icon = document.createElement('span');
    icon.className = 'icon';
    icon.textContent = '✓';
    
    appTitle.appendChild(icon);
    appTitle.appendChild(document.createTextNode(' Todo List'));
    
    const subtitle = document.createElement('p');
    subtitle.className = 'subtitle';
    subtitle.textContent = 'Stay organized and productive';
    
    header.appendChild(themeToggle);
    header.appendChild(appTitle);
    header.appendChild(subtitle);
    
    // Create stats container
    const statsContainer = document.createElement('div');
    statsContainer.className = 'stats-container';
    
    // Create stat cards
    const statCards = [
        { id: 'totalTasks', label: 'Total Tasks' },
        { id: 'activeTasks', label: 'Active' },
        { id: 'completedTasks', label: 'Completed' }
    ];
    
    statCards.forEach(stat => {
        const statCard = document.createElement('div');
        statCard.className = 'stat-card';
        
        const statNumber = document.createElement('div');
        statNumber.className = 'stat-number';
        statNumber.id = stat.id;
        statNumber.textContent = '0';
        
        const statLabel = document.createElement('div');
        statLabel.className = 'stat-label';
        statLabel.textContent = stat.label;
        
        statCard.appendChild(statNumber);
        statCard.appendChild(statLabel);
        statsContainer.appendChild(statCard);
    });
    
    // Create input section
    const inputSection = document.createElement('div');
    inputSection.className = 'input-section';
    
    const inputWrapper = document.createElement('div');
    inputWrapper.className = 'input-wrapper';
    
    taskInput = document.createElement('input');
    taskInput.type = 'text';
    taskInput.id = 'taskInput';
    taskInput.className = 'task-input';
    taskInput.placeholder = 'What do you need to do today?';
    taskInput.autocomplete = 'off';
    
    addBtn = document.createElement('button');
    addBtn.id = 'addBtn';
    addBtn.className = 'btn-add';
    
    const btnText = document.createElement('span');
    btnText.className = 'btn-text';
    btnText.textContent = 'Add Task';
    
    const btnIcon = document.createElement('span');
    btnIcon.className = 'btn-icon';
    btnIcon.textContent = '+';
    
    addBtn.appendChild(btnText);
    addBtn.appendChild(btnIcon);
    
    inputWrapper.appendChild(taskInput);
    inputWrapper.appendChild(addBtn);
    inputSection.appendChild(inputWrapper);
    
    // Create filter section
    const filterSection = document.createElement('div');
    filterSection.className = 'filter-section';
    
    const filters = [
        { filter: 'all', text: 'All', active: true },
        { filter: 'active', text: 'Active', active: false },
        { filter: 'completed', text: 'Completed', active: false }
    ];
    
    filters.forEach(filter => {
        const filterBtn = document.createElement('button');
        filterBtn.className = filter.active ? 'filter-btn active' : 'filter-btn';
        filterBtn.dataset.filter = filter.filter;
        filterBtn.textContent = filter.text;
        filterSection.appendChild(filterBtn);
    });
    
    // Create tasks container
    const tasksContainer = document.createElement('div');
    tasksContainer.className = 'tasks-container';
    
    taskList = document.createElement('ul');
    taskList.id = 'taskList';
    taskList.className = 'task-list';
    
    emptyState = document.createElement('div');
    emptyState.id = 'emptyState';
    emptyState.className = 'empty-state';
    
    const emptyIcon = document.createElement('div');
    emptyIcon.className = 'empty-icon';
    emptyIcon.textContent = '📝';
    
    const emptyText = document.createElement('p');
    emptyText.className = 'empty-text';
    emptyText.textContent = 'No tasks yet';
    
    const emptySubtext = document.createElement('p');
    emptySubtext.className = 'empty-subtext';
    emptySubtext.textContent = 'Add a task to get started!';
    
    emptyState.appendChild(emptyIcon);
    emptyState.appendChild(emptyText);
    emptyState.appendChild(emptySubtext);
    
    tasksContainer.appendChild(taskList);
    tasksContainer.appendChild(emptyState);
    
    // Create footer actions
    const footerActions = document.createElement('div');
    footerActions.className = 'footer-actions';
    
    clearCompletedBtn = document.createElement('button');
    clearCompletedBtn.id = 'clearCompleted';
    clearCompletedBtn.className = 'btn-secondary';
    clearCompletedBtn.textContent = 'Clear Completed';
    
    footerActions.appendChild(clearCompletedBtn);
    
    // Append all sections to container
    container.appendChild(header);
    container.appendChild(statsContainer);
    container.appendChild(inputSection);
    container.appendChild(filterSection);
    container.appendChild(tasksContainer);
    container.appendChild(footerActions);
    
    // Append container to body
    document.body.appendChild(container);
    
    // Store references to elements
    filterBtns = document.querySelectorAll('.filter-btn');
    totalTasksEl = document.getElementById('totalTasks');
    activeTasksEl = document.getElementById('activeTasks');
    completedTasksEl = document.getElementById('completedTasks');
}

// Event Listeners
function setupEventListeners() {
    addBtn.addEventListener('click', addOrUpdateTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addOrUpdateTask();
        }
    });
    clearCompletedBtn.addEventListener('click', clearCompletedTasks);
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            renderTasks();
        });
    });
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    const toggleSlider = themeToggle.querySelector('.toggle-slider');
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.classList.add('active');
        toggleSlider.textContent = '🌙';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        themeToggle.classList.toggle('active');
        
        if (document.body.classList.contains('dark-mode')) {
            toggleSlider.textContent = '🌙';
            localStorage.setItem('theme', 'dark');
        } else {
            toggleSlider.textContent = '☀️';
            localStorage.setItem('theme', 'light');
        }
    });
}

// Load tasks from localStorage
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Add or Update Task
function addOrUpdateTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        taskInput.focus();
        taskInput.classList.add('shake');
        setTimeout(() => taskInput.classList.remove('shake'), 500);
        return;
    }

    if (editingTaskId !== null) {
        // Update existing task
        const task = tasks.find(t => t.id === editingTaskId);
        if (task) {
            task.text = taskText;
        }
        editingTaskId = null;
        addBtn.querySelector('.btn-text').textContent = 'Add Task';
        addBtn.querySelector('.btn-icon').textContent = '+';
    } else {
        // Add new task
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false,
            createdAt: new Date().toISOString()
        };
        tasks.unshift(newTask);
    }

    taskInput.value = '';
    saveTasks();
    renderTasks();
    taskInput.focus();
}

// Toggle task completion
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

// Edit task
function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        taskInput.value = task.text;
        taskInput.focus();
        editingTaskId = id;
        addBtn.querySelector('.btn-text').textContent = 'Update';
        addBtn.querySelector('.btn-icon').textContent = '✓';
        
        // Scroll to input
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

// Clear completed tasks
function clearCompletedTasks() {
    const hasCompleted = tasks.some(t => t.completed);
    if (!hasCompleted) return;

    if (confirm('Are you sure you want to clear all completed tasks?')) {
        tasks = tasks.filter(t => !t.completed);
        saveTasks();
        renderTasks();
    }
}

// Filter tasks
function getFilteredTasks() {
    switch(currentFilter) {
        case 'active':
            return tasks.filter(t => !t.completed);
        case 'completed':
            return tasks.filter(t => t.completed);
        default:
            return tasks;
    }
}

// Update statistics
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;

    totalTasksEl.textContent = total;
    activeTasksEl.textContent = active;
    completedTasksEl.textContent = completed;

    // Disable clear completed button if no completed tasks
    clearCompletedBtn.disabled = completed === 0;
}

// Render tasks
function renderTasks() {
    const filteredTasks = getFilteredTasks();
    
    // Update statistics
    updateStats();
    
    // Clear task list
    taskList.innerHTML = '';
    
    // Show/hide empty state
    if (filteredTasks.length === 0) {
        emptyState.classList.add('show');
        return;
    } else {
        emptyState.classList.remove('show');
    }
    
    // Render each task
    filteredTasks.forEach(task => {
        const taskItem = createTaskElement(task);
        taskList.appendChild(taskItem);
    });
}

// Create task element
function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.dataset.id = task.id;
    
    li.innerHTML = `
        <div class="checkbox-wrapper">
            <input 
                type="checkbox" 
                class="task-checkbox" 
                ${task.completed ? 'checked' : ''}
                onchange="toggleTask(${task.id})"
            >
        </div>
        <span class="task-text">${escapeHtml(task.text)}</span>
        <div class="task-actions">
            <button class="btn-edit" onclick="editTask(${task.id})">Edit</button>
            <button class="btn-delete" onclick="deleteTask(${task.id})">Delete</button>
        </div>
    `;
    
    return li;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add shake animation for empty input
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    .shake {
        animation: shake 0.5s;
        border-color: var(--danger-color) !important;
    }
`;
document.head.appendChild(style);
