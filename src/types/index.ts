export type RepairStage = 
  | 'landing'       // Stage 1: System error BRO-001
  | 'diagnostics'   // Stage 2: Diagnostic sequence
  | 'report'        // Stage 3: Engineering repair report
  | 'letter'        // Stage 4: Apology letter
  | 'final'         // Stage 5: Final assessment
  | 'synchronized'; // Stage 6: Repair complete modal

export interface DiagnosticMetric {
  id: string;
  label: string;
  value: string;
  numericTarget?: number;
  unit?: string;
  status: 'optimal' | 'warning' | 'critical' | 'infinite';
  description?: string;
}

export interface SpecificationItem {
  key: string;
  value: string;
  highlight?: boolean;
}
