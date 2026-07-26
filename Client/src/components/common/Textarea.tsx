import React, { forwardRef } from "react";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  helpText?: string;
  register?: {
    onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onBlur: (event: React.FocusEvent<HTMLTextAreaElement>) => void;
    name: string;
    ref: (instance: HTMLTextAreaElement | null) => void;
  };
  isSubmitting?: boolean;
  showCharCount?: boolean;
  maxLength?: number;
  currentLength?: number;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      required = false,
      optional = false,
      helpText,
      register,
      isSubmitting = false,
      showCharCount = false,
      maxLength,
      currentLength = 0,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, "-");
    
    const textareaClassName = `w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow resize-none ${
      error ? "border-red-500" : "border-gray-300"
    } ${isSubmitting ? "bg-gray-50 cursor-not-allowed" : ""} ${className || ""}`;

    return (
      <div>
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
            {optional && (
              <span className="text-gray-400 text-xs ml-1">(Optional)</span>
            )}
          </label>
        )}
        
        <textarea
          id={textareaId}
          ref={ref}
          disabled={isSubmitting}
          className={textareaClassName}
          {...(register || {})}
          {...props}
        />
        
        <div className="flex justify-between items-center mt-1">
          <div>
            {helpText && (
              <p className="text-gray-500 text-xs">{helpText}</p>
            )}
            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}
          </div>
          {showCharCount && maxLength && (
            <p className="text-gray-400 text-xs">
              {currentLength} / {maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export default Textarea;