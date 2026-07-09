import React from 'react';

interface FormTextareaProps {
  label: string;
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
}

const FormTextarea = ({ label, id, value, onChange, required }: FormTextareaProps) => {
  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        rows={4}
        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white relative z-10"
        value={value}
        onChange={onChange}
        required={required}
      ></textarea>
      <div className="absolute inset-0 bg-blue-50 rounded-xl transform scale-95 opacity-0 transition-all duration-300 peer-focus:scale-100 peer-focus:opacity-5"></div>
    </div>
  );
};

export default FormTextarea;