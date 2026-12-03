(() => {
    const form = document.getElementById('taskForm');
    const taskInput = document.getElementById('taskInput');
    const taskPriority = document.getElementById('taskPriority');
    const formError = document.getElementById('taskFormError');
    const listEl = document.getElementById('tasksList');
    const emptyState = document.getElementById('emptyState');
    const sortSelect = document.getElementById('sortTasks');

    const totalEl = document.getElementById('totalTasks');
    const completedEl = document.getElementById('completedTasks');
    const pendingEl = document.getElementById('pendingTasks');
    const progressLabel = document.getElementById('taskProgressLabel');
    const progressBar = document.getElementById('taskProgressBar');
    const progressFill = document.getElementById('taskProgressFill');

    const editDialog = document.getElementById('editTaskDialog');
    const editForm = document.getElementById('editTaskForm');
    const editInput = document.getElementById('editTaskInput');
    const editPriority = document.getElementById('editTaskPriority');
    const editError = document.getElementById('editTaskError');
    const cancelEditBtn = document.getElementById('cancelEdit');

    if (!form || !listEl) return;

    const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };
    const PRIORITY_LABEL = { high: 'High', medium: 'Medium', low: 'Low' };

    function normalizePriority(value) {
        return value === 'low' || value === 'high' ? value : 'medium';
    }

    const storedTasks = Taskly.storage.getJSON('tasks', []);
    let tasks = Array.isArray(storedTasks)
        ? storedTasks.map((t) => ({
            id: t.id,
            text: String(t.text || ''),
            completed: Boolean(t.completed),
            priority: normalizePriority(t.priority),
            createdAt: t.createdAt || new Date().toISOString()
        }))
        : [];

    let editingId = null;
    let draggedId = null;

    function save() {
        Taskly.storage.setJSON('tasks', tasks);
    }

    function showError(el, message) {
        if (!message) {
            el.textContent = '';
            el.classList.add('hidden');
            return;
        }
        el.textContent = message;
        el.classList.remove('hidden');
    }

    function isDuplicate(text, excludeId = null) {
        const target = text.toLowerCase();
        return tasks.some((t) => t.id !== excludeId && t.text.toLowerCase() === target);
    }

    function renderStats() {
        const total = tasks.length;
        const done = tasks.filter((t) => t.completed).length;
        const pending = total - done;
        const percent = total > 0 ? Math.round((done / total) * 100) : 0;

        totalEl.textContent = String(total);
        completedEl.textContent = String(done);
        pendingEl.textContent = String(pending);
        progressLabel.textContent = `${done} of ${total} completed (${percent}%)`;
        progressBar.setAttribute('aria-valuenow', String(percent));
        progressFill.style.width = `${percent}%`;
    }

    function renderTaskItem(task, index) {
        const priority = normalizePriority(task.priority);
        const safeText = Taskly.escapeHtml(task.text);
        const isFirst = index === 0;
        const isLast = index === tasks.length - 1;

        const li = document.createElement('li');
        li.className = `task-card flex flex-wrap sm:flex-nowrap items-start sm:items-center gap-3 ${task.completed ? 'task-completed' : ''}`;
        li.draggable = true;
        li.dataset.id = String(task.id);

        li.innerHTML = `
            <input
                type="checkbox"
                class="task-checkbox mt-0.5 sm:mt-0"
                data-action="toggle"
                aria-label="Mark ${safeText} as ${task.completed ? 'incomplete' : 'complete'}"
                ${task.completed ? 'checked' : ''}
            >
            <div class="flex-1 min-w-0">
                <p class="task-text text-sm sm:text-base font-semibold leading-snug break-words">${safeText}</p>
                <div class="mt-1.5 flex items-center gap-2">
                    <span class="priority-badge priority-${priority}">${PRIORITY_LABEL[priority]}</span>
                </div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
                <button
                    type="button"
                    class="icon-btn"
                    data-action="move-up"
                    aria-label="Move ${safeText} up"
                    ${isFirst ? 'disabled' : ''}
                >
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="18 15 12 9 6 15" />
                    </svg>
                </button>
                <button
                    type="button"
                    class="icon-btn"
                    data-action="move-down"
                    aria-label="Move ${safeText} down"
                    ${isLast ? 'disabled' : ''}
                >
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </button>
                <button
                    type="button"
                    class="icon-btn"
                    data-action="edit"
                    aria-label="Edit ${safeText}"
                >
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
                    </svg>
                </button>
                <button
                    type="button"
                    class="icon-btn icon-btn-danger"
                    data-action="delete"
                    aria-label="Delete ${safeText}"
                >
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                    </svg>
                </button>
            </div>
        `;

        return li;
    }

    function render() {
        listEl.innerHTML = '';
        emptyState.classList.toggle('hidden', tasks.length > 0);

        tasks.forEach((task, index) => {
            listEl.appendChild(renderTaskItem(task, index));
        });

        renderStats();
    }

    function addTask(event) {
        event.preventDefault();
        const text = taskInput.value.trim();

        if (!text) {
            showError(formError, 'Please enter a task description.');
            taskInput.focus();
            return;
        }

        if (isDuplicate(text)) {
            showError(formError, 'That task is already on your list.');
            taskInput.focus();
            return;
        }

        showError(formError, '');
        tasks.push({
            id: Date.now(),
            text,
            completed: false,
            priority: normalizePriority(taskPriority.value),
            createdAt: new Date().toISOString()
        });

        save();
        render();
        taskInput.value = '';
        taskInput.focus();
        Taskly.toast('Task added.', { type: 'success' });
    }

    function moveTask(id, delta) {
        const index = tasks.findIndex((t) => t.id === id);
        const target = index + delta;
        if (index < 0 || target < 0 || target >= tasks.length) return;

        const [moved] = tasks.splice(index, 1);
        tasks.splice(target, 0, moved);
        save();
        render();
    }

    function deleteTask(id) {
        const index = tasks.findIndex((t) => t.id === id);
        if (index < 0) return;

        const [removed] = tasks.splice(index, 1);
        save();
        render();

        Taskly.toast('Task deleted.', {
            type: 'info',
            actionLabel: 'Undo',
            duration: 4500,
            onAction: () => {
                tasks.splice(Math.min(index, tasks.length), 0, removed);
                save();
                render();
            }
        });
    }

    function openEdit(id) {
        const task = tasks.find((t) => t.id === id);
        if (!task) return;

        editingId = id;
        editInput.value = task.text;
        editPriority.value = normalizePriority(task.priority);
        showError(editError, '');
        editDialog.showModal();
        editInput.focus();
    }

    function saveEdit(event) {
        event.preventDefault();
        const text = editInput.value.trim();

        if (!text) {
            showError(editError, 'Task description cannot be empty.');
            editInput.focus();
            return;
        }

        if (isDuplicate(text, editingId)) {
            showError(editError, 'Another task already has that name.');
            editInput.focus();
            return;
        }

        const task = tasks.find((t) => t.id === editingId);
        if (task) {
            task.text = text;
            task.priority = normalizePriority(editPriority.value);
            save();
            render();
            Taskly.toast('Task updated.', { type: 'success' });
        }

        editDialog.close();
    }

    function sortTasks() {
        const mode = sortSelect.value;

        if (mode === 'priority') {
            tasks.sort((a, b) => PRIORITY_RANK[normalizePriority(a.priority)] - PRIORITY_RANK[normalizePriority(b.priority)]);
        } else if (mode === 'name') {
            tasks.sort((a, b) => a.text.localeCompare(b.text));
        } else if (mode === 'completed') {
            tasks.sort((a, b) => Number(b.completed) - Number(a.completed));
        } else if (mode === 'incomplete') {
            tasks.sort((a, b) => Number(a.completed) - Number(b.completed));
        } else {
            tasks.sort((a, b) => a.id - b.id);
        }

        save();
        render();
    }

    Taskly.bindDialog(editDialog);
    editDialog.addEventListener('close', () => {
        editingId = null;
        showError(editError, '');
    });

    form.addEventListener('submit', addTask);
    taskInput.addEventListener('input', () => showError(formError, ''));
    sortSelect.addEventListener('change', sortTasks);
    editForm.addEventListener('submit', saveEdit);
    cancelEditBtn.addEventListener('click', () => editDialog.close());

    listEl.addEventListener('change', (event) => {
        if (event.target.dataset.action !== 'toggle') return;
        const card = event.target.closest('.task-card');
        if (!card) return;

        const id = Number(card.dataset.id);
        const task = tasks.find((t) => t.id === id);
        if (!task) return;

        task.completed = event.target.checked;
        save();
        render();
    });

    listEl.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-action]');
        const card = event.target.closest('.task-card');
        if (!btn || !card) return;

        const id = Number(card.dataset.id);
        const action = btn.dataset.action;

        if (action === 'move-up') moveTask(id, -1);
        if (action === 'move-down') moveTask(id, 1);
        if (action === 'edit') openEdit(id);
        if (action === 'delete') deleteTask(id);
    });

    listEl.addEventListener('dragstart', (event) => {
        const card = event.target.closest('.task-card');
        if (!card) return;
        draggedId = Number(card.dataset.id);
        card.classList.add('dragging');
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', String(draggedId));
    });

    listEl.addEventListener('dragend', () => {
        draggedId = null;
        listEl.querySelectorAll('.task-card').forEach((card) => {
            card.classList.remove('dragging', 'drag-over');
        });
    });

    listEl.addEventListener('dragover', (event) => {
        const card = event.target.closest('.task-card');
        if (!card || draggedId === null) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';

        listEl.querySelectorAll('.task-card.drag-over').forEach((el) => {
            if (el !== card) el.classList.remove('drag-over');
        });

        if (Number(card.dataset.id) !== draggedId) {
            card.classList.add('drag-over');
        }
    });

    listEl.addEventListener('drop', (event) => {
        const targetCard = event.target.closest('.task-card');
        if (!targetCard || draggedId === null) return;
        event.preventDefault();

        const targetId = Number(targetCard.dataset.id);
        if (targetId === draggedId) return;

        const fromIndex = tasks.findIndex((t) => t.id === draggedId);
        const toIndex = tasks.findIndex((t) => t.id === targetId);
        if (fromIndex < 0 || toIndex < 0) return;

        const [moved] = tasks.splice(fromIndex, 1);
        tasks.splice(toIndex, 0, moved);
        save();
        render();
    });

    render();
})();
