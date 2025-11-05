// components/ui/form/checkbox.tsx
import React from 'react';
import { cn } from '@/lib/utils';
import { CheckboxProps } from '@/types/form';
import { Check, Minus } from 'lucide-react';

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ 
    className, 
    label, 
    description, 
    error, 
    indeterminate = false,
    checked,
    ...props 
  }, ref) => {
    const checkboxId = React.useId();
    const errorId = React.useId();
    const internalRef = React.useRef<HTMLInputElement>(null);
    
    const checkboxRef = (ref as React.RefObject<HTMLInputElement>) || internalRef;
    
    React.useEffect(() => {
      if (checkboxRef.current) {
        checkboxRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate, checkboxRef]);
    
    return (
      <div className="space-y-2">
        <div className="flex items-start space-x-3">
          <div className="relative flex items-center justify-center">
            <input
              id={checkboxId}
              type="checkbox"
              className={cn(
                "h-5 w-5 rounded border-2 border-neutral-gray bg-white",
                "focus:outline-none focus:ring-2 focus:ring-primary-blue/20 focus:ring-offset-2",
                "checked:bg-primary-blue checked:border-primary-blue",
                "disabled:cursor-not-allowed disabled:opacity-50",
                "transition-colors duration-200 cursor-pointer",
                error && "border-red-500",
                "appearance-none",
                className
              )}
              ref={checkboxRef}
              checked={checked}
              aria-invalid={error ? 'true' : 'false'}
              aria-describedby={error ? errorId : undefined}
              {...props}
            />
            
            {(checked || indeterminate) && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {indeterminate ? (
                  <Minus className="h-3 w-3 text-white" />
                ) : (
                  <Check className="h-3 w-3 text-white" />
                )}
              </div>
            )}
          </div>
          
          {(label || description) && (
            <div className="flex-1 min-w-0">
              {label && (
                <label
                  htmlFor={checkboxId}
                  className="block text-sm font-medium text-neutral-dark cursor-pointer leading-tight"
                >
                  {label}
                </label>
              )}
              {description && (
                <p className="text-sm text-neutral-gray mt-1 leading-tight">
                  {description}
                </p>
              )}
            </div>
          )}
        </div>
        
        {error && (
          <p 
            id={errorId}
            className="text-sm text-red-500 leading-tight ml-8"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';