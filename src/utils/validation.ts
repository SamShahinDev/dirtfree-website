// src/utils/validation.ts (additional utilities)

// Debounce utility if not already implemented
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

// Form field validation helpers
export const createFieldValidator = <T>(schema: any, field: keyof T) => {
  return async (value: any): Promise<string | null> => {
    try {
      const fieldSchema = schema.pick({ [field]: true });
      await fieldSchema.parseAsync({ [field]: value });
      return null;
    } catch (error: any) {
      return error.errors?.[0]?.message || 'Invalid value';
    }
  };
};

// Form persistence utilities
export const formStorage = {
  save: <T>(key: string, data: T): void => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(key, JSON.stringify(data));
      }
    } catch (error) {
      console.warn('Failed to save form data:', error);
    }
  },

  load: <T>(key: string): T | null => {
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : null;
      }
      return null;
    } catch (error) {
      console.warn('Failed to load form data:', error);
      return null;
    }
  },

  clear: (key: string): void => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(key);
      }
    } catch (error) {
      console.warn('Failed to clear form data:', error);
    }
  },
};