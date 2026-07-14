const readline = require('readline');
const { validateConfig, config } = require('./config');
const { streamChat } = require('./api');

const COMMANDS = {
  exit: ['exit', 'quit', 'q'],
  clear: ['clear', 'cls'],
  help: ['help', '?'],
};

function printBanner() {
  console.log('\n🌙 Claude-Kimi CLI');
  console.log(`Model: ${config.model}`);
  console.log('Komutlar: /help, /clear, /exit (veya q, quit)\n');
}

function printHelp() {
  console.log('\nKullanılabilir komutlar:');
  console.log('  /help      Bu yardım mesajını gösterir');
  console.log('  /clear     Sohbet geçmişini temizler');
  console.log('  /exit      Uygulamadan çıkar (q veya quit de yazabilirsiniz)\n');
}

function createInterface() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> ',
  });
}

async function startChat() {
  validateConfig();

  const messages = [
    { role: 'system', content: config.systemPrompt },
  ];

  printBanner();
  const rl = createInterface();
  rl.prompt();

  rl.on('line', async (input) => {
    const trimmed = input.trim();

    if (!trimmed) {
      rl.prompt();
      return;
    }

    if (trimmed.startsWith('/')) {
      const command = trimmed.slice(1).toLowerCase();

      if (COMMANDS.exit.includes(command)) {
        console.log('Görüşmek üzere! 👋');
        rl.close();
        return;
      }

      if (COMMANDS.clear.includes(command)) {
        messages.length = 1; // sistem mesajı hariç hepsini sil
        console.log('Sohbet geçmişi temizlendi.\n');
        rl.prompt();
        return;
      }

      if (COMMANDS.help.includes(command)) {
        printHelp();
        rl.prompt();
        return;
      }

      console.log(`Bilinmeyen komut: ${trimmed}. Yardım için /help yazın.`);
      rl.prompt();
      return;
    }

    messages.push({ role: 'user', content: trimmed });

    process.stdout.write('\n🤖 ');
    try {
      const assistantContent = await streamChat(messages, (chunk) => {
        process.stdout.write(chunk);
      });
      console.log('\n');
      messages.push({ role: 'assistant', content: assistantContent });
    } catch (err) {
      console.error('\n❌ Hata:', err.message);
      // Hata durumunda kullanıcı mesajını kaldır ki sonsuz döngü olmasın
      messages.pop();
    }

    rl.prompt();
  });

  rl.on('close', () => {
    console.log('\nGörüşmek üzere! 👋');
    process.exit(0);
  });
}

module.exports = { startChat };
