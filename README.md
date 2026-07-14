# Claude-Kimi CLI

Komut satırında `kimi` yazarak **Kimi (Moonshot AI)** modelleriyle interaktif sohbet edebileceğiniz, **Claude Code** ile geliştirilmiş minimalist bir terminal asistanı.

## Özellikler

- 🌙 **Kimi API** desteği (OpenAI-compatible)
- 💬 İnteraktif REPL modu
- ⚡ Stream (gerçek zamanlı) yanıtlar
- 🧠 Sohbet geçmişi ve bağlam yönetimi
- 🔧 `.env` ile kolay yapılandırma
- 🌍 Türkçe sistem promptu varsayılan
- 🖥️ Node.js 18+ ile çalışır (yerleşik `fetch`)

## Kurulum

### 1. Repoyu klonla

```bash
git clone https://github.com/beratmemisoglu79-dotcom/claude-kimi-cli.git
cd claude-kimi-cli
```

### 2. Bağımlılıkları yükle

```bash
npm install
```

### 3. API anahtarını ayarla

```bash
cp .env.example .env
```

`.env` dosyasını açıp `KIMI_API_KEY` değerini kendi anahtarınla değiştir:

```env
KIMI_API_KEY=sk-your-api-key-here
```

> API anahtarını [Moonshot AI Platform](https://platform.moonshot.cn/console) üzerinden alabilirsin.

### 4. Global kurulum (isteğe bağlı)

Her yerden `kimi` komutunu kullanmak için:

```bash
npm link
# veya
npm install -g .
```

## Kullanım

### İnteraktif mod

```bash
kimi
```

```text
🌙 Claude-Kimi CLI
Model: kimi-k2-0711-preview
Komutlar: /help, /clear, /exit (veya q, quit)

> selam
🤖 Selam! Size nasıl yardımcı olabilirim?

> python'da liste nasıl ters çevrilir?
🤖 Python'da bir listeyi ters çevirmek için...
```

### Komutlar

| Komut | Açıklama |
|-------|----------|
| `/help` veya `?` | Yardım mesajını gösterir |
| `/clear` veya `cls` | Sohbet geçmişini temizler |
| `/exit`, `quit` veya `q` | Uygulamadan çıkar |

## Yapılandırma

`.env` dosyası ile aşağıdaki ayarları özelleştirebilirsin:

```env
KIMI_API_KEY=sk-your-api-key-here
KIMI_BASE_URL=https://api.moonshot.cn/v1
KIMI_MODEL=kimi-k2-0711-preview
KIMI_SYSTEM_PROMPT=Sen yardımcı bir yapay zeka asistanısın.
```

## Proje Yapısı

```text
claude-kimi-cli/
├── bin/
│   └── kimi.js          # CLI giriş noktası
├── src/
│   ├── api.js           # Kimi API istekleri
│   ├── chat.js          # İnteraktif sohbet döngüsü
│   └── config.js        # Yapılandırma yönetimi
├── .env.example         # Çevre değişkeni şablonu
├── .gitignore
├── package.json
└── README.md
```

## Geliştirme

Yerel olarak çalıştırmak için:

```bash
node bin/kimi.js
```

## Lisans

MIT

---

🛠️ Claude Code ile geliştirildi.
