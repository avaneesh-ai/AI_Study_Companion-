# Learnly — AI Study Companion

A responsive React + Vite starter app for a personalised learning platform.

## Run it on your computer

1. Install **Node.js 18+** from https://nodejs.org/
2. Extract this project folder.
3. Open Terminal (Mac) or Command Prompt (Windows).
4. Move into this folder:
   ```bash
   cd ai-study-companion
   ```
5. Install dependencies:
   ```bash
   npm install
   ```
6. Start the local development server:
   ```bash
   npm run dev
   ```
7. Open the URL printed by Vite, usually **http://localhost:5173/**.

## Included in this starter

- Registration flow: email/password → email verification step → name/mobile/username/grade
- Username + password login on the same browser
- Dashboard and responsive navigation
- Grade-aware profile, subject library and chapter selection
- Subject/chapter-context chatbot demo
- Study planner with editable daily goal and task completion
- Quiz interaction, progress dashboard and achievement badges
- Browser localStorage persistence for the demo account and learning activity

## Important: demo vs production

This is a working **front-end prototype**, not a production authentication or AI service.

- The verification screen uses the demo code **246810**. It does not send a real email.
- The demo account is stored in this browser's localStorage. Do not use a real password or sensitive personal information.
- The chatbot currently uses sample, subject-aware responses. It is not connected to a live AI model.
- The quiz screen is a starter interaction, not a complete AI-generated 10-question question bank.
- For a real public app, connect a secure backend (for example Firebase Authentication or Supabase Auth), real email/OTP verification, a database for profiles/progress, and a server-side AI API integration. Never put secret API keys in frontend code.
- Add guardian/child privacy and consent safeguards before deploying for younger students.

## Build for deployment

```bash
npm run build
```

The production output is created in `dist/`.


## Publish on GitHub Pages

1. Upload the **contents** of this project folder to your GitHub repository (the `package.json`, `index.html`, `src/` folder, and `.github/` folder must be at the repository root).
2. Commit and push to the `main` or `master` branch.
3. In GitHub, open **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Open the repository's **Actions** tab and wait for **Deploy Learnly to GitHub Pages** to finish successfully.
5. Open the Pages URL shown under **Settings → Pages**. It is usually `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

The included workflow builds the React app and publishes the generated `dist/` folder. Do not select the repository's README or source folder as the website output.
