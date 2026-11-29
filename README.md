# CAREERLY — AI Career Intelligence & Growth Engine 🚀

> **Built for the UnsaidTalks AI-Powered Career Development Platform Hackathon**  
> **Team:** Sukanya & Team CAREERLY  
> **🌐 Live Application**: [https://careerly-ai-cnoo.onrender.com/](https://careerly-ai-cnoo.onrender.com/)  
> **🎬 Demo Video**: [Watch CAREERLY Video Walkthrough](https://drive.google.com/file/d/1tAlWlsRtyVHjeXWxE87OHw0VUuRNFRCc/view?usp=drivesdk)  
> **Date:** 29 November 2026  

---

## 🌟 Overview

The technology industry evolves rapidly, leaving students and fresh graduates struggling to navigate career paths, identify skill gaps, and prepare for industry opportunities without relying on unstructured resources. **CAREERLY** is an intelligent AI Career Intelligence & Growth Engine that bridges this gap. 

It acts as an intelligent career companion that understands student profiles, evaluates technical knowledge, identifies skill gaps, generates personalized 4–12 week learning roadmaps, recommends portfolio projects, matches job openings, and provides AI interview practice.

---

## ✨ Key Features & Deliverables

1. **🚀 Immersive Landing & Intro Experience**: Features a futuristic student workspace hero, an interactive `3, 2, 1` welcome loader with an AI assistant avatar greeting sequence, and live growth metrics.
2. **🧠 Bala AI Mentor**: 24/7 AI career coach embedded directly in the dashboard and chat drawer with a glowing neural crest avatar and real-time guidance.
3. **🌐 Interactive Career Exploration Graph**: A glowing chain-like mindmap network connecting software engineering, AI/ML, and product management tracks with node inspection.
4. **📊 Advanced Predictive Analytics**: Recharts-powered growth curves, skill competency breakdown bars, and habit consistency tracking.
5. **📋 Skill Assessment & Gap Analysis**: Role-specific 10-question quizzes with instant scoring and transparent weighted readiness calculations.
6. **🗺️ Adaptive AI Roadmaps**: Personalized 4, 8, or 12-week learning plans with task completion checkboxes and milestone tracking.
7. **🛠️ Applied Project Hub**: Tailored beginner-to-advanced project recommendations complete with milestones and tech stacks.
8. **📄 AI Resume Maker & ATS Validator**: Resume editor with instant AI ATS compatibility audit scores and missing keyword detection.
9. **💼 Job & Internship Matcher**: Real-time matching against active entry-level job openings based on verified skill readiness.
10. **👥 Peer Study Pods**: Collaborative accountability pods for peer motivation and study sprints.
11. **🎤 Interview Lab & Mastery Flashcards**: Mock interview evaluations and digital flashcards with a concept mastery rating system (`Needs Work`, `Reviewing`, `Mastered`).

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React Icons, Recharts, Framer Motion.
- **Backend**: Node.js, Express, TypeScript (`tsx`).
- **AI Integration**: `@google/genai` SDK (`gemini-3.1-flash-lite` & `gemini-4-hydrogen` models) for structured JSON career recommendations, resume parsing, roadmap generation, and interview feedback.
- **Persistence**: LocalStorage with persistent state management and Supabase-ready architecture.

---

## ⚙️ Setup & Installation Instructions

### Prerequisites
- Node.js (v18+)
- Gemini API Key (automatically injected via AI Studio Secrets at runtime)

### Installation Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/careerly.git
   cd careerly
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Copy `.env.example` to `.env` and configure your API key:
   ```env
   GEMINI_API_KEY="your-gemini-api-key"
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   The application runs locally on `http://localhost:3000`.

5. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🤖 AI Usage & Model Implementation

CAREERLY leverages the `@google/genai` TypeScript SDK on the server-side (`server.ts`) to ensure secure API key handling without browser exposure:
- **Career Matching (`/api/gemini/career-recommend`)**: Analyzes student profiles and outputs structured JSON match percentages and reasoning.
- **Resume Parser (`/api/gemini/parse-resume`)**: Extracts skills, experience level, and ATS keywords.
- **Roadmap Generator (`/api/gemini/roadmap-generate`)**: Dynamically constructs week-by-week learning tasks and deliverables.
- **Interview Feedback (`/api/gemini/interview-feedback`)**: Evaluates user answers and provides missing concepts and improved sample answers.
- **Mentor Chat (`/api/gemini/chat`)**: Multi-turn contextual career coaching.

---

## 🎥 Live App & Demonstration Video

> **🌐 Live Deployment**: [https://careerly-ai-cnoo.onrender.com/](https://careerly-ai-cnoo.onrender.com/)  
> **🎬 Demo Video**: [Watch CAREERLY Video Walkthrough](https://drive.google.com/file/d/1tAlWlsRtyVHjeXWxE87OHw0VUuRNFRCc/view?usp=drivesdk)

---

## 📝 License & Acknowledgments
Built with ❤️ by Sukanya & Team CAREERLY for the UnsaidTalks Hackathon. Powered by Google AI Studio & Gemini API.
