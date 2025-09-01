import React from 'react';
interface InputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    type?: 'text' | 'email' | 'password';
    disabled?: boolean;
    className?: string;
    onKeyPress?: (e: React.KeyboardEvent) => void;
}
export declare const Input: React.FC<InputProps>;
export {};
