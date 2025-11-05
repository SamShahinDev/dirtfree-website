// src/hooks/use-form.ts
import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { ZodSchema, ZodError } from 'zod';
import { debounce } from '../utils/validation';

interface UseFormOptions<T> {
  schema: ZodSchema<T>;
  onSubmit: (data: T) => Promise<void>;
  initialValues?: Partial<T>;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  autoSave?: {
    key: string;
    debounceMs?: number;
  };
}

interface UseFormReturn<T> {
  values: Partial<T>;
  errors: Record<keyof T, string>;
  touched: Record<keyof T, boolean>;
  isSubmitting: boolean;
  isValid: boolean;
  isDirty: boolean;
  
  setValue: (field: keyof T, value: any) => void;
  setValues: (values: Partial<T>) => void;
  setError: (field: keyof T, error: string) => void;
  clearErrors: () => void;
  validateField: (field: keyof T) => Promise<boolean>;
  validateForm: () => Promise<boolean>;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  reset: (values?: Partial<T>) => void;
  
  getFieldProps: (field: keyof T) => {
    name: string;
    value: any;
    onChange: (value: any) => void;
    onBlur: () => void;
    error?: string;
  };
}

export function useForm<T extends Record<string, any>>(
  options: UseFormOptions<T>
): UseFormReturn<T> {
  const {
    schema,
    onSubmit,
    initialValues = {} as Partial<T>,
    validateOnChange = true,
    validateOnBlur = true,
    autoSave,
  } = options;

  // Load saved values from localStorage if autoSave is enabled
  const loadSavedValues = useCallback((): Partial<T> => {
    if (!autoSave?.key || typeof window === 'undefined') {
      return initialValues;
    }

    try {
      const saved = localStorage.getItem(autoSave.key);
      if (saved) {
        const parsedData = JSON.parse(saved);
        return { ...initialValues, ...parsedData };
      }
    } catch (error) {
      console.warn('Failed to load saved form data:', error);
    }

    return initialValues;
  }, [autoSave?.key, initialValues]);

  // Form state
  const [values, setValuesState] = useState<Partial<T>>(loadSavedValues);
  const [errors, setErrorsState] = useState<Record<keyof T, string>>({} as Record<keyof T, string>);
  const [touched, setTouchedState] = useState<Record<keyof T, boolean>>({} as Record<keyof T, boolean>);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Refs for optimization
  const initialValuesRef = useRef(loadSavedValues());
  const validationTimeouts = useRef<Map<keyof T, NodeJS.Timeout>>(new Map());

  // Auto-save functionality
  const saveToStorage = useMemo(() => {
    if (!autoSave?.key) return null;

    return debounce((data: Partial<T>) => {
      try {
        localStorage.setItem(autoSave.key, JSON.stringify(data));
      } catch (error) {
        console.warn('Failed to save form data:', error);
      }
    }, autoSave.debounceMs || 500);
  }, [autoSave]);

  // Auto-save effect
  useEffect(() => {
    if (saveToStorage) {
      saveToStorage(values);
    }
  }, [values, saveToStorage]);

  // Computed properties
  const isDirty = useMemo(() => {
    const currentValues = JSON.stringify(values);
    const initialValues = JSON.stringify(initialValuesRef.current);
    return currentValues !== initialValues;
  }, [values]);

  const isValid = useMemo(() => {
    const errorCount = Object.keys(errors).filter(key => errors[key as keyof T]).length;
    return errorCount === 0;
  }, [errors]);

  // Validation functions
  const validateField = useCallback(async (field: keyof T): Promise<boolean> => {
    const value = values[field];
    
    try {
      // Create a partial schema for single field validation
      const fieldSchema = schema.pick({ [field]: true } as any);
      await fieldSchema.parseAsync({ [field]: value });
      
      // Clear error if validation passes
      setErrorsState(prev => ({
        ...prev,
        [field]: '' as any,
      }));
      
      return true;
    } catch (error) {
      if (error instanceof ZodError) {
        const fieldError = error.errors.find(err => 
          err.path.includes(field as string)
        );
        
        if (fieldError) {
          setErrorsState(prev => ({
            ...prev,
            [field]: fieldError.message as any,
          }));
        }
      }
      
      return false;
    }
  }, [values, schema]);

  const validateForm = useCallback(async (): Promise<boolean> => {
    try {
      await schema.parseAsync(values);
      setErrorsState({} as Record<keyof T, string>);
      return true;
    } catch (error) {
      if (error instanceof ZodError) {
        const newErrors = {} as Record<keyof T, string>;
        
        error.errors.forEach((err) => {
          const fieldName = err.path[0] as keyof T;
          if (!newErrors[fieldName]) {
            newErrors[fieldName] = err.message as any;
          }
        });
        
        setErrorsState(newErrors);
      }
      
      return false;
    }
  }, [values, schema]);

  // Debounced field validation
  const debouncedValidateField = useCallback((field: keyof T) => {
    const existingTimeout = validationTimeouts.current.get(field);
    if (existingTimeout) {
      clearTimeout(existingTimeout);
    }

    const timeout = setTimeout(() => {
      validateField(field);
      validationTimeouts.current.delete(field);
    }, 300);

    validationTimeouts.current.set(field, timeout);
  }, [validateField]);

  // Form actions
  const setValue = useCallback((field: keyof T, value: any) => {
    setValuesState(prev => ({
      ...prev,
      [field]: value,
    }));

    if (validateOnChange) {
      debouncedValidateField(field);
    }
  }, [validateOnChange, debouncedValidateField]);

  const setValues = useCallback((newValues: Partial<T>) => {
    setValuesState(prev => ({
      ...prev,
      ...newValues,
    }));

    if (validateOnChange) {
      Object.keys(newValues).forEach(key => {
        debouncedValidateField(key as keyof T);
      });
    }
  }, [validateOnChange, debouncedValidateField]);

  const setError = useCallback((field: keyof T, error: string) => {
    setErrorsState(prev => ({
      ...prev,
      [field]: error as any,
    }));
  }, []);

  const clearErrors = useCallback(() => {
    setErrorsState({} as Record<keyof T, string>);
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    try {
      const isFormValid = await validateForm();
      
      if (!isFormValid) {
        // Mark all fields as touched to show validation errors
        const allTouched = Object.keys(values).reduce((acc, key) => {
          acc[key as keyof T] = true as any;
          return acc;
        }, {} as Record<keyof T, boolean>);
        
        setTouchedState(prev => ({ ...prev, ...allTouched }));
        return;
      }

      await onSubmit(values as T);
      
      // Clear auto-saved data on successful submission
      if (autoSave?.key) {
        try {
          localStorage.removeItem(autoSave.key);
        } catch (error) {
          console.warn('Failed to clear saved form data:', error);
        }
      }
      
      // Update initial values reference
      initialValuesRef.current = { ...values };
      
    } catch (error) {
      console.error('Form submission error:', error);
      // Optionally set form-level error
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  }, [values, isSubmitting, validateForm, onSubmit, autoSave]);

  const reset = useCallback((newValues?: Partial<T>) => {
    const resetValues = newValues || initialValues;
    setValuesState(resetValues);
    setErrorsState({} as Record<keyof T, string>);
    setTouchedState({} as Record<keyof T, boolean>);
    initialValuesRef.current = resetValues;

    // Clear auto-saved data
    if (autoSave?.key) {
      try {
        localStorage.removeItem(autoSave.key);
      } catch (error) {
        console.warn('Failed to clear saved form data:', error);
      }
    }

    // Clear validation timeouts
    validationTimeouts.current.forEach(timeout => clearTimeout(timeout));
    validationTimeouts.current.clear();
  }, [initialValues, autoSave]);

  // Field helper
  const getFieldProps = useCallback((field: keyof T) => {
    return {
      name: String(field),
      value: values[field] ?? '',
      onChange: (value: any) => setValue(field, value),
      onBlur: () => {
        setTouchedState(prev => ({
          ...prev,
          [field]: true as any,
        }));

        if (validateOnBlur) {
          validateField(field);
        }
      },
      error: touched[field] ? errors[field] : undefined,
    };
  }, [values, errors, touched, setValue, validateOnBlur, validateField]);

  // Cleanup effect
  useEffect(() => {
    return () => {
      validationTimeouts.current.forEach(timeout => clearTimeout(timeout));
      validationTimeouts.current.clear();
    };
  }, []);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    isValid,
    isDirty,
    setValue,
    setValues,
    setError,
    clearErrors,
    validateField,
    validateForm,
    handleSubmit,
    reset,
    getFieldProps,
  };
}

// Helper hook for handling unsaved changes warning
export function useUnsavedChangesWarning(isDirty: boolean, message?: string) {
  useEffect(() => {
    if (!isDirty) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      const confirmationMessage = message || 'You have unsaved changes. Are you sure you want to leave?';
      e.returnValue = confirmationMessage;
      return confirmationMessage;
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isDirty, message]);
}

// Utility type for extracting form field names
export type FormFieldNames<T> = keyof T;

// Utility type for form values
export type FormValues<T> = Partial<T>;

export default useForm;