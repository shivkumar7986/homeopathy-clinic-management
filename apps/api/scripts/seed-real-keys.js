const keys = [
  { provider: 'Google AI', label: 'Primary Gemini Key', key: process.env.GOOGLE_AI_KEY || '' },
  { provider: 'Groq', label: 'Fast Inference Groq', key: process.env.GROQ_API_KEY || '' },
  { provider: 'OpenRouter', label: 'OpenRouter Fallback', key: process.env.OPENROUTER_API_KEY || '' },
  { provider: 'Anthropic', label: 'Claude 3.5 Sonnet/Opus', key: process.env.ANTHROPIC_API_KEY || '' }
];

async function seed() {
  for (const k of keys) {
    const res = await fetch('http://localhost:3000/api/v1/ai-ops/keys', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(k)
    });
    const data = await res.json();
    console.log(data);
  }
}

seed().catch(console.error);
