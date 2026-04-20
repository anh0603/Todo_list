document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addButton = document.getElementById('addButton');
    const taskList = document.getElementById('taskList');
    const emptyState = document.getElementById('emptyState');
    const clearAllBtn = document.getElementById('clearAllBtn');

    // Load state from localStorage
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Initialize UI
    tasks.forEach(task => renderTask(task));
    updateUI();

    // Event Listeners
    addButton.addEventListener('click', addTask);
    
    // Press Enter to add task
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Clear all tasks
    clearAllBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all tasks?')) {
            const listItems = taskList.querySelectorAll('li');
            listItems.forEach(item => item.classList.add('task-removing'));
            
            setTimeout(() => {
                tasks = [];
                saveTasks();
                taskList.innerHTML = '';
                updateUI();
            }, 300);
        }
    });

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function addTask() {
        const text = taskInput.value.trim();
        if (text === '') return;

        const newTask = {
            id: Date.now().toString(),
            text: text,
            completed: false
        };

        tasks.push(newTask);
        taskInput.value = '';
        saveTasks();
        
        renderTask(newTask);
        updateUI();
    }

    function removeTask(id, element) {
        // Add removing animation class
        element.classList.add('task-removing');
        
        // Wait for animation to finish before removing from DOM
        setTimeout(() => {
            tasks = tasks.filter(task => task.id !== id);
            saveTasks();
            element.remove();
            updateUI();
        }, 300); // Matches the CSS animation duration
    }

    function renderTask(task) {
        const li = document.createElement('li');
        li.dataset.id = task.id;
        if (task.completed) {
            li.classList.add('task-completed');
        }

        const checkboxContainer = document.createElement('label');
        checkboxContainer.className = 'checkbox-container';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        checkbox.setAttribute('aria-label', 'Mark as complete');
        
        checkbox.addEventListener('change', () => {
            task.completed = checkbox.checked;
            if (task.completed) {
                li.classList.add('task-completed');
            } else {
                li.classList.remove('task-completed');
            }
            saveTasks();
        });

        checkboxContainer.appendChild(checkbox);

        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.setAttribute('aria-label', 'Delete task');
        deleteBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
        `;

        deleteBtn.addEventListener('click', () => removeTask(task.id, li));

        li.appendChild(checkboxContainer);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    }

    function updateUI() {
        if (tasks.length === 0) {
            emptyState.classList.add('visible');
            emptyState.style.display = 'flex';
            clearAllBtn.classList.remove('visible');
        } else {
            emptyState.classList.remove('visible');
            emptyState.style.display = 'none';
            clearAllBtn.classList.add('visible');
        }
    }
});
