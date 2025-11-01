class AgileBoard {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentSprint = this.loadSprint();
        this.editingTaskId = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderAllTasks();
        this.updateStats();
        this.updateSprintInfo();
    }

    setupEventListeners() {
        document.getElementById('addTaskBtn').addEventListener('click', () => this.openModal());
        document.getElementById('completeSprint').addEventListener('click', () => this.completeSprint());
        document.getElementById('clearAll').addEventListener('click', () => this.clearAll());
        
        const modal = document.getElementById('taskModal');
        document.querySelector('.close').addEventListener('click', () => this.closeModal());
        document.getElementById('cancelBtn').addEventListener('click', () => this.closeModal());
        
        window.addEventListener('click', (e) => {
            if (e.target === modal) this.closeModal();
        });

        document.getElementById('taskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveTask();
        });

        this.setupDragAndDrop();
    }

    setupDragAndDrop() {
        const taskLists = document.querySelectorAll('.task-list');
        
        taskLists.forEach(list => {
            list.addEventListener('dragover', (e) => {
                e.preventDefault();
                list.classList.add('drag-over');
            });

            list.addEventListener('dragleave', () => {
                list.classList.remove('drag-over');
            });

            list.addEventListener('drop', (e) => {
                e.preventDefault();
                list.classList.remove('drag-over');
                
                const taskId = e.dataTransfer.getData('text/plain');
                const newStatus = list.dataset.column;
                
                this.updateTaskStatus(taskId, newStatus);
            });
        });
    }

    openModal(taskId = null) {
        const modal = document.getElementById('taskModal');
        const form = document.getElementById('taskForm');
        
        if (taskId) {
            this.editingTaskId = taskId;
            const task = this.tasks.find(t => t.id === taskId);
            
            document.getElementById('modalTitle').textContent = 'Modifier la Tâche';
            document.getElementById('taskTitle').value = task.title;
            document.getElementById('taskDescription').value = task.description;
            document.getElementById('taskPoints').value = task.points;
            document.getElementById('taskPriority').value = task.priority;
            document.getElementById('taskAssignee').value = task.assignee;
        } else {
            this.editingTaskId = null;
            document.getElementById('modalTitle').textContent = 'Nouvelle Tâche';
            form.reset();
        }
        
        modal.classList.add('active');
    }

    closeModal() {
        const modal = document.getElementById('taskModal');
        modal.classList.remove('active');
        document.getElementById('taskForm').reset();
        this.editingTaskId = null;
    }

    saveTask() {
        const title = document.getElementById('taskTitle').value;
        const description = document.getElementById('taskDescription').value;
        const points = parseInt(document.getElementById('taskPoints').value);
        const priority = document.getElementById('taskPriority').value;
        const assignee = document.getElementById('taskAssignee').value;

        if (this.editingTaskId) {
            const task = this.tasks.find(t => t.id === this.editingTaskId);
            task.title = title;
            task.description = description;
            task.points = points;
            task.priority = priority;
            task.assignee = assignee;
        } else {
            const newTask = {
                id: Date.now().toString(),
                title,
                description,
                points,
                priority,
                assignee,
                status: 'backlog',
                createdAt: new Date().toISOString()
            };
            this.tasks.push(newTask);
        }

        this.saveTasks();
        this.renderAllTasks();
        this.updateStats();
        this.closeModal();
    }

    deleteTask(taskId) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
            this.tasks = this.tasks.filter(t => t.id !== taskId);
            this.saveTasks();
            this.renderAllTasks();
            this.updateStats();
        }
    }

    updateTaskStatus(taskId, newStatus) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.status = newStatus;
            this.saveTasks();
            this.renderAllTasks();
            this.updateStats();
        }
    }

    renderAllTasks() {
        const columns = ['backlog', 'todo', 'inprogress', 'done'];
        
        columns.forEach(column => {
            const taskList = document.getElementById(column);
            const tasks = this.tasks.filter(t => t.status === column);
            
            taskList.innerHTML = '';
            tasks.forEach(task => {
                taskList.appendChild(this.createTaskCard(task));
            });

            document.getElementById(`count-${column}`).textContent = tasks.length;
        });
    }

    createTaskCard(task) {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.draggable = true;
        card.dataset.taskId = task.id;

        card.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', task.id);
            card.classList.add('dragging');
        });

        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
        });

        const priorityLabels = {
            low: 'Basse',
            medium: 'Moyenne',
            high: 'Haute'
        };

        card.innerHTML = `
            <div class="task-header">
                <div class="task-title">${this.escapeHtml(task.title)}</div>
                <div class="task-actions">
                    <button class="task-btn" onclick="board.openModal('${task.id}')" title="Modifier">✏️</button>
                    <button class="task-btn" onclick="board.deleteTask('${task.id}')" title="Supprimer">🗑️</button>
                </div>
            </div>
            ${task.description ? `<div class="task-description">${this.escapeHtml(task.description)}</div>` : ''}
            <div class="task-meta">
                <span class="task-points">${task.points} pts</span>
                <span class="task-priority ${task.priority}">${priorityLabels[task.priority]}</span>
                ${task.assignee ? `<span class="task-assignee">👤 ${this.escapeHtml(task.assignee)}</span>` : ''}
            </div>
        `;

        return card;
    }

    updateStats() {
        const totalPoints = this.tasks.reduce((sum, task) => sum + task.points, 0);
        const completedPoints = this.tasks
            .filter(task => task.status === 'done')
            .reduce((sum, task) => sum + task.points, 0);
        const completionRate = totalPoints > 0 ? Math.round((completedPoints / totalPoints) * 100) : 0;

        document.getElementById('totalPoints').textContent = totalPoints;
        document.getElementById('completedPoints').textContent = completedPoints;
        document.getElementById('completionRate').textContent = `${completionRate}%`;
    }

    updateSprintInfo() {
        document.getElementById('sprintNumber').textContent = this.currentSprint.number;
        document.getElementById('velocity').textContent = this.currentSprint.velocity;
    }

    completeSprint() {
        if (confirm('Terminer le sprint actuel et commencer un nouveau ?')) {
            const completedPoints = this.tasks
                .filter(task => task.status === 'done')
                .reduce((sum, task) => sum + task.points, 0);

            this.currentSprint.velocity = completedPoints;
            this.currentSprint.number += 1;

            this.tasks = this.tasks.filter(task => task.status !== 'done');
            
            this.tasks.forEach(task => {
                if (task.status === 'inprogress') {
                    task.status = 'todo';
                }
            });

            this.saveTasks();
            this.saveSprint();
            this.renderAllTasks();
            this.updateStats();
            this.updateSprintInfo();

            alert(`Sprint terminé ! Vélocité: ${completedPoints} points\nNouveau Sprint: ${this.currentSprint.number}`);
        }
    }

    clearAll() {
        if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les données ?')) {
            this.tasks = [];
            this.currentSprint = { number: 1, velocity: 0 };
            this.saveTasks();
            this.saveSprint();
            this.renderAllTasks();
            this.updateStats();
            this.updateSprintInfo();
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    loadTasks() {
        const saved = localStorage.getItem('agileTasks');
        return saved ? JSON.parse(saved) : this.getDefaultTasks();
    }

    saveTasks() {
        localStorage.setItem('agileTasks', JSON.stringify(this.tasks));
    }

    loadSprint() {
        const saved = localStorage.getItem('agileSprint');
        return saved ? JSON.parse(saved) : { number: 1, velocity: 0 };
    }

    saveSprint() {
        localStorage.setItem('agileSprint', JSON.stringify(this.currentSprint));
    }

    getDefaultTasks() {
        return [
            {
                id: '1',
                title: 'Créer la page d\'accueil',
                description: 'Développer la page d\'accueil avec le design responsive',
                points: 5,
                priority: 'high',
                assignee: 'Marie',
                status: 'inprogress',
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                title: 'Configurer la base de données',
                description: 'Mettre en place PostgreSQL et les migrations',
                points: 8,
                priority: 'high',
                assignee: 'Ahmed',
                status: 'todo',
                createdAt: new Date().toISOString()
            },
            {
                id: '3',
                title: 'Implémenter l\'authentification',
                description: 'Système de login/logout avec JWT',
                points: 13,
                priority: 'high',
                assignee: '',
                status: 'backlog',
                createdAt: new Date().toISOString()
            },
            {
                id: '4',
                title: 'Créer les tests unitaires',
                description: 'Tests pour les composants principaux',
                points: 5,
                priority: 'medium',
                assignee: 'Sophie',
                status: 'todo',
                createdAt: new Date().toISOString()
            },
            {
                id: '5',
                title: 'Documentation API',
                description: 'Documenter tous les endpoints REST',
                points: 3,
                priority: 'low',
                assignee: '',
                status: 'backlog',
                createdAt: new Date().toISOString()
            }
        ];
    }
}

let board;
document.addEventListener('DOMContentLoaded', () => {
    board = new AgileBoard();
});
