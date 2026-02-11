/**
 * StudyHaven Mock API Client
 * This provides a fallback when the backend isn't available
 */

// Local storage keys
const STORAGE_KEYS = {
    TASKS: 'studyhaven_tasks',
    NOTES: 'studyhaven_notes',
    EVENTS: 'studyhaven_events',
    USERS: 'studyhaven_users',
    CURRENT_USER: 'studyhaven_current_user'
};

// Mock data for initial setup
const MOCK_DATA = {
    tasks: [
        { id: 1, title: 'Complete math assignment', completed: false, workspaceId: 1 },
        { id: 2, title: 'Read chapter 5', completed: true, workspaceId: 1 },
        { id: 3, title: 'Prepare presentation', completed: false, workspaceId: 1 }
    ],
    notes: [
        { id: 1, title: 'Math Notes', content: 'Algebra formulas and examples', workspaceId: 1 },
        { id: 2, title: 'History Notes', content: 'Important dates and events', workspaceId: 1 }
    ],
    users: [
        { id: 1, username: 'demo', email: 'demo@example.com', password: 'password' }
    ]
};

// Initialize storage with mock data if empty
function initializeStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.TASKS)) {
        localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(MOCK_DATA.tasks));
    }
    if (!localStorage.getItem(STORAGE_KEYS.NOTES)) {
        localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(MOCK_DATA.notes));
    }
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(MOCK_DATA.users));
    }
}

// Call initialization
initializeStorage();

// Create the mock API client
const MockApiClient = {
    // Utility functions
    _getNextId(items) {
        return items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
    },
    
    // User API
    async login(email, password) {
        console 