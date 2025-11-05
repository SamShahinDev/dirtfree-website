// src/hooks/useBookingState.ts
import { useState, useEffect, useCallback, useRef } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { bookingApi, BookingResponse } from '../lib/api/booking';
import { 
  validateBookingStep, 
  sanitizeFormData,
  getBookingStepConfig,
  BookingFormData,
  ValidationResult
} from '../lib/utils/booking';

interface BookingStep {
  id: string;
  title: string;
  completed: boolean;
  valid: boolean;
  optional?: boolean;
}

interface BookingState {
  currentStep: number;
  steps: BookingStep[];
  formData: Partial<BookingFormData>;
  validation: ValidationResult;
  isLoading: boolean;
  error: string | null;
  autoSaveEnabled: boolean;
  lastSaved?: Date;
}

interface UseBookingStateReturn {
  state: BookingState;
  actions: {
    nextStep: () => void;
    prevStep: () => void;
    goToStep: (step: number) => void;
    updateFormData: (data: Partial<BookingFormData>) => void;
    validateCurrentStep: () => boolean;
    submitBooking: () => Promise<BookingResponse>;
    saveProgress: () => void;
    loadSavedProgress: () => void;
    clearProgress: () => void;
    resetBooking: () => void;
  };
}

interface FormDataHistory {
  past: Partial<BookingFormData>[];
  present: Partial<BookingFormData>;
  future: Partial<BookingFormData>[];
}

const AUTOSAVE_INTERVAL = 30000; // 30 seconds
const MAX_HISTORY_SIZE = 50;

const initialSteps: BookingStep[] = [
  { id: 'personal-info', title: 'Personal Information', completed: false, valid: false },
  { id: 'booking-details', title: 'Booking Details', completed: false, valid: false },
  { id: 'payment-info', title: 'Payment Information', completed: false, valid: false },
  { id: 'confirmation', title: 'Confirmation', completed: false, valid: false, optional: true },
];

const initialState: BookingState = {
  currentStep: 0,
  steps: initialSteps,
  formData: {},
  validation: { isValid: false, errors: {}, warnings: {} },
  isLoading: false,
  error: null,
  autoSaveEnabled: true,
  lastSaved: undefined,
};

export const useBookingState = (): UseBookingStateReturn => {
  const [state, setState] = useState<BookingState>(initialState);
  const [history, setHistory] = useState<FormDataHistory>({
    past: [],
    present: {},
    future: [],
  });
  
  const autoSaveTimeoutRef = useRef<NodeJS.Timeout>();
  const isSubmittingRef = useRef(false);
  
  // Local storage for persistence
  const [savedProgress, setSavedProgress] = useLocalStorage<{
    formData: Partial<BookingFormData>;
    currentStep: number;
    timestamp: string;
  } | null>('booking-progress', null);

  // Initialize state from saved progress
  useEffect(() => {
    if (savedProgress && !isSubmittingRef.current) {
      loadSavedProgress();
    }
  }, []);

  // Auto-save functionality
  useEffect(() => {
    if (state.autoSaveEnabled && Object.keys(state.formData).length > 0) {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
      
      autoSaveTimeoutRef.current = setTimeout(() => {
        saveProgress();
      }, AUTOSAVE_INTERVAL);
    }

    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, [state.formData, state.autoSaveEnabled]);

  // Add to history for undo/redo
  const addToHistory = useCallback((newFormData: Partial<BookingFormData>) => {
    setHistory(prev => ({
      past: [...prev.past, prev.present].slice(-MAX_HISTORY_SIZE),
      present: newFormData,
      future: [], // Clear future when making new changes
    }));
  }, []);

  // Validate current step
  const validateCurrentStep = useCallback((): boolean => {
    const currentStepData = state.steps[state.currentStep];
    if (!currentStepData) return false;

    const validation = validateBookingStep(
      currentStepData.id,
      state.formData
    );

    setState(prev => ({
      ...prev,
      validation,
      steps: prev.steps.map((step, index) =>
        index === prev.currentStep
          ? { ...step, valid: validation.isValid, completed: validation.isValid }
          : step
      ),
    }));

    return validation.isValid;
  }, [state.currentStep, state.formData, state.steps]);

  // Update form data
  const updateFormData = useCallback((data: Partial<BookingFormData>) => {
    setState(prev => {
      const newFormData = { ...prev.formData, ...data };
      
      // Add to history for undo/redo
      addToHistory(newFormData);
      
      return {
        ...prev,
        formData: newFormData,
        error: null, // Clear any previous errors
      };
    });
  }, [addToHistory]);

  // Navigation methods
  const nextStep = useCallback(() => {
    if (validateCurrentStep() && state.currentStep < state.steps.length - 1) {
      setState(prev => ({
        ...prev,
        currentStep: prev.currentStep + 1,
      }));
    }
  }, [state.currentStep, state.steps.length, validateCurrentStep]);

  const prevStep = useCallback(() => {
    if (state.currentStep > 0) {
      setState(prev => ({
        ...prev,
        currentStep: prev.currentStep - 1,
      }));
    }
  }, [state.currentStep]);

  const goToStep = useCallback((step: number) => {
    if (step >= 0 && step < state.steps.length) {
      // Check if all previous required steps are completed
      const canNavigateToStep = state.steps.slice(0, step).every(
        (s, index) => s.completed || s.optional || index >= step
      );

      if (canNavigateToStep) {
        setState(prev => ({
          ...prev,
          currentStep: step,
        }));
      }
    }
  }, [state.steps]);

  // Submit booking
  const submitBooking = useCallback(async (): Promise<BookingResponse> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    isSubmittingRef.current = true;

    try {
      // Validate all steps before submission
      const allStepsValid = state.steps.every(step => 
        step.valid || step.optional
      );

      if (!allStepsValid) {
        throw new Error('Please complete all required steps before submitting.');
      }

      const sanitizedData = sanitizeFormData(state.formData);
      const response = await bookingApi.submitBooking(sanitizedData);

      // Clear progress after successful submission
      clearProgress();
      
      setState(prev => ({
        ...prev,
        isLoading: false,
        steps: prev.steps.map(step => ({ ...step, completed: true })),
      }));

      return response;
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Submission failed',
      }));
      throw error;
    } finally {
      isSubmittingRef.current = false;
    }
  }, [state.formData, state.steps]);

  // Progress management
  const saveProgress = useCallback(() => {
    if (Object.keys(state.formData).length > 0) {
      setSavedProgress({
        formData: state.formData,
        currentStep: state.currentStep,
        timestamp: new Date().toISOString(),
      });
      
      setState(prev => ({
        ...prev,
        lastSaved: new Date(),
      }));
    }
  }, [state.formData, state.currentStep, setSavedProgress]);

  const loadSavedProgress = useCallback(() => {
    if (savedProgress) {
      const stepConfig = getBookingStepConfig();
      const validatedSteps = stepConfig.map(step => {
        const validation = validateBookingStep(step.id, savedProgress.formData);
        return {
          ...step,
          valid: validation.isValid,
          completed: validation.isValid,
        };
      });

      setState(prev => ({
        ...prev,
        formData: savedProgress.formData,
        currentStep: savedProgress.currentStep,
        steps: validatedSteps,
        lastSaved: new Date(savedProgress.timestamp),
      }));

      setHistory({
        past: [],
        present: savedProgress.formData,
        future: [],
      });
    }
  }, [savedProgress]);

  const clearProgress = useCallback(() => {
    setSavedProgress(null);
    if (autoSaveTimeoutRef.current) {
      clearTimeout(autoSaveTimeoutRef.current);
    }
  }, [setSavedProgress]);

  const resetBooking = useCallback(() => {
    setState(initialState);
    setHistory({
      past: [],
      present: {},
      future: [],
    });
    clearProgress();
  }, [clearProgress]);

  // Undo/Redo functionality
  const undo = useCallback(() => {
    if (history.past.length > 0) {
      const previous = history.past[history.past.length - 1];
      const newPast = history.past.slice(0, -1);

      setHistory({
        past: newPast,
        present: previous,
        future: [history.present, ...history.future],
      });

      setState(prev => ({
        ...prev,
        formData: previous,
      }));
    }
  }, [history]);

  const redo = useCallback(() => {
    if (history.future.length > 0) {
      const next = history.future[0];
      const newFuture = history.future.slice(1);

      setHistory({
        past: [...history.past, history.present],
        present: next,
        future: newFuture,
      });

      setState(prev => ({
        ...prev,
        formData: next,
      }));
    }
  }, [history]);

  // Toggle auto-save
  const toggleAutoSave = useCallback((enabled: boolean) => {
    setState(prev => ({
      ...prev,
      autoSaveEnabled: enabled,
    }));
  }, []);

  return {
    state,
    actions: {
      nextStep,
      prevStep,
      goToStep,
      updateFormData,
      validateCurrentStep,
      submitBooking,
      saveProgress,
      loadSavedProgress,
      clearProgress,
      resetBooking,
      // Additional helpful actions
      undo,
      redo,
      toggleAutoSave,
    },
  };
};

// Hook for checking if there's saved progress
export const useSavedBookingProgress = () => {
  const [savedProgress] = useLocalStorage<{
    formData: Partial<BookingFormData>;
    currentStep: number;
    timestamp: string;
  } | null>('booking-progress', null);

  return {
    hasSavedProgress: Boolean(savedProgress),
    savedAt: savedProgress?.timestamp ? new Date(savedProgress.timestamp) : null,
    savedStep: savedProgress?.currentStep ?? 0,
  };
};

export default useBookingState;