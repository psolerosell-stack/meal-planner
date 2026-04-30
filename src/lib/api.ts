const ENDPOINT = 'https://api.anthropic.com/v1/messages';

export class APIError extends Error {
  constructor(public code: string, message: string) {
    super(message);
  }
}

export async function callClaude(
  messages: { role: string; content: string }[],
  systemPrompt: string
): Promise<string> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) throw new APIError('NO_API_KEY', 'Falta VITE_ANTHROPIC_API_KEY en el .env');

  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: systemPrompt,
        messages,
      }),
    });
  } catch {
    throw new APIError('NETWORK', 'Sin conexión. Comprueba tu red.');
  }

  if (response.status === 401) throw new APIError('INVALID_KEY', 'API key inválida.');
  if (response.status === 429) throw new APIError('RATE_LIMIT', 'Demasiadas peticiones. Espera un momento.');
  if (!response.ok) throw new APIError(`HTTP_${response.status}`, 'Error al conectar con la IA.');

  const data = await response.json() as { content?: { text?: string }[] };
  return data.content?.[0]?.text ?? '';
}
