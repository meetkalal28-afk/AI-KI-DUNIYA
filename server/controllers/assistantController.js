const AI = require('../models/AI');

const assistantController = {
  chat: (req, res) => {
    try {
      const { message, conversationId } = req.body;

      if (!message || !message.trim()) {
        return res.status(400).json({ success: false, message: 'Message is required' });
      }

      const userMessage = message.trim().toLowerCase();

      // Demo mode indicator
      const demoMode = !process.env.AI_ASSISTANT_API_KEY;

      let responseText = '';
      let suggestedTools = [];

      // Simple keyword-based matching using the AI directory
      const allTools = AI.getAll({ limit: 1000 });
      const tools = allTools.map((t) => {
        const p = { ...t };
        ['features', 'use_cases', 'supported_languages', 'tags', 'task_keywords'].forEach((key) => {
          if (p[key]) {
            try { p[key] = JSON.parse(p[key]); } catch (e) { p[key] = []; }
          }
        });
        return p;
      });

      const matchTool = (tool, keywords) => {
        const text = `${tool.name} ${tool.description} ${tool.task_keywords || []} ${tool.category}`.toLowerCase();
        return keywords.some((k) => text.includes(k));
      };

      // Hindi/Hinglish + English intent detection
      if (/(photo|फोटो|तस्वीर|edit|संपादन|retouch|रिटच|background|बैकग्राउंड|remove|हटाओ)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Photo Editing' || matchTool(t, ['photo', 'edit', 'background', 'remove'])).slice(0, 6);
        responseText = 'Photo editing ke liye ye AI tools best hain:';
      } else if (/(video|वीडियो|मेक|बनाओ|generate|सृजन)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Video Generation').slice(0, 6);
        responseText = 'AI video generation ke liye ye tools use kar sakte hain:';
      } else if (/(website|वेबसाइट|बनाओ|बनाना|build|बिल्ड)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Coding' || matchTool(t, ['website', 'web app', 'build'])).slice(0, 6);
        responseText = 'Website banane ke liye best AI tools:';
      } else if (/(logo|लोगो|डिज़ाइन|डिजाइन)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => matchTool(t, ['logo', 'design', 'icon', 'brand'])).slice(0, 6);
        responseText = 'Logo creation ke liye ye AI tools useful hain:';
      } else if (/(resume|रिज्यूमे|सीवी|cv|कैरियर|करियर)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Resume & Career').slice(0, 6);
        responseText = 'Resume banane ke liye ye AI tools best hain:';
      } else if (/(free|मुफ्त|निःशुल्क)/i.test(userMessage) && /(video|वीडियो)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Video Generation' && t.free_plan && t.free_plan.toLowerCase().includes('yes')).slice(0, 6);
        responseText = 'Free AI video generator tools:';
      } else if (/(image|इमेज|फोटो|तस्वीर|generate|बनाओ|create|बनाना)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Image Generation').slice(0, 6);
        responseText = 'AI image generation tools:';
      } else if (/(coding|कोडिंग|कोड|code|प्रोग्रामिंग)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Coding').slice(0, 6);
        responseText = 'Coding ke liye best AI tools:';
      } else if (/(writing|लेखन|कंटेंट|content|कॉपी|copy)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Writing').slice(0, 6);
        responseText = 'Content writing ke liye AI tools:';
      } else if (/(research|शोध|रिसर्च|अकैडमिक|पेपर)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Research').slice(0, 6);
        responseText = 'Research ke liye AI tools:';
      } else if (/(voice|वॉइस|आवाज़|audio|ऑडियो|speech|सपीच)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Voice & Audio').slice(0, 6);
        responseText = 'Voice aur audio AI tools:';
      } else if (/(presentation|प्रेजेंटेशन|स्लाइड|slide)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Presentation').slice(0, 6);
        responseText = 'Presentation banane ke liye AI tools:';
      } else if (/(translation|अनुवाद|भाषा|language|ट्रांसलेशन)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Translation').slice(0, 6);
        responseText = 'Translation ke liye AI tools:';
      } else if (/(education|शिक्षा|एजुकेशन|लर्निंग|learning|ट्यूटर|tutor)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Education').slice(0, 6);
        responseText = 'Education ke liye AI tools:';
      } else if (/(business|व्यवसाय|बिज़नेस|marketing|मार्केटिंग)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Business & Marketing').slice(0, 6);
        responseText = 'Business aur marketing AI tools:';
      } else if (/(chat|चैट|बोट|bot|सवाल|प्रश्न|सहायता|help)/i.test(userMessage)) {
        suggestedTools = tools.filter((t) => t.category === 'AI Chatbots').slice(0, 6);
        responseText = 'AI chatbots aur assistants:';
      } else {
        // General search across all tools
        const keywords = userMessage.split(/\s+/).filter((w) => w.length > 2);
        suggestedTools = tools.filter((t) => keywords.some((k) => matchTool(t, [k]))).slice(0, 6);
        if (suggestedTools.length === 0) {
          suggestedTools = tools.filter((t) => t.featured).slice(0, 6);
          responseText = 'Mujhe specific tool nahi mila. Ye popular AI tools try karein:';
        } else {
          responseText = 'Aapke query ke hisaab se ye AI tools relevant hain:';
        }
      }

      if (!responseText) {
        responseText = 'AI KI DUNIYA Assistant - Main aapko sahi AI tool dhundne mein madad kar sakta hoon.';
      }

      res.json({
        success: true,
        demoMode,
        response: responseText,
        suggestedTools,
        conversationId: conversationId || 'demo-' + Date.now(),
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = assistantController;