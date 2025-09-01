import React, { useContext } from 'react';
import { TodoContext, TodoItem } from '@todo/shared';

const TodoList: React.FC = () => {
  const context = useContext(TodoContext);

  if (!context) {
    return (
      <div className="text-center text-gray-500">
        Todo context not available
      </div>
    );
  }

  const { todos, toggleTodo, deleteTodo, updateTodo } = context;

  if (todos.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-400 text-6xl mb-4">📝</div>
        <p className="text-gray-500 text-lg">No todos yet</p>
        <p className="text-gray-400 text-sm">Add your first todo to get started!</p>
      </div>
    );
  }

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center text-sm text-gray-600">
        <span>
          {completedCount} of {totalCount} completed
        </span>
        <span>
          {Math.round((completedCount / totalCount) * 100)}% done
        </span>
      </div>

      <div className="space-y-3">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList;
