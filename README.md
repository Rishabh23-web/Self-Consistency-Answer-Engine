# ⚖️ Self-Consistency Answer Engine

A powerful, full-stack multi-agent AI system designed to simultaneously query both **OpenAI (GPT-4o-mini)** and **Google Gemini (2.5 Flash)**, and then use an impartial, blind AI Judge to determine the absolute best response based on accuracy and readability.

## ✨ Features

- **Simultaneous Multi-Agent Prompting:** Fetches responses from both OpenAI and Gemini at the same time.
- **Blind AI Judge Evaluation:** Randomizes the responses (Response A vs. Response B) and uses a strict AI judge to evaluate them. This completely eliminates inherent model bias (e.g., an OpenAI judge heavily favoring OpenAI's writing style).
- **Structured Outputs (Zod):** Uses strict JSON validation via Zod and OpenAI's structured outputs to ensure the AI judge reliably returns perfectly formatted reasoning and a definitive winner.
- **Premium Frontend:** A stunning, modern React interface built with Tailwind CSS v4, featuring a sleek dark mode, glassmorphism, and dynamic animations.

## 🛠️ Technology Stack

**Frontend:**
- React (Vite)
- Tailwind CSS v4

**Backend:**
- Node.js & Express
- OpenAI SDK
- Google Gen AI SDK
- Zod (for schema validation)

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed (v20+ recommended for native `.env` support)
- An OpenAI API Key
- A Google Gemini API Key

### 1. Backend Setup

Navigate to the `backend` folder and configure your environment variables:
```bash
cd backend
```
Create a `.env` file in the `backend` folder with your keys:
```env
OPENAI_API_KEY=your_openai_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

### 2. Installation

Install dependencies for the root/backend:
```bash
# From the root directory
npm install
```

Install dependencies for the frontend:
```bash
cd frontend
npm install
```

### 3. Running the Application

You will need two terminal windows to run both the frontend and backend simultaneously.

**Terminal 1: Start the Backend**
```bash
# From the root directory
npm start
```
*(This uses Node's native `--env-file` flag to securely load your backend environment variables.)*

**Terminal 2: Start the Frontend**
```bash
cd frontend
npm run dev
```

Open your browser and navigate to `http://localhost:5173` to interact with the engine!

## 🧠 Architecture Overview

1. **User Request:** The React frontend captures a prompt and sends a `POST` request to `/api/evaluate`.
2. **Parallel Generation:** The backend simultaneously queries OpenAI and Gemini.
3. **Blind Formatting:** The backend randomly assigns the responses to "Response A" and "Response B".
4. **Judging:** The `judge.js` SDK calls an AI judge with strict Zod constraints, instructing it to pick "A" or "B" and provide a rationale.
5. **Resolution:** The backend maps the winning letter back to the actual model name and returns a clean payload to the frontend for display.
