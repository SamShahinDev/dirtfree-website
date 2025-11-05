// tests/e2e/forms/types.ts
export interface FormTestCase {
  formType: 'contact' | 'quote' | 'booking' | 'review';
  fields: FormFieldTest[];
  validationRules: ValidationRule[];
  submissionEndpoint: string;
  expectedResponse: {
    success: any;
    error: any;
  };
}

export interface FormFieldTest {
  selector: string;
  type: 'text' | 'email' | 'tel' | 'select' | 'date' | 'textarea';
  required: boolean;
  validValues: string[];
  invalidValues: string[];
  errorMessage: string;
}

export interface ValidationRule {
  field: string;
  rule: 'required' | 'email' | 'phone' | 'zipcode' | 'minLength' | 'maxLength';
  message: string;
  trigger: 'blur' | 'submit' | 'realtime';
}

export interface FormSubmissionData {
  formType: string;
  data: Record<string, any>;
  timestamp: string;
  userAgent: string;
}