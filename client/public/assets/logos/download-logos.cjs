const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const logoDir = path.join(__dirname);

const tools = [
  { slug: 'adcreative-ai', name: 'AdCreative.ai', url: 'https://logo.clearbit.com/adcreative.ai', fallback: 'https://adcreative.ai/favicon.ico' },
  { slug: 'adobe-firefly', name: 'Adobe Firefly', url: 'https://logo.clearbit.com/adobe.com', fallback: 'https://www.adobe.com/favicon.ico' },
  { slug: 'adobe-photoshop-ai', name: 'Adobe Photoshop AI', url: 'https://logo.clearbit.com/adobe.com', fallback: 'https://www.adobe.com/favicon.ico' },
  { slug: 'beautiful-ai', name: 'Beautiful.ai', url: 'https://logo.clearbit.com/beautiful.ai', fallback: 'https://www.beautiful.ai/favicon.ico' },
  { slug: 'bolt', name: 'Bolt', url: 'https://logo.clearbit.com/stackblitz.com', fallback: 'https://bolt.new/favicon.ico' },
  { slug: 'canva-ai', name: 'Canva AI', url: 'https://logo.clearbit.com/canva.com', fallback: 'https://www.canva.com/favicon.ico' },
  { slug: 'chatgpt', name: 'ChatGPT', url: 'https://logo.clearbit.com/openai.com', fallback: 'https://chat.openai.com/favicon.ico' },
  { slug: 'claude', name: 'Claude', url: 'https://logo.clearbit.com/anthropic.com', fallback: 'https://claude.ai/favicon.ico' },
  { slug: 'consensus', name: 'Consensus', url: 'https://logo.clearbit.com/consensus.app', fallback: 'https://consensus.app/favicon.ico' },
  { slug: 'copy-ai', name: 'Copy.ai', url: 'https://logo.clearbit.com/copy.ai', fallback: 'https://www.copy.ai/favicon.ico' },
  { slug: 'cursor', name: 'Cursor', url: 'https://logo.clearbit.com/cursor.sh', fallback: 'https://cursor.sh/favicon.ico' },
  { slug: 'deepl', name: 'DeepL', url: 'https://logo.clearbit.com/deepl.com', fallback: 'https://www.deepl.com/favicon.ico' },
  { slug: 'deepseek', name: 'DeepSeek', url: 'https://logo.clearbit.com/deepseek.com', fallback: 'https://deepseek.com/favicon.ico' },
  { slug: 'descript', name: 'Descript', url: 'https://logo.clearbit.com/descript.com', fallback: 'https://www.descript.com/favicon.ico' },
  { slug: 'duolingo-max', name: 'Duolingo Max', url: 'https://logo.clearbit.com/duolingo.com', fallback: 'https://duolingo.com/favicon.ico' },
  { slug: 'elevenlabs', name: 'ElevenLabs', url: 'https://logo.clearbit.com/elevenlabs.io', fallback: 'https://elevenlabs.io/favicon.ico' },
  { slug: 'elicit', name: 'Elicit', url: 'https://logo.clearbit.com/elicit.org', fallback: 'https://elicit.org/favicon.ico' },
  { slug: 'enhancv', name: 'Enhancv', url: 'https://logo.clearbit.com/enhancv.com', fallback: 'https://enhancv.com/favicon.ico' },
  { slug: 'flux', name: 'FLUX', url: 'https://logo.clearbit.com/blackforestlabs.ai', fallback: 'https://blackforestlabs.ai/favicon.ico' },
  { slug: 'fotor', name: 'Fotor', url: 'https://logo.clearbit.com/fotor.com', fallback: 'https://www.fotor.com/favicon.ico' },
  { slug: 'gamma', name: 'Gamma', url: 'https://logo.clearbit.com/gamma.app', fallback: 'https://gamma.app/favicon.ico' },
  { slug: 'gemini', name: 'Gemini', url: 'https://logo.clearbit.com/google.com', fallback: 'https://gemini.google.com/favicon.ico' },
  { slug: 'github-copilot', name: 'GitHub Copilot', url: 'https://logo.clearbit.com/github.com', fallback: 'https://github.com/favicon.ico' },
  { slug: 'google-translate', name: 'Google Translate', url: 'https://logo.clearbit.com/google.com', fallback: 'https://translate.google.com/favicon.ico' },
  { slug: 'grammarly', name: 'Grammarly', url: 'https://logo.clearbit.com/grammarly.com', fallback: 'https://www.grammarly.com/favicon.ico' },
  { slug: 'grok', name: 'Grok', url: 'https://logo.clearbit.com/x.ai', fallback: 'https://grok.x.ai/favicon.ico' },
  { slug: 'heygen', name: 'HeyGen', url: 'https://logo.clearbit.com/heygen.com', fallback: 'https://www.heygen.com/favicon.ico' },
  { slug: 'hubspot-ai', name: 'HubSpot AI', url: 'https://logo.clearbit.com/hubspot.com', fallback: 'https://www.hubspot.com/favicon.ico' },
  { slug: 'ideogram', name: 'Ideogram', url: 'https://logo.clearbit.com/ideogram.ai', fallback: 'https://ideogram.ai/favicon.ico' },
  { slug: 'jasper', name: 'Jasper', url: 'https://logo.clearbit.com/jasper.ai', fallback: 'https://www.jasper.ai/favicon.ico' },
  { slug: 'khanmigo', name: 'Khanmigo', url: 'https://logo.clearbit.com/khanacademy.org', fallback: 'https://www.khanacademy.org/favicon.ico' },
  { slug: 'kickresume', name: 'Kickresume', url: 'https://logo.clearbit.com/kickresume.com', fallback: 'https://www.kickresume.com/favicon.ico' },
  { slug: 'kling-ai', name: 'Kling AI', url: 'https://logo.clearbit.com/klingai.com', fallback: 'https://klingai.com/favicon.ico' },
  { slug: 'leonardo-ai', name: 'Leonardo AI', url: 'https://logo.clearbit.com/leonardo.ai', fallback: 'https://leonardo.ai/favicon.ico' },
  { slug: 'lovable', name: 'Lovable', url: 'https://logo.clearbit.com/lovable.dev', fallback: 'https://lovable.dev/favicon.ico' },
  { slug: 'luma-ai', name: 'Luma AI', url: 'https://logo.clearbit.com/lumalabs.ai', fallback: 'https://lumalabs.ai/favicon.ico' },
  { slug: 'meta-ai', name: 'Meta AI', url: 'https://logo.clearbit.com/meta.com', fallback: 'https://meta.ai/favicon.ico' },
  { slug: 'microsoft-copilot', name: 'Microsoft Copilot', url: 'https://logo.clearbit.com/microsoft.com', fallback: 'https://copilot.microsoft.com/favicon.ico' },
  { slug: 'microsoft-translator', name: 'Microsoft Translator', url: 'https://logo.clearbit.com/microsoft.com', fallback: 'https://www.microsoft.com/favicon.ico' },
  { slug: 'midjourney', name: 'Midjourney', url: 'https://logo.clearbit.com/midjourney.com', fallback: 'https://www.midjourney.com/favicon.ico' },
  { slug: 'mistral-le-chat', name: 'Mistral Le Chat', url: 'https://logo.clearbit.com/mistral.ai', fallback: 'https://chat.mistral.ai/favicon.ico' },
  { slug: 'murf-ai', name: 'Murf AI', url: 'https://logo.clearbit.com/murf.ai', fallback: 'https://murf.ai/favicon.ico' },
  { slug: 'napkin-ai', name: 'Napkin AI', url: 'https://logo.clearbit.com/napkin.ai', fallback: 'https://napkin.ai/favicon.ico' },
  { slug: 'notebooklm', name: 'NotebookLM', url: 'https://logo.clearbit.com/google.com', fallback: 'https://notebooklm.google.com/favicon.ico' },
  { slug: 'notion-ai', name: 'Notion AI', url: 'https://logo.clearbit.com/notion.so', fallback: 'https://www.notion.so/favicon.ico' },
  { slug: 'otter-ai', name: 'Otter.ai', url: 'https://logo.clearbit.com/otter.ai', fallback: 'https://otter.ai/favicon.ico' },
  { slug: 'perplexity', name: 'Perplexity', url: 'https://logo.clearbit.com/perplexity.ai', fallback: 'https://www.perplexity.ai/favicon.ico' },
  { slug: 'photoroom', name: 'Photoroom', url: 'https://logo.clearbit.com/photoroom.com', fallback: 'https://www.photoroom.com/favicon.ico' },
  { slug: 'picsart-ai', name: 'Picsart AI', url: 'https://logo.clearbit.com/picsart.com', fallback: 'https://picsart.com/favicon.ico' },
  { slug: 'pika', name: 'Pika', url: 'https://logo.clearbit.com/pika.art', fallback: 'https://pika.art/favicon.ico' },
  { slug: 'pixlr', name: 'Pixlr', url: 'https://logo.clearbit.com/pixlr.com', fallback: 'https://pixlr.com/favicon.ico' },
  { slug: 'quizlet-ai', name: 'Quizlet AI', url: 'https://logo.clearbit.com/quizlet.com', fallback: 'https://quizlet.com/favicon.ico' },
  { slug: 'recraft', name: 'Recraft', url: 'https://logo.clearbit.com/recraft.ai', fallback: 'https://recraft.ai/favicon.ico' },
  { slug: 'replit', name: 'Replit', url: 'https://logo.clearbit.com/replit.com', fallback: 'https://replit.com/favicon.ico' },
  { slug: 'rezi', name: 'Rezi', url: 'https://logo.clearbit.com/rezi.ai', fallback: 'https://www.rezi.ai/favicon.ico' },
  { slug: 'runway', name: 'Runway', url: 'https://logo.clearbit.com/runwayml.com', fallback: 'https://runwayml.com/favicon.ico' },
  { slug: 'rytr', name: 'Rytr', url: 'https://logo.clearbit.com/rytr.me', fallback: 'https://rytr.me/favicon.ico' },
  { slug: 'scite', name: 'Scite', url: 'https://logo.clearbit.com/scite.ai', fallback: 'https://scite.ai/favicon.ico' },
  { slug: 'suno', name: 'Suno', url: 'https://logo.clearbit.com/suno.com', fallback: 'https://suno.com/favicon.ico' },
  { slug: 'surfer-seo', name: 'Surfer SEO', url: 'https://logo.clearbit.com/surfer.seo', fallback: 'https://surfer.seo/favicon.ico' },
  { slug: 'synthesia', name: 'Synthesia', url: 'https://logo.clearbit.com/synthesia.io', fallback: 'https://www.synthesia.io/favicon.ico' },
  { slug: 'teal', name: 'Teal', url: 'https://logo.clearbit.com/teal.co', fallback: 'https://www.teal.co/favicon.ico' },
  { slug: 'tome', name: 'Tome', url: 'https://logo.clearbit.com/tome.app', fallback: 'https://tome.app/favicon.ico' },
  { slug: 'udio', name: 'Udio', url: 'https://logo.clearbit.com/udio.com', fallback: 'https://www.udio.com/favicon.ico' },
  { slug: 'windsurf', name: 'Windsurf', url: 'https://logo.clearbit.com/windsurf.ai', fallback: 'https://windsurf.ai/favicon.ico' },
  { slug: 'writesonic', name: 'Writesonic', url: 'https://logo.clearbit.com/writesonic.com', fallback: 'https://writesonic.com/favicon.ico' },
];

function downloadImage(url, destPath) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith('https:') ? https : http;
    const req = lib.get(url, (res) => {
      if (res.statusCode === 302 || res.statusCode === 301) {
        // Follow redirect
        downloadImage(res.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      const file = fs.createWriteStream(destPath);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(destPath);
      });
      file.on('error', reject);
    });
    req.on('error', reject);
    req.setTimeout(10000, () => {
      req.destroy();
      reject(new Error('Timeout'));
    });
  });
}

async function main() {
  let success = 0;
  let failed = 0;

  for (const tool of tools) {
    const destPath = path.join(logoDir, `${tool.slug}.png`);
    try {
      await downloadImage(tool.url, destPath);
      console.log(`✅ ${tool.name} (${tool.slug})`);
      success++;
    } catch (err) {
      try {
        await downloadImage(tool.fallback, destPath);
        console.log(`⚠️  ${tool.name} (${tool.slug}) - used favicon fallback`);
        success++;
      } catch (err2) {
        console.log(`❌ ${tool.name} (${tool.slug}) - FAILED: ${err2.message}`);
        failed++;
      }
    }
    // Small delay to avoid rate limiting
    await new Promise(r => setTimeout(r, 200));
  }

  console.log(`\n📊 Downloaded: ${success}/${tools.length}, Failed: ${failed}`);
}

main();