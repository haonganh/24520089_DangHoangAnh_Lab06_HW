import { z } from 'zod';

export const ViolationSchema = z.object({
  type: z.enum(['unlabeled-button', 'missing-label', 'heading-hierarchy']),
  message: z.string().min(1),
  selector: z.string().min(1),
  level: z.number().int().positive().optional(),
});

export const ScanFindingSchema = z.object({
  type: z.enum(['exposed-secret', 'uncommitted-env']),
  file: z.string(),
  line: z.number().int().positive(),
  message: z.string(),
  redactedMatch: z.string(),
});

export type Violation = z.infer<typeof ViolationSchema>;
export type ScanFinding = z.infer<typeof ScanFindingSchema>;

export interface A11ySnapshotNode {
  role?: string;
  name?: string;
  level?: number;
  children?: A11ySnapshotNode[];
}

export interface ToolTextResult {
  [key: string]: unknown;
  content: [{ type: 'text'; text: string }];
  structuredContent?: Record<string, unknown>;
  isError?: boolean;
}

export const errorResult = (message: string): ToolTextResult => ({
  isError: true,
  content: [{ type: 'text', text: message }],
});
