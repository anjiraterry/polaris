export interface AiMessage {
  role: 'user' | 'assistant' | 'system' | 'tool';
  content: string;
  tool_calls?: any[];
  tool_call_id?: string;
}

export interface AiResponse {
  content: string;
  stop_reason: 'stop' | 'tool_use';
  tool_calls?: any[];
}

export interface AiProvider {
  generate(system: string, messages: AiMessage[], tools: any[]): Promise<AiResponse>;
}
