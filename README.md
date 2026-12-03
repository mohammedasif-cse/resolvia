# Resolvia

From *"I got cheated"* to a ready-to-file complaint.

Resolvia is a simple, mobile-friendly Node.js + plain HTML/CSS/JS web app that helps users understand their rights, draft an editable complaint letter, see category-specific escalation steps, and prepare a document checklist (plus 3 offline demo cases).

> **Note:** Guidance only, not legal advice.

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create or edit `.env` and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key
   PORT=3000
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open `http://localhost:3000` in your browser.

## Deploy on Render

- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variable:** Set `GEMINI_API_KEY` in the Render dashboard.
