export interface Todo {
    id: string;
    title: string;
    completed: boolean;
    createdAt: Date;
}
export interface TodoContextType {
    todos: Todo[];
    addTodo: (title: string) => void;
    toggleTodo: (id: string) => void;
    deleteTodo: (id: string) => void;
    updateTodo: (id: string, title: string) => void;
}
