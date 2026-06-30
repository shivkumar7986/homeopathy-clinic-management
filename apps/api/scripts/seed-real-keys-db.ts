import { createDbClient } from '@mmc/database';
import { encryptApiKey, maskApiKey } from '../src/infrastructure/ai/crypto.util.js';

const keys = [
  { provider: 'Google AI', label: 'Primary Gemini Key', key: process.env.GOOGLE_AI_KEY || '' },
  { provider: 'Groq', label: 'Fast Inference Groq', key: process.env.GROQ_API_KEY || '' },
  { provider: 'OpenRouter', label: 'OpenRouter Fallback', key: process.env.OPENROUTER_API_KEY || '' },
  { provider: 'Anthropic', label: 'Claude 3.5 Sonnet/Opus', key: process.env.ANTHROPIC_API_KEY || '' }
];

async function seed() {
  const db = createDbClient(process.env.DATABASE_URL || '');
  
  for (const k of keys) {
    const encryptedKey = encryptApiKey(k.key);
    const maskedKeyStr = maskApiKey(k.key);
    
    await db.execute(`
      INSERT INTO tenant_demo.ai_api_keys (tenant_id, provider, label, encrypted_key, masked_key, status, created_at, last_rotated)
      VALUES 
      ('demo', '${k.provider}', '${k.label}', '${encryptedKey}', '${maskedKeyStr}', 'active', now(), now() - interval '2 days')
      ON CONFLICT DO NOTHING;
    `);
    console.log('Seeded key for:', k.provider);
  }
  process.exit(0);
}

seed().catch(console.error);
