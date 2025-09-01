import React, { useState } from 'react';
import { Todo } from '../types';
import { Button } from './Button';
import { Input } from './Input';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onDelete,
  onUpdate,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(todo.id, editTitle.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
      />
      
      <div className="flex-1">
        {isEditing ? (
          <Input
            value={editTitle}
            onChange={setEditTitle}
            onKeyPress={handleKeyPress}
            className="text-sm"
          />
        ) : (
          <span
            className={`text-sm ${
              todo.completed ? 'line-through text-gray-500' : 'text-gray-900'
            }`}
          >
            {todo.title}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        {isEditing ? (
          <>
            <Button onClick={handleSave} variant="primary" className="text-xs px-2 py-1">
              Save
            </Button>
            <Button onClick={handleCancel} variant="secondary" className="text-xs px-2 py-1">
              Cancel
            </Button>
          </>
        ) : (
          <>
            <Button
              onClick={() => setIsEditing(true)}
              variant="secondary"
              className="text-xs px-2 py-1"
            >
              Edit
            </Button>
            <Button
              onClick={() => onDelete(todo.id)}
              variant="danger"
              className="text-xs px-2 py-1"
            >
              Delete
            </Button>
          </>
        )}
      </div>
    </div>
  );
};
