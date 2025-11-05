export interface WCAGTestResults {
  level: 'A' | 'AA' | 'AAA';
  violations: AccessibilityViolation[];
  warnings: AccessibilityWarning[];
  passedRules: string[];
  score: number; // percentage
  testedElements: number;
  timestamp: string;
  url: string;
}

export interface AccessibilityViolation {
  rule: string;
  severity: 'critical' | 'serious' | 'moderate' | 'minor';
  element: string;
  description: string;
  howToFix: string;
  wcagReference: string;
  impact: string;
  selector: string;
  html: string;
}

export interface AccessibilityWarning {
  rule: string;
  element: string;
  description: string;
  recommendation: string;
  selector: string;
}

export interface KeyboardNavigationTest {
  element: string;
  focusable: boolean;
  tabIndex: number | null;
  visualFocus: boolean;
  enterKeyAction: string | null;
  spaceKeyAction: string | null;
  arrowKeyActions: string[] | null;
  escapeKeyAction: string | null;
  role: string;
  accessible: boolean;
}

export interface ScreenReaderTest {
  element: string;
  role: string;
  label: string;
  description: string;
  state: string;
  announcement: string;
  accessible: boolean;
  ariaAttributes: Record<string, string>;
}

export interface ColorContrastResult {
  element: string;
  foreground: string;
  background: string;
  ratio: number;
  level: 'AA' | 'AAA' | 'fail';
  minimumRatio: number;
}

export interface AccessibilityTestConfig {
  wcagLevel: 'A' | 'AA' | 'AAA';
  includeExperimental: boolean;
  skipRules: string[];
  context: string;
  timeout: number;
}