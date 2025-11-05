// components/ui/form/select.tsx
import React from 'react';
import { cn } from '@/lib/utils';
import { SelectProps } from '@/types/form';
import { ChevronDown } from 'lucide-react';

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ 
    label, 
    error, 
    hint, 
    required, 
    options, 
    placeholder, 
    value, 
    onChange, 
    className,
    ...props 
  }, ref) => {
    const selectId = React.useId();
    const hintId = React.useId();
    const errorId = React.useId();
    
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      onChange?.(e.target.value);
    };
    
    return (
      <div className="space-y-2">
        {label && (
          <label 
            htmlFor={selectId}
            className="block text-sm font-medium text-neutral-dark leading-none"
          >
            {label} 
            {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
          </label>
        )}
        
        <div className="relative">
          <select
            id={selectId}
            value={value}
            onChange={handleChange}
            className={cn(
              "flex h-12 w-full rounded-lg border-2 border-neutral-gray bg-white px-3 py-2 text-sm",
              "focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20",
              "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-gray/10",
              "transition-colors duration-200",
              "appearance-none pr-10 cursor-pointer",
              error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
              !value && placeholder && "text-neutral-gray/60",
              className
            )}
            ref={ref}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={cn(
              error && errorId,
              hint && hintId
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled hidden>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
                className="text-neutral-dark"
              >
                {option.label}
              </option>
            ))}
          </select>
          
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-gray pointer-events-none">
            <ChevronDown className="h-4 w-4" />
          </div>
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

Select.displayName = 'Select';