export interface PromptMessage {
  role: "system" | "user";
  content: string;
}

export enum PromptModels {
  MYTHOMAX = 'gryphe/mythomax-l2-13b',
  HERMES = 'nous-hermes-2-mixtral-8x7b-dpo',
  GPT_4 = 'openai/gpt-4',
  GPT_4o_Mini = 'openai/gpt-4o-mini',
  CLAUDE_3_5 = 'anthropic/claude-3.5-sonnet'
}