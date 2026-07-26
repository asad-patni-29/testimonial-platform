import React, { forwardRef } from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  helpText?: string;
  register?: {
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: (event: React.FocusEvent<HTMLInputElement>) => void;
    name: string;
    ref: (instance: HTMLInputElement | null) => void;
  };
  isSubmitting?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      required = false,
      optional = false,
      helpText,
      register,
      isSubmitting = false,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
    
    const inputClassName = `w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow ${
      error ? "border-red-500" : "border-gray-300"
    } ${isSubmitting ? "bg-gray-50 cursor-not-allowed" : ""} ${className || ""}`;

    return (
      <div>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
            {optional && (
              <span className="text-gray-400 text-xs ml-1">(Optional)</span>
            )}
          </label>
        )}
        
        <input
          id={inputId}
          ref={ref}
          disabled={isSubmitting}
          className={inputClassName}
          {...(register || {})}
          {...props}
        />
        
        {helpText && (
          <p className="text-gray-500 text-xs mt-1">{helpText}</p>
        )}
        
        {error && (
          <p className="text-red-500 text-sm mt-1">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;