const express = require('express');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const CATEGORY_RULE_MAP = {
  'Bank/UPI': 'banking_and_finance',
  'College/Education': 'education_grievances',
  'Rental/PG/Hostel': 'consumer_complaints',
  'E-commerce/Product': 'consumer_complaints',
  'Telecom/Internet': 'consumer_complaints'
};

function loadRulesForCategory(category) {
  const rulesPath = path.join(__dirname, 'data', 'rules.json');
  try {
    const allRules = JSON.parse(fs.readFileSync(rulesPath, 'utf8'));
    const ruleKey = allRules[category] ? category : CATEGORY_RULE_MAP[category];
    return ruleKey && allRules[ruleKey] ? { key: ruleKey, ...allRules[ruleKey] } : null;
  } catch (err) {
    console.error('Failed to load data/rules.json:', err);
    return null;
  }
}

function loadSystemPrompt() {
  const promptPath = path.join(__dirname, 'prompts', 'system.txt');
  try {
    return fs.readFileSync(promptPath, 'utf8').trim();
  } catch (err) {
    return 'You are a helpful complaint drafting assistant. Return valid JSON only with keys: rights, complaintLetter, escalationSteps, attachments.';
  }
}

function extractJsonFromText(text) {
  const cleaned = text
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  return JSON.parse(cleaned);
}

app.post('/api/generate', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'PASTE_YOUR_GEMINI_API_KEY_HERE') {
    return res.status(400).json({
      error:
        'Gemini API key is not configured yet. Please paste your key into the .env file (GEMINI_API_KEY=...) and restart the server. You can also try "Load demo case" to test offline!'
    });
  }

  const {
    category,
    whatHappened,
    companyName,
    amountLost,
    date,
    alreadyTried,
    language
  } = req.body || {};

  if (!category || !whatHappened || !whatHappened.trim()) {
    return res.status(400).json({
      error: 'Please select a category and describe what happened before submitting.'
    });
  }

  const systemPrompt = loadSystemPrompt();
  const categoryRules = loadRulesForCategory(category);
  const userMessageParts = [
    `Category: ${category}`,
    `Company / Institution Name: ${companyName || 'Not specified'}`,
    `Amount Lost: ${amountLost || 'Not specified'}`,
    `Date of Incident: ${date || 'Not specified'}`,
    `What Happened: ${whatHappened.trim()}`,
    `What Already Tried: ${alreadyTried ? alreadyTried.trim() : 'Nothing yet'}`,
    `Preferred Output Language: ${language || 'English'}`
  ];

  if (categoryRules) {
    userMessageParts.push(
      '',
      'Category Escalation Rules (use only these official authorities, links, helplines, and wait times):',
      JSON.stringify(categoryRules, null, 2)
    );
  }

  userMessageParts.push('', 'Please respond with JSON only.');
  const userMessage = userMessageParts.join('\n');

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    GEMINI_MODEL
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemPrompt }]
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: userMessage }]
          }
        ],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: 'application/json'
        }
      })
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const apiMsg = data?.error?.message || `HTTP ${response.status}`;
      console.error('Gemini API error:', apiMsg);
      return res.status(502).json({
        error:
          'We could not reach the AI service right now. Please check your Gemini API key and internet connection, or try one of the offline demo cases.'
      });
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return res.status(502).json({
        error:
          'The AI service returned an empty response. Please try again in a moment.'
      });
    }

    let parsed;
    try {
      parsed = extractJsonFromText(rawText);
    } catch (parseErr) {
      console.error('JSON parse error:', parseErr, 'Raw text:', rawText);
      return res.status(502).json({
        error:
          'The AI response was not in the expected format. Please try submitting again.'
      });
    }

    return res.json({
      rights: Array.isArray(parsed.rights)
        ? parsed.rights
        : parsed.rights
        ? [String(parsed.rights)]
        : [],
      complaintLetter: String(parsed.complaintLetter || ''),
      escalationSteps: Array.isArray(parsed.escalationSteps)
        ? parsed.escalationSteps
        : parsed.escalationSteps
        ? [String(parsed.escalationSteps)]
        : [],
      attachments: Array.isArray(parsed.attachments)
        ? parsed.attachments
        : parsed.attachments
        ? [String(parsed.attachments)]
        : []
    });
  } catch (err) {
    console.error('Server error calling Gemini:', err);
    return res.status(500).json({
      error:
        'Something went wrong while connecting to the AI service. Please check your internet connection or try an offline demo case.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Resolvia is running at http://localhost:${PORT}`);
});
