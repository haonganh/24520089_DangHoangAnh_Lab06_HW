import * as Sentry from '@sentry/react';
import { onCLS, onINP, onLCP } from 'web-vitals';

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  integrations: [Sentry.browserTracingIntegration()],
  tracesSampleRate: 1.0,
  tracePropagationTargets: ['localhost', /^https:\/\/api\.s3t-lab6\.uit\.edu\.vn/],
});

export interface CoreWebVitalMetric {
  name: 'LCP' | 'INP' | 'CLS' | string;
  value: number;
}

export const trackCoreWebVitals = (metric: CoreWebVitalMetric): void => {
  const unit = metric.name === 'CLS' ? 'none' : 'millisecond';
  Sentry.setMeasurement(metric.name, metric.value, unit);
};

export const startCoreWebVitals = (): void => {
  onLCP(trackCoreWebVitals);
  onINP(trackCoreWebVitals);
  onCLS(trackCoreWebVitals);
};
