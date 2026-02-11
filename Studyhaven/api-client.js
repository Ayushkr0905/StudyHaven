/**
 * StudyHaven API Client
 * Handles all API communication with the backend
 */

// Direct URL to the backend server
const API_BASE_URL = 'http://localhost:8080/api';

const ApiClient = {
    /**
     * Common fetch wrapper with error handling
     */
    async fetchAPI(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        console.log(`Making API request to: ${url}`);
        
        try {
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error(`API error (${response.status}): ${errorText}`);
                throw new Error(`API error: ${response.status} - ${errorText || response.statusText}`);
            }

            // Check if response is JSON or text
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                return await response.json();
            }
            return await response.text();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    },

    // Test connection to the backend
    async testConnection() {
        try {
            return await this.fetchAPI('/data');
        } catch (error) {
            console.error('Backend connection test failed:', error);
            throw error;
        }
    },

    // User related API calls
    async login(email, password) {
        try {
            return await this.fetchAPI('/login', {
                method: 'POST',
                body: JSON.stringify({ email, password })
            });
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    },

    async register(username, email, password) {
        try {
            return await this.fetchAPI('/users', {
                method: 'POST',
                body: JSON.stringify({ username, email, password })
            });
        } catch (error) {
            console.error('Registration failed:', error);
            throw error;
        }
    },

    // Workspace related API calls
    async getWorkspaces(userId) {
        try {
            return await this.fetchAPI(`/workspaces/${userId}`);
        } catch (error) {
            console.error(`Failed to get workspaces for user ${userId}:`, error);
            throw error;
        }
    },

    async createWorkspace(workspace) {
        try {
            return await this.fetchAPI('/workspaces', {
                method: 'POST',
                body: JSON.stringify(workspace)
            });
        } catch (error) {
            console.error('Failed to create workspace:', error);
            throw error;
        }
    },

    // Task related API calls
    async getTasks(workspaceId) {
        try {
            console.log(`Fetching tasks for workspace ${workspaceId} from: ${API_BASE_URL}/tasks/${workspaceId}`);
            const tasks = await this.fetchAPI(`/tasks/${workspaceId}`);
            console.log(`Received ${tasks.length} tasks from API:`, tasks);
            return tasks;
        } catch (error) {
            console.error(`Failed to get tasks for workspace ${workspaceId}:`, error);
            throw error;
        }
    },

    async createTask(task) {
        try {
            // Validate task object
            if (!task || typeof task !== 'object') {
                throw new Error('Invalid task object');
            }
            
            if (!task.title || typeof task.title !== 'string') {
                throw new Error('Task title is required and must be a string');
            }
            
            // Ensure all properties have the correct types
            const validatedTask = {
                title: String(task.title),
                completed: Boolean(task.completed),
                workspaceId: Number(task.workspaceId || 1)
            };
            
            console.log('Sending task to server:', validatedTask);
            console.log('JSON payload:', JSON.stringify(validatedTask));
            
            return await this.fetchAPI('/tasks', {
                method: 'POST',
                body: JSON.stringify(validatedTask)
            });
        } catch (error) {
            console.error('Failed to create task:', error);
            throw error;
        }
    },

    async updateTask(task) {
        try {
            return await this.fetchAPI(`/tasks/${task.id}`, {
                method: 'PUT',
                body: JSON.stringify(task)
            });
        } catch (error) {
            console.error(`Failed to update task ${task.id}:`, error);
            throw error;
        }
    },

    async deleteTask(taskId) {
        try {
            return await this.fetchAPI(`/tasks/${taskId}`, {
                method: 'DELETE'
            });
        } catch (error) {
            console.error(`Failed to delete task ${taskId}:`, error);
            throw error;
        }
    },

    // Note related API calls
    async getNotes(workspaceId) {
        try {
            return await this.fetchAPI(`/notes/${workspaceId}`);
        } catch (error) {
            console.error(`Failed to get notes for workspace ${workspaceId}:`, error);
            throw error;
        }
    },

    async createNote(note) {
        try {
            return await this.fetchAPI('/notes', {
                method: 'POST',
                body: JSON.stringify(note)
            });
        } catch (error) {
            console.error('Failed to create note:', error);
            throw error;
        }
    },

    async updateNote(note) {
        try {
            return await this.fetchAPI(`/notes/${note.id}`, {
                method: 'PUT',
                body: JSON.stringify(note)
            });
        } catch (error) {
            console.error(`Failed to update note ${note.id}:`, error);
            throw error;
        }
    },

    async deleteNote(noteId) {
        try {
            return await this.fetchAPI(`/notes/${noteId}`, {
                method: 'DELETE'
            });
        } catch (error) {
            console.error(`Failed to delete note ${noteId}:`, error);
            throw error;
        }
    },

    // Event related API calls
    async getEvents(workspaceId) {
        try {
            return await this.fetchAPI(`/events/${workspaceId}`);
        } catch (error) {
            console.error(`Failed to get events for workspace ${workspaceId}:`, error);
            throw error;
        }
    },

    async createEvent(event) {
        try {
            return await this.fetchAPI('/events', {
                method: 'POST',
                body: JSON.stringify(event)
            });
        } catch (error) {
            console.error('Failed to create event:', error);
            throw error;
        }
    },

    async updateEvent(event) {
        try {
            return await this.fetchAPI(`/events/${event.id}`, {
                method: 'PUT',
                body: JSON.stringify(event)
            });
        } catch (error) {
            console.error(`Failed to update event ${event.id}:`, error);
            throw error;
        }
    },

    async deleteEvent(eventId) {
        try {
            return await this.fetchAPI(`/events/${eventId}`, {
                method: 'DELETE'
            });
        } catch (error) {
            console.error(`Failed to delete event ${eventId}:`, error);
            throw error;
        }
    }
};

// Export the API client for use in other modules
window.ApiClient = ApiClient; 