#!/usr/bin/env node

const { startChat } = require('../src/chat');

startChat().catch((err) => {
  console.error('Beklenmeyen hata:', err.message);
  process.exit(1);
});
