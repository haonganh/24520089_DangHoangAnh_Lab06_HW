import { ToolLoopAgent, isStepCount, type LanguageModel, type ToolSet } from 'ai';

export const createQaAgent = (model: LanguageModel, tools: ToolSet) => new ToolLoopAgent({
  model,
  tools,
  instructions: 'Audit web routes for security and WCAG 2.2 AA issues. Never apply patches without explicit developer approval.',
  stopWhen: isStepCount(15),
  toolApproval: { propose_a11y_patch: 'user-approval' },
});
