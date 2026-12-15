// AI KI DUNIYA - Intelligent Search Engine
// Specialist-first ranking: dedicated tools rank higher than generic chatbots for task-specific queries

// Helper to safely normalize array fields from DB (may be JSON string, array, or null)
const safeArray = (val) => {
  if (Array.isArray(val)) return val;
  if (val === null || val === undefined) return [];
  if (typeof val === 'string') {
    try { return JSON.parse(val); } catch { return [val]; }
  }
  return [];
};

export const matchTask = (tool, query) => {
  const q = query.toLowerCase().trim();
  const haystack = [
    tool.name || '',
    tool.description || '',
    tool.short_description || '',
    tool.category || '',
    ...safeArray(tool.task_keywords),
    ...safeArray(tool.tags),
    ...safeArray(tool.use_cases),
  ].join(' ').toLowerCase();

  const words = q.split(/\s+/).filter((w) => w.length > 1);
  if (words.length === 0) return false;

  // Exact phrase match gets highest score
  if (haystack.includes(q)) return 100;

  // Count how many query words match
  let matches = 0;
  words.forEach((w) => {
    if (haystack.includes(w)) matches += 1;
  });

  if (matches === words.length) return 80;
  if (matches > 0) return 50;
  return 0;
};

// Hindi / Hinglish / English keyword → category mapping
export const HINGLISH_KEYWORD_MAP = {
  // Video
  'वीडियो': 'video', 'video': 'video', 'बनाओ': 'create', 'बनाना': 'create',
  'बनाई': 'create', 'बनाना है': 'create', 'मेक': 'make', 'मेक कर': 'make',
  'जेनरेट': 'generate', 'जेनरेशन': 'generation', 'सृजन': 'generation',
  // Photo editing
  'फोटो': 'photo', 'फोटो एडिट': 'photo editing', 'फोटो एडिटिंग': 'photo editing',
  'एडिट': 'edit', 'एडिटिंग': 'editing', 'संपादन': 'edit', 'रिटच': 'retouch',
  'रिमूव': 'remove', 'हटाओ': 'remove', 'हटाना': 'remove', 'बैकग्राउंड': 'background',
  'बैकग्राउंड हटाओ': 'remove background', 'बैकग्राउंड हटाना': 'remove background',
  // Website
  'वेबसाइट': 'website', 'साइट': 'site', 'बिल्ड': 'build',
  // Logo
  'लोगो': 'logo', 'लोगो बनाओ': 'create logo', 'लोगो बनाना': 'create logo',
  'डिज़ाइन': 'design', 'डिजाइन': 'design',
  // Resume
  'रिज्यूमे': 'resume', 'सीवी': 'cv', 'सीवी बनाओ': 'create resume',
  'रिज्यूमे बनाओ': 'create resume', 'कैरियर': 'career', 'करियर': 'career',
  // Coding
  'कोडिंग': 'coding', 'कोड': 'code', 'प्रोग्रामिंग': 'programming',
  'कोड लिखो': 'write code', 'कोड लिखना': 'write code',
  // Writing
  'लेखन': 'writing', 'कंटेंट': 'content', 'कॉपी': 'copy',
  'कंटेंट राइटिंग': 'content writing', 'ब्लॉग': 'blog', 'आर्टिकल': 'article',
  // Presentation
  'प्रेजेंटेशन': 'presentation', 'स्लाइड': 'slide',
  'स्लाइड बनाओ': 'create presentation', 'प्रेजेंटेशन बनाओ': 'create presentation',
  // Translation
  'अनुवाद': 'translation', 'भाषा': 'language', 'ट्रांसलेशन': 'translation',
  // Education
  'शिक्षा': 'education', 'एजुकेशन': 'education', 'लर्निंग': 'learning',
  'पढ़ाई': 'learning', 'ट्यूटर': 'tutor',
  // Voice/Audio
  'वॉइस': 'voice', 'आवाज़': 'voice', 'ऑडियो': 'audio', 'सपीच': 'speech',
  'गाना': 'song', 'संगीत': 'music',
  // Business/Marketing
  'बिजनेस': 'business', 'व्यवसाय': 'business', 'मार्केटिंग': 'marketing',
  'एड': 'ad', 'विज्ञापन': 'ad',
  // Research
  'रिसर्च': 'research', 'शोध': 'research', 'अकैडमिक': 'academic', 'पेपर': 'paper',
  // Chatbot
  'चैट': 'chat', 'बोट': 'bot', 'सहायता': 'help', 'मदद': 'help',
  'सवाल': 'question', 'प्रश्न': 'question',
  // Common intents
  'मुझे': 'me', 'मुझको': 'me', 'मैं': 'I', 'चाहिए': 'need',
  'चाहिए है': 'need', 'है': 'is', 'करना': 'do', 'करना है': 'do',
  'करनी है': 'do', 'करो': 'do', 'कर': 'do', 'बताओ': 'tell',
  'बताना': 'tell', 'सबसे': 'best', 'बेस्ट': 'best',
  'फ्री': 'free', 'मुफ्त': 'free', 'पैसा': 'money', 'पैसे': 'money',
  'कमाओ': 'earn', 'कमाना': 'earn',
};

// Category keywords for matching when user describes what they want to do
export const CATEGORY_KEYWORD_MAP = {
  'AI Video Generation': ['video', 'वीडियो', 'जेनरेट', 'मेक', 'फिल्म', 'सिनेमा', 'रील', 'एनिमेशन', 'clip', 'movie'],
  'AI Photo Editing': ['photo', 'फोटो', 'एडिट', 'एडिटिंग', 'संपादन', 'रिटच', 'रिमूव', 'बैकग्राउंड', 'पिक्चर', 'इमेज'],
  'AI Image Generation': ['image', 'इमेज', 'पिक्चर', 'आर्ट', 'जनरेट', 'बनाओ', 'ड्रॉ', 'ड्रॉइंग', 'पेंटिंग'],
  'AI Coding': ['coding', 'कोडिंग', 'कोड', 'प्रोग्रामिंग', 'डेवलप', 'सॉफ्टवेयर', 'एप', 'वेबसाइट', 'बिल्ड'],
  'AI Writing': ['writing', 'लेखन', 'कंटेंट', 'कॉपी', 'ब्लॉग', 'आर्टिकल', 'एसे', 'निबंध'],
  'AI Resume & Career': ['resume', 'रिज्यूमे', 'सीवी', 'cv', 'कैरियर', 'करियर', 'नौकरी', 'जॉब'],
  'AI Presentation': ['presentation', 'प्रेजेंटेशन', 'स्लाइड', 'पिच', 'डेस्क'],
  'AI Translation': ['translation', 'अनुवाद', 'भाषा', 'ट्रांसलेट', 'लैंग्वेज'],
  'AI Education': ['education', 'शिक्षा', 'एजुकेशन', 'लर्निंग', 'पढ़ाई', 'ट्यूटर', 'स्कूल'],
  'AI Voice & Audio': ['voice', 'वॉइस', 'आवाज़', 'ऑडियो', 'गाना', 'संगीत', 'स्पीच', 'पॉडकास्ट'],
  'AI Chatbots': ['chat', 'चैट', 'बोट', 'बातचीत', 'सवाल', 'मदद', 'सहायता'],
  'AI Research': ['research', 'रिसर्च', 'शोध', 'अकैडमिक', 'पेपर', 'स्टडी'],
  'AI Productivity': ['productivity', 'उत्पादकता', 'कार्य', 'टास्क', 'मैनेजमेंट', 'आर्गनाइज'],
  'AI Business & Marketing': ['business', 'बिजनेस', 'मार्केटिंग', 'एड', 'विज्ञापन', 'सेल्स'],
};

// Intent phrases → categories
export const INTENT_CATEGORY_MAP = {
  'मुझे वीडियो बनाना है': 'AI Video Generation',
  'मुझे फोटो एडिट करना है': 'AI Photo Editing',
  'मुझे वेबसाइट बनानी है': 'AI Coding',
  'मुझे लोगो बनाना है': 'AI Image Generation',
  'मुझे रिज्यूमे बनाना है': 'AI Resume & Career',
  'मुझे प्रेजेंटेशन बनानी है': 'AI Presentation',
  'मुझे कोडिंग करनी है': 'AI Coding',
  'मुझे राइटिंग करनी है': 'AI Writing',
  'मुझे अनुवाद करना है': 'AI Translation',
  'मुझे रिसर्च करनी है': 'AI Research',
  'मुझे वॉइस बनाना है': 'AI Voice & Audio',
  'मुझे चैट करना है': 'AI Chatbots',
  'मुझे बैकग्राउंड हटाना है': 'AI Photo Editing',
  'मुझे इमेज बनाना है': 'AI Image Generation',
  'मुझे गाना बनाना है': 'AI Voice & Audio',
  'मुझे स्लाइड बनानी है': 'AI Presentation',
  'मुझे सीवी बनाना है': 'AI Resume & Career',
  'मुझे ब्लॉग लिखना है': 'AI Writing',
  'मुझे कोड लिखना है': 'AI Coding',
  'मुझे बिजनेस के लिए एआई चाहिए': 'AI Business & Marketing',
  'मुझे पैसे कमाने के लिए एआई चाहिए': 'AI Business & Marketing',
  'मुझे अंग्रेजी सीखनी है': 'AI Education',
  'मुझे पढ़ाई में मदद चाहिए': 'AI Education',
};

// Common misspellings / variations
export const TYPO_VARIATIONS = {
  'vedio': 'video', 'vido': 'video', 'photoshop': 'photo editing', 'phpto': 'photo',
  'websit': 'website', 'websote': 'website', 'codng': 'coding', 'codiing': 'coding',
  'writng': 'writing', 'writting': 'writing', 'presntation': 'presentation',
  'preseentation': 'presentation', 'resume': 'resume', 'resumé': 'resume',
  'cv': 'resume', 'logo': 'logo', 'logoo': 'logo', 'translete': 'translation',
  'translaton': 'translation', 'reserch': 'research', 'reseearch': 'research',
  'voce': 'voice', 'voyce': 'voice', 'audioo': 'audio', 'chatbot': 'chatbot',
  'chat bot': 'chatbot',
};

// Hindi stop words to filter out during search
export const HINDI_STOP_WORDS = [
  'मुझे', 'मुझको', 'मैं', 'हम', 'हमारे', 'आप', 'आपका', 'यह', 'यहाँ', 'वह',
  'है', 'हैं', 'था', 'थी', 'थे', 'होगा', 'होगी', 'होंगे', 'रहा', 'रही', 'रहे',
  'का', 'की', 'के', 'को', 'से', 'में', 'पर', 'तक', 'भी', 'ही', 'तो',
  'तब', 'अब', 'पहले', 'बाद', 'और', 'या', 'लेकिन', 'अगर', 'क्योंकि',
  'क्या', 'कौन', 'कब', 'कहाँ', 'कैसे', 'क्यों', 'कितना', 'कितने',
  'जानना', 'चाहना', 'चाहिए', 'चाहिए है', 'चाहिए थे', 'चाहिए थी',
  'करना', 'करनी', 'करना है', 'करो', 'कर', 'बताओ', 'बताना',
  'बनाना', 'बनाओ', 'बनाई', 'बनाया', 'सबसे', 'बेस्ट', 'टॉप', 'अच्छा', 'अच्छे',
];

export const normalizeQuery = (query) => {
  let q = query.toLowerCase().trim();

  // Apply typo corrections with word boundaries
  Object.entries(TYPO_VARIATIONS).forEach(([typo, correct]) => {
    const escapedTypo = typo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    q = q.replace(new RegExp('\\b' + escapedTypo + '\\b', 'g'), correct);
  });

  // Apply Hinglish keyword mapping
  Object.entries(HINGLISH_KEYWORD_MAP).forEach(([hinglish, english]) => {
    const escapedHinglish = hinglish.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    q = q.replace(new RegExp(escapedHinglish, 'g'), english);
  });

  return q;
};

export const extractSearchWords = (query) => {
  const q = normalizeQuery(query);
  const words = q.split(/\s+/).filter((w) => w.length > 1);
  return words.filter((w) => !HINDI_STOP_WORDS.includes(w));
};

export const matchIntent = (query) => {
  const q = query.toLowerCase().trim();

  // Check exact intent phrases first
  for (const [intent, category] of Object.entries(INTENT_CATEGORY_MAP)) {
    if (q.includes(intent)) return category;
  }

  // Check category keywords
  const categoryScores = {};
  Object.entries(CATEGORY_KEYWORD_MAP).forEach(([category, keywords]) => {
    let score = 0;
    keywords.forEach((kw) => {
      if (q.includes(kw.toLowerCase())) score += 1;
    });
    if (score > 0) categoryScores[category] = score;
  });

  const bestCategory = Object.entries(categoryScores).sort((a, b) => b[1] - a[1])[0];
  return bestCategory ? bestCategory[0] : null;
};

// Specialist-first ranking: dedicated tools rank higher than generic chatbots
// Generic chatbots should NOT rank above specialist tools for task-specific queries
export const rankTools = (tools, query, intentCategory) => {
  const q = query.toLowerCase().trim();
  const searchWords = extractSearchWords(query);

  // Generic chatbot tool names that should NOT rank above specialists
  const GENERIC_CHATBOTS = [
    'chatgpt', 'gemini', 'claude', 'microsoft copilot', 'grok', 'deepseek',
    'meta ai', 'mistral le chat',
  ];

  const isGenericChatbot = (tool) => {
    const name = tool.name.toLowerCase();
    return GENERIC_CHATBOTS.includes(name) || tool.category === 'AI Chatbots';
  };

  const isSpecialistMatch = (tool) => {
    const haystack = `${tool.name || ''} ${tool.description || ''} ${tool.short_description || ''} ${tool.category || ''} ${safeArray(tool.task_keywords).join(' ')} ${safeArray(tool.tags).join(' ')} ${safeArray(tool.use_cases).join(' ')}`.toLowerCase();
    return searchWords.some((w) => haystack.includes(w));
  };

  // Score each tool
  const scored = tools.map((tool) => {
    if (!tool) return null;

    const haystack = `${tool.name || ''} ${tool.description || ''} ${tool.short_description || ''} ${tool.category || ''} ${safeArray(tool.task_keywords).join(' ')} ${safeArray(tool.tags).join(' ')} ${safeArray(tool.use_cases).join(' ')}`.toLowerCase();

    let score = 0;
    let matchReasons = [];

    // Exact task match (highest priority)
    if (haystack.includes(q)) {
      score += 200;
      matchReasons.push('Exact match');
    }

    // Intent category match
    if (intentCategory && tool.category === intentCategory) {
      score += 150;
      matchReasons.push(`Specialist: ${tool.category}`);
    }

    // Word matches
    let wordMatches = 0;
    searchWords.forEach((w) => {
      if (haystack.includes(w)) {
        wordMatches += 1;
        if (w.length > 4) score += 10;
        else score += 5;
      }
    });

    if (wordMatches === searchWords.length && searchWords.length > 0) {
      score += 100;
      matchReasons.push('All keywords match');
    }

    // Specialist bonus: non-chatbot tools get boost for task matches
    if (!isGenericChatbot(tool) && wordMatches > 0) {
      score += 50;
      matchReasons.push('Specialist tool');
    }

    // Generic chatbot penalty for task-specific queries
    if (isGenericChatbot(tool) && searchWords.length > 0 && wordMatches === 0) {
      score -= 100;
    }

    // Popularity as tiebreaker (secondary factor only)
    score += (tool.popularity || 0) * 0.1;

    // Verification boost
    if (tool.verified_at) {
      score += 10;
    }

    return { tool, score, matchReasons, wordMatches };
  }).filter(Boolean);

  // Sort by score descending, then by popularity
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (b.tool.popularity || 0) - (a.tool.popularity || 0);
  });

  return scored;
};

// Split results into categories for display
export const categorizeResults = (scoredTools) => {
  const bestMatch = scoredTools.length > 0 ? scoredTools[0].tool : null;
  const otherSpecialists = scoredTools
    .filter((s) => s.tool.id !== bestMatch?.id && !['chatgpt', 'gemini', 'claude', 'microsoft copilot', 'grok', 'deepseek', 'meta ai', 'mistral le chat'].includes(s.tool.name.toLowerCase()))
    .map((s) => s.tool);
  const freeOptions = scoredTools
    .filter((s) => s.tool.pricing_type === 'free')
    .map((s) => s.tool);
  const professionalOptions = scoredTools
    .filter((s) => s.tool.pricing_type === 'paid' || s.tool.pricing_type === 'freemium')
    .map((s) => s.tool);
  const relatedTools = scoredTools
    .filter((s) => s.tool.id !== bestMatch?.id)
    .map((s) => s.tool);

  return { bestMatch, otherSpecialists, freeOptions, professionalOptions, relatedTools };
};