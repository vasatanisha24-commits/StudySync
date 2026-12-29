# StudySync — Intelligent Study Planner & AI Copilot

**Plan smarter. Stay focused. Learn better.**

StudySync is a full-stack student productivity platform designed to simplify academic planning, task management, revision and personalized learning through an integrated AI study assistant.

It combines algorithm-based study scheduling, interactive productivity tools, cloud storage and generative AI in a unified web application.

## 🔗 Live Demo

- **Live Application:** [Launch StudySync](https://study-sync-red.vercel.app/)
- **GitHub Repository:** [View Source Code](https://github.com/vasatanisha24-commits/StudySync)

## ✨ Key Features

| Feature | Description |
|---|---|
| Smart Dashboard | Centralized overview of academic activities and progress |
| Subject Management | Subject suggestions, descriptions and chapter organization |
| Adaptive Study Planner | Algorithm-based scheduling using deadlines and task priorities |
| Task Management | Interactive drag-and-drop task board |
| Chapter Tracking | Monitor syllabus completion and academic progress |
| SyncAI | Gemini-powered assistant for explanations, summaries and quizzes |
| Smart Notes | Create and organize study notes |
| Flashcards | Interactive revision and self-assessment |
| Focus Timer | Pomodoro-style productivity sessions |
| Study Calendar | Organize academic tasks and upcoming deadlines |
| Analytics | Visualize study activity and task completion |
| Cloud Synchronization | Store personal study data using Firebase Firestore |
| Secure Authentication | Email/password and Google authentication |
| Demo Mode | Explore core features without creating an account |

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (ES6+) |
| Build Tool | Vite |
| Backend | Node.js, Vercel Serverless Functions |
| Database | Firebase Cloud Firestore |
| Authentication | Firebase Authentication |
| Artificial Intelligence | Google Gemini API |
| Deployment | Vercel |
| Version Control | Git and GitHub |
| Testing | Node.js Test Runner |

## 🏗️ System Architecture

```text
                 STUDENT
                    |
                    v
          StudySync Web Interface
                    |
         +----------+----------+
         |          |          |
         v          v          v
      Study      Firebase    Vercel
    Scheduling     Auth       API
      Engine        |          |
                    v          v
                Firestore   Gemini AI
```

The application uses a client-side scheduling engine for study planning, Firebase for authentication and persistent cloud data, and a serverless backend for secure communication with the Gemini API.

## 🤖 SyncAI — AI Study Copilot

SyncAI provides educational assistance through Google's Gemini API.

Students can use it to:

- Understand complex academic concepts.
- Generate practice questions.
- Summarize study material.
- Explore study strategies.
- Request explanations with examples.
- Prepare for examinations.

AI requests are processed through a server-side endpoint, keeping the Gemini API key separate from the public frontend.

AI availability depends on authentication, provider availability and API quota.

## 🧠 Adaptive Study Scheduling

StudySync includes an algorithm-based scheduling engine that organizes academic tasks using factors such as task priority, deadlines and available study time.

The scheduling engine is independent of the generative AI assistant, allowing core planning features to operate without Gemini API requests.

## 📂 Project Structure

```text
StudySync/
├── api/
│   └── ai.js
├── app.js
├── catalog.js
├── config.js
├── engine.mjs
├── engine.test.mjs
├── firestore.rules
├── index.html
├── style.css
├── package.json
├── vite.config.js
├── vercel.json
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- Firebase project
- Gemini API key for AI functionality
- Vercel account for deployment

### Installation

Clone the repository:

```bash
git clone https://github.com/vasatanisha24-commits/StudySync.git
cd StudySync
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Open:

```text
http://localhost:5173
```

### Firebase Configuration

Create a Firebase project, enable authentication and Cloud Firestore, and update the Firebase web configuration in `config.js`.

Apply the appropriate Firestore security rules.

### Environment Variables

Configure the following server-side environment variables in Vercel:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_model_id
FIREBASE_WEB_API_KEY=your_firebase_web_api_key
```

Never commit private API keys to GitHub.

The standard Vite development server runs the frontend. The AI endpoint requires a compatible serverless development environment or Vercel deployment.

### Production Build

```bash
npm run build
```

### Run Tests

```bash
npm test
```

## 🔐 Security

- Firebase-based user authentication.
- Verified account checks for AI requests.
- Server-side Gemini API integration.
- Private API keys stored in environment variables.
- Firestore access control through security rules.
- Input validation for AI requests.

## 📈 Future Enhancements

- Persistent per-user AI usage limits.
- AI-generated personalized revision plans.
- Advanced spaced repetition scheduling and review analytics.
- Collaborative study groups.
- Advanced learning analytics.
- Progressive Web App support.
- Gamified achievements and study streaks.

## 🎯 Project Objectives

StudySync was developed to explore practical full-stack development while solving a common student problem: managing academic responsibilities across multiple disconnected tools.

The project demonstrates the integration of frontend development, cloud databases, authentication, scheduling algorithms, serverless architecture and generative AI.

## 👩‍💻 Development

Developed as a student portfolio project using modern web technologies and AI-assisted development.

Built with a focus on practical learning, usability and real-world application development.

## ⭐ Support

If you find this project useful, consider starring the repository or sharing your feedback.


## Technical Documentation

- [System Architecture](docs/ARCHITECTURE.md)
- Automated scheduling and review tests: `npm test`
- Production build verification: `npm run build`
- CI workflows: `.github/workflows/ci.yml`
