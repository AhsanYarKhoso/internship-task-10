   // Mobile menu toggle
        document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
            document.querySelector('.nav-links').classList.toggle('active');
        });
        
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const taskForm = document.getElementById('taskForm');
    const editForm = document.getElementById('editForm');
    const tasksContainer = document.getElementById('tasksContainer');
    const filterStatus = document.getElementById('filterStatus');
    const editModal = document.getElementById('editModal');
    const closeModal = document.querySelector('.close');
    
    // Load tasks when page loads
    loadTasks();
    
    // Event Listeners
    taskForm.addEventListener('submit', handleAddTask);
    editForm.addEventListener('submit', handleEditTask);
    filterStatus.addEventListener('change', loadTasks);
    closeModal.addEventListener('click', () => editModal.style.display = 'none');
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === editModal) {
            editModal.style.display = 'none';
        }
    });
    
    // Function to load tasks
    function loadTasks() {
        const status = filterStatus.value;
        
        fetch(`view_tasks.php?status=${status}`)
            .then(response => response.json())
            .then(data => {
                displayTasks(data);
            })
            .catch(error => {
                console.error('Error:', error);
                tasksContainer.innerHTML = '<div class="error">Error loading tasks. Please try again.</div>';
            });
    }
    
    // Function to display tasks
    function displayTasks(tasks) {
        if (tasks.length === 0) {
            tasksContainer.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-clipboard-list"></i>
                    <p>No tasks found. Add a new task to get started!</p>
                </div>
            `;
            return;
        }
        
        tasksContainer.innerHTML = '';
        
        tasks.forEach(task => {
            const taskCard = document.createElement('div');
            taskCard.className = `task-card ${task.status.replace(' ', '-')}`;
            
            const date = new Date(task.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
            
            taskCard.innerHTML = `
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                <p class="task-description">${escapeHtml(task.description) || 'No description'}</p>
                <div class="task-meta">
                    <span class="task-status status-${task.status.replace(' ', '-')}">${task.status}</span>
                    <span class="task-date">${date}</span>
                </div>
                <div class="task-actions">
                    <button class="btn-edit" onclick="openEditModal(${task.id}, '${escapeHtml(task.title)}', '${escapeHtml(task.description)}', '${task.status}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteTask(${task.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            `;
            
            tasksContainer.appendChild(taskCard);
        });
    }
    
    // Function to handle adding a new task
    function handleAddTask(e) {
        e.preventDefault();
        
        const formData = new FormData(taskForm);
        
        fetch('add_task.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                taskForm.reset();
                loadTasks();
                showNotification('Task added successfully!', 'success');
            } else {
                showNotification('Error adding task: ' + data.message, 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Error adding task. Please try again.', 'error');
        });
    }
    
    // Function to handle editing a task
    function handleEditTask(e) {
        e.preventDefault();
        
        const formData = new FormData(editForm);
        
        fetch('edit_task.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                editModal.style.display = 'none';
                loadTasks();
                showNotification('Task updated successfully!', 'success');
            } else {
                showNotification('Error updating task: ' + data.message, 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Error updating task. Please try again.', 'error');
        });
    }
    
    // Function to show notification
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Create new notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add styles for notification
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.padding = '12px 20px';
        notification.style.borderRadius = '4px';
        notification.style.color = 'white';
        notification.style.fontWeight = '500';
        notification.style.zIndex = '1001';
        notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        
        if (type === 'success') {
            notification.style.background = '#2ecc71';
        } else {
            notification.style.background = '#e74c3c';
        }
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transition = 'opacity 0.5s ease';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }
    
    // Function to escape HTML to prevent XSS
    function escapeHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    // Make functions available globally for onclick attributes
    window.openEditModal = function(id, title, description, status) {
        document.getElementById('editId').value = id;
        document.getElementById('editTitle').value = title;
        document.getElementById('editDescription').value = description;
        document.getElementById('editStatus').value = status;
        editModal.style.display = 'flex';
    };
    
    window.deleteTask = function(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            const formData = new FormData();
            formData.append('id', id);
            
            fetch('delete_task.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    loadTasks();
                    showNotification('Task deleted successfully!', 'success');
                } else {
                    showNotification('Error deleting task: ' + data.message, 'error');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showNotification('Error deleting task. Please try again.', 'error');
            });
        }
    };
});