import React, { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block u-label mb-2">
            {label}
            {props.required && <span className="text-accent ml-1">*</span>}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-3.5 py-2.5 bg-surface border rounded-md
            text-ink placeholder:text-muted/70
            focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent
            transition-colors duration-150
            disabled:bg-sand disabled:text-muted disabled:cursor-not-allowed
            ${error ? 'border-accent focus:ring-accent/25 focus:border-accent' : 'border-line hover:border-ink/30'}
            ${className}
          `.trim()}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-sm text-accent-dark flex items-center gap-1.5">
            <span className="inline-block w-1 h-1 bg-accent rounded-full"></span>
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="mt-1.5 text-sm text-muted">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
