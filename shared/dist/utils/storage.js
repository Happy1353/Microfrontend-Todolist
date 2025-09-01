const STORAGE_KEY = 'todos';
export const loadTodos = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const todos = JSON.parse(stored);
            return todos.map((todo) => ({
                ...todo,
                createdAt: new Date(todo.createdAt),
            }));
        }
    }
    catch (error) {
        console.error('Error loading todos:', error);
    }
    return [];
};
export const saveTodos = (todos) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }
    catch (error) {
        console.error('Error saving todos:', error);
    }
};
