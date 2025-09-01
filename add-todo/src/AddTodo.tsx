import React, { useState, useContext } from 'react';
import { TodoContext, Button, Input } from '@todo/shared';

const AddTodo: React.FC = () => {
  const [title, setTitle] = useState('');
  const context = useContext(TodoContext);

  if (!context) {
    return (
      <div className="text-center text-gray-500">
        Todo context not available
      </div>
    );
  }

  const { addTodo } = context;

  const handleSubmit = () => {
    if (title.trim()) {
      addTodo(title);
      setTitle('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="todo-title" className="block text-sm font-medium text-gray-700 mb-2">
            What needs to be done?
          </label>
          <Input
            value={title}
            onChange={setTitle}
            placeholder="Enter your todo..."
            onKeyPress={handleKeyPress}
            className="text-base"
          />
        </div>
        
        <Button
          onClick={handleSubmit}
          disabled={!title.trim()}
          className="w-full"
        >
          Add Todo
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Tips:</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Press Enter to quickly add a todo</li>
          <li>• Keep your todos short and actionable</li>
          <li>• Use specific, measurable goals</li>
        </ul>
      </div>
    </div>
  );
};

export default AddTodo;
