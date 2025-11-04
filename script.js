const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const tasksList = document.getElementById('tasks-list');
    const totalTasksEl = document.getElementById('total-tasks');
    const completedTasksEl = document.getElementById('completed-tasks');

    let tasks = [];

    // Load tasks from localStorage
    function loadTasks() {
      const saved = localStorage.getItem('todo-tasks');
      if (saved) {
        tasks = JSON.parse(saved);
        renderTasks();
      }
    }

    // Save tasks to localStorage
    function saveTasks() {
      localStorage.setItem('todo-tasks', JSON.stringify(tasks));
    }

    // Add new task
    function addTask() {
      const text = taskInput.value.trim();
      if (text === '') return;

      const newTask = {
        id: Date.now(),
        text: text,
        completed: false
      };

      tasks.push(newTask);
      taskInput.value = '';
      renderTasks();
      saveTasks();
    }

    // Toggle task completion
    function toggleComplete(id) {
      tasks = tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      );
      renderTasks();
      saveTasks();
    }

    // Delete task
    function deleteTask(id) {
      tasks = tasks.filter(task => task.id !== id);
      renderTasks();
      saveTasks();
    }

    // Render all tasks
    function renderTasks() {
      if (tasks.length === 0) {
        tasksList.innerHTML = '<p class="empty-state">No tasks yet. Add one above!</p>';
        updateStats();
        return;
      }

      tasksList.innerHTML = tasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}">
          <span class="task-text">${task.text}</span>
          <div class="task-actions">
            <button class="btn complete-btn" onclick="toggleComplete(${task.id})">
              ${task.completed ? 'Undo' : 'Done'}
            </button>
            <button class="btn delete-btn" onclick="deleteTask(${task.id})">
              Delete
            </button>
          </div>
        </div>
      `).join('');

      updateStats();
    }

    // Update stats
    function updateStats() {
      const completed = tasks.filter(t => t.completed).length;
      totalTasksEl.textContent = tasks.length;
      completedTasksEl.textContent = completed;
    }

    // Event Listeners
    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') addTask();
    });

    // Initialize
    loadTasks();