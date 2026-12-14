# StudySync 3.0
A dependency-free JavaScript student workspace with Firebase cloud accounts and optional Gemini via Vercel. CSS animations and 3D flashcards, responsive layout. No React build needed.

## Local demo
Install Node LTS, open this folder in VS Code, run `npm start`, open http://localhost:5173 and choose Explore demo. Demo data stays in localStorage and is not migrated to cloud. Run `npm test` for scheduling tests. No npm install needed.

## Cloud accounts
Create Firebase project on Spark, enable Email/Password and Google in Authentication, add localhost under Authentication > Settings > Authorized domains. Create Firestore in production mode; paste firestore.rules in Rules and publish. Register a Web app and replace firebaseConfig object in config.js with the supplied public web config. Never put a service account or Gemini secret there. Reload, register, click the email link, then click I verified my email. Test two accounts for isolation.

## Deploy
Create GitHub repository, upload project files including api directory and vercel.json. Import repository in Vercel as Other framework, no build command, output directory project root. Add deployed hostname to Firebase authorized domains. Test signup, reset and Google login on deployed site. Free tiers subject to provider terms and quotas.

## Optional AI
Create Gemini key in Google AI Studio. In Vercel project Settings > Environment Variables set GEMINI_API_KEY (private), GEMINI_MODEL (exact model ID available to your key, without models/ prefix), FIREBASE_WEB_API_KEY (same public Firebase web key), AI_ALLOWED_EMAILS (comma-separated verified emails allowed to use AI). Redeploy. AI only works on deployed Vercel site, not local demo. Server verifies Firebase token and email ownership before checking allowlist. Do not enable billing if you require no charges. No distributed rate limiter; keep allowlist restricted to yourself and trusted testers. Do not send sensitive personal data to AI. Provider quotas may interrupt AI.

## Scope and limitations
Cloud stores one document per user; intended for small personal workspaces, not concurrent multi-device editing or large files. Reload to see updates from another device. No migration from earlier Flask versions. Planner uses manually created tasks or chapter-to-task buttons, schedules across days with 10-minute breaks outside study budget, and warns about unscheduled work. It does not track partial session completion; regenerate after adjusting task minutes/status. Calendar is monthly only. Notes are plain text. AI supports subject generation, chat-style single prompts and saving answers as notes; no automatic quiz/deck creation. No ambient audio, achievements, or full production security audit. Browser and cloud integration require manual testing. Demo is explicitly separate from authenticated accounts.
