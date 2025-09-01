import { useState, useEffect } from 'react';
import { Todo, TodoContextType, TodoContext } from '@todo/shared';
import { loadTodos, saveTodos } from '@todo/shared';
import TodoList from '@todo/todo-list';
import AddTodo from '@todo/add-todo';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const savedTodos = loadTodos();
    setTodos(savedTodos);
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = (title: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title: title.trim(),
      completed: false,
      createdAt: new Date(),
    };
    setTodos(prev => [...prev, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const updateTodo = (id: string, title: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, title } : todo
      )
    );
  };

  const contextValue: TodoContextType = {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
  };

  return (
    <TodoContext.Provider value={contextValue}>
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Todo App
            </h1>
            <p className="text-gray-600">
              Built with Microfrontends Architecture
            </p>
          </header>

          <div className="max-w-4xl mx-auto">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900">
                  Add New Todo
                </h2>
                <AddTodo />
              </div>
              
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900">
                  Todo List
                </h2>
                <TodoList />
              </div>
            </div>
          </div>
        </div>
      </div>
    </TodoContext.Provider>
  );
}

export default App;
