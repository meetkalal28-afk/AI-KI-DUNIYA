// Logo mapping for AI KI DUNIYA tools
// Each entry maps a tool slug to its best available logo URL
// Fallback chain: downloaded real logo → SVG brand logo → neutral placeholder

// Tools that have successfully downloaded real logos (clearbit/favicon)
const REAL_LOGOS = {
  // AI Chatbots
  'claude': '/assets/logos/claude.png',
  'meta-ai': '/assets/logos/meta-ai.png',
  // AI Image Generation
  'ideogram': '/assets/logos/ideogram.png',
  // AI Photo Editing
  'canva-ai': '/assets/logos/canva-ai.png',
  'picsart-ai': '/assets/logos/picsart-ai.png',
  'fotor': '/assets/logos/fotor.png',
  'pixlr': '/assets/logos/pixlr.png',
  'photoroom': '/assets/logos/photoroom.png',
  // AI Video Generation
  'heygen': '/assets/logos/heygen.png',
  'murf-ai': '/assets/logos/murf-ai.png',
  'napkin-ai': '/assets/logos/napkin-ai.png',
  'suno': '/assets/logos/suno.png',
  // AI Coding
  'github-copilot': '/assets/logos/github-copilot.png',
  // AI Research
  'hubspot-ai': '/assets/logos/hubspot-ai.png',
  'perplexity': '/assets/logos/perplexity.png',
  // AI Translation
  'deepl': '/assets/logos/deepl.png',
  'google-translate': '/assets/logos/google-translate.png',
  'grammarly': '/assets/logos/grammarly.png',
  // AI Voice & Audio
  'elevenlabs': '/assets/logos/elevenlabs.png',
  // AI Productivity
  'khanmigo': '/assets/logos/khanmigo.png',
  // AI Resume & Career
  'rezi': '/assets/logos/rezi.png',
  // AI Business & Marketing
  'writesonic': '/assets/logos/writesonic.png',
};

// Neutral fallback SVG (data URI)
export const FALLBACK_LOGO = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%230a0a0b'/%3E%3Ctext x='32' y='38' font-family='system-ui, sans-serif' font-size='20' font-weight='900' fill='%23a855f7' text-anchor='middle'%3EAI%3C/text%3E%3C/svg%3E`;

export const getLogoUrl = (tool) => {
  // 1. Check for real downloaded logo
  if (REAL_LOGOS[tool.slug]) {
    return REAL_LOGOS[tool.slug];
  }

  // 2. Use database logo_url if available
  if (tool.logo_url) {
    return tool.logo_url;
  }

  // 3. Try favicon of official website
  try {
    const url = new URL(tool.official_url);
    return `${url.origin}/favicon.ico`;
  } catch {
    return FALLBACK_LOGO;
  }

  // 4. Fallback
  return FALLBACK_LOGO;
};

// Get SVG brand logo URL for tools without real logos
export const getSVGLogoUrl = (slug) => `/assets/logos/${slug}.svg`;