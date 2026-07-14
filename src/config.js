require('dotenv').config();

const config = {
  baseURL: process.env.KIMI_BASE_URL || 'https://api.moonshot.cn/v1',
  apiKey: process.env.KIMI_API_KEY,
  model: process.env.KIMI_MODEL || 'kimi-k2-0711-preview',
  systemPrompt:
    process.env.KIMI_SYSTEM_PROMPT ||
    'Sen yardımcı bir yapay zeka asistanısın. Kullanıcının sorularını Türkçe ve anlaşılır bir şekilde yanıtla.',
};

function validateConfig() {
  if (!config.apiKey) {
    throw new Error(
      'KIMI_API_KEY ayarlanmamış. Lütfen .env dosyası oluşturun veya ortam değişkeni olarak tanımlayın.\n' +
        'Örnek: KIMI_API_KEY=sk-xxxxxxxx'
    );
  }
}

module.exports = { config, validateConfig };
