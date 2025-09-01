import { jsx as _jsx } from "react/jsx-runtime";
export const Input = ({ value, onChange, placeholder = '', type = 'text', disabled = false, className = '', onKeyPress, }) => {
    return (_jsx("input", { type: type, value: value, onChange: (e) => onChange(e.target.value), onKeyPress: onKeyPress, placeholder: placeholder, disabled: disabled, className: `w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${className}` }));
};
