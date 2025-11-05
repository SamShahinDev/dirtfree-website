// components/ui/form/textarea.tsx
import React from 'react';
import { cn } from '@/lib/utils';
import { TextareaProps } from '@/types/form';

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ 
    className, 
    label, 
    error, 
    hint, 
    required, 
    resize = 'vertical',
    rows = 4,
    ...props 
  }, ref) => {
    const textareaId = React.useId();
    const hintId = React.useId();
    const errorId = React.useId();
    
    return (
      <div className="space-y-2">
        {label && (
          <label 
            htmlFor={textareaId}
            className="block text-sm font-medium text-neutral-dark leading-none"
          >
            {label} 
            {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
          </label>
        )}
        
        <textarea
          id={textareaId}
          rows={rows}
          className={cn(
            "flex min-h-[80px] w-full rounded-lg border-2 border-neutral-gray bg-white px-3 py-2 text-sm",
            "placeholder:text-neutral-gray/60",
            "focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20",
            "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-gray/10",
            "transition-colors duration-200",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
            resize === 'none' && "resize-none",
            resize === 'vertical' && "resize-y",
            resize === 'horizontal' && "resize-x",
            resize === 'both' && "resize",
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

Textarea.displayName = 'Textarea';