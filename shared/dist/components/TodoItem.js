import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
export const TodoItem = ({ todo, onToggle, onDelete, onUpdate, }) => {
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
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSave();
        }
        else if (e.key === 'Escape') {
            handleCancel();
        }
    };
    return (_jsxs("div", { className: "flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow", children: [_jsx("input", { type: "checkbox", checked: todo.completed, onChange: () => onToggle(todo.id), className: "w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" }), _jsx("div", { className: "flex-1", children: isEditing ? (_jsx(Input, { value: editTitle, onChange: setEditTitle, onKeyPress: handleKeyPress, className: "text-sm" })) : (_jsx("span", { className: `text-sm ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`, children: todo.title })) }), _jsx("div", { className: "flex gap-2", children: isEditing ? (_jsxs(_Fragment, { children: [_jsx(Button, { onClick: handleSave, variant: "primary", className: "text-xs px-2 py-1", children: "Save" }), _jsx(Button, { onClick: handleCancel, variant: "secondary", className: "text-xs px-2 py-1", children: "Cancel" })] })) : (_jsxs(_Fragment, { children: [_jsx(Button, { onClick: () => setIsEditing(true), variant: "secondary", className: "text-xs px-2 py-1", children: "Edit" }), _jsx(Button, { onClick: () => onDelete(todo.id), variant: "danger", className: "text-xs px-2 py-1", children: "Delete" })] })) })] }));
};
