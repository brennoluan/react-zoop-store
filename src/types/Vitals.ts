import type { Metric, ReportOpts } from 'web-vitals';

export type VitalsMetricName = 'CLS' | 'FCP' | 'FID' | 'LCP' | 'TTFB';

export interface VitalsMetricData {
  name: VitalsMetricName;
  value: number;
  id: string;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta: number;
  timestamp: number;
  navigationType?: string;
}

export type VitalsReportCallback = (metric: VitalsMetricData) => void;

export interface VitalsConfig {
  onReport?: VitalsReportCallback;
  enableConsoleLog?: boolean;
  reportOps?: ReportOpts;
}

export type { Metric };
