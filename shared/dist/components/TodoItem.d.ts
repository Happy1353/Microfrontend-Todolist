import React from 'react';
import { Todo } from '../types';
interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onUpdate: (id: string, title: string) => void;
}
export declare const TodoItem: React.FC<TodoItemProps>;
export {};
