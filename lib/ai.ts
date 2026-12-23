// Server-side helper for AI features. The API key never reaches the browser.
// Configure ANTHROPIC_API_KEY (and optionally CHAT_MODEL) in your environment.

export const aiConfigured = () => Boolean(process.env.ANTHROPIC_API_KEY);

export async function askClaude(system: string, messages: { role: 'user' | 'assistant'; content: string }[], maxTokens = 600) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY || '', 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: process.env.CHAT_MODEL || 'claude-haiku-5-5', max_tokens: maxTokens, system, messages }),
  });
  if (!res.ok) throw new Error(`AI API ${res.status}: ${await res.text()}`);
  const json = await res.json();
  return (json.content || []).filter((b: { type: string }) => b.type === 'text').map((b: { text: string }) => b.text).join('\n').trim();
}
