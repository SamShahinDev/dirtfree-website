// components/ui/form/input.tsx
import React from 'react';
import { cn } from '@/lib/utils';
import { InputProps } from '@/types/form';

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    type = 'text', 
    label, 
    error, 
    hint, 
    required, 
    icon, 
    iconPosition = 'left', 
    ...props 
  }, ref) => {
    const inputId = React.useId();
    const hintId = React.useId();
    const errorId = React.useId();
    
    return (
      <div className="space-y-2">
        {label && (
          <label 
            htmlFor={inputId}
            className="block text-sm font-medium text-neutral-dark leading-none"
          >
            {label} 
            {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
          </label>
        )}
        
        <div className="relative">
          {icon && iconPosition === 'left' && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-gray pointer-events-none">
              {icon}
            </div>
          )}
          
          <input
            id={inputId}
            type={type}
            className={cn(
              "flex h-12 w-full rounded-lg border-2 border-neutral-gray bg-white px-3 py-2 text-sm",
              "file:border-0 file:bg-transparent file:text-sm file:font-medium file:mr-4",
              "placeholder:text-neutral-gray/60",
              "focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20",
              "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-gray/10",
              "transition-colors duration-200",
              error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
              icon && iconPosition === 'left' && "pl-10",
              icon && iconPosition === 'right' && "pr-10",
              className
            )}
            ref={ref}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={cn(
              error && errorId,
              hint && hintId
            )}
            {...props}
          />
          
          {icon && iconPosition === 'right' && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-gray pointer-events-none">
              {icon}
            </div>
          )}
        </div>
        
        {(error || hint) && (
          <p 
            id={error ? errorId : hintId}
            className={cn(
              "text-sm leading-tight",
              error ? "text-red-500" : "text-neutral-gray"
            )}
            role={error ? "alert" : undefined}
          >
            {error || hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';