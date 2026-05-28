# 📄 AI Resume Builder — Generate a Professional Resume in Seconds

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![Groq](https://img.shields.io/badge/Groq-LLM-orange?style=flat-square)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

> Stop staring at a blank page. Fill in your details, let AI do the heavy lifting, and walk away with a professional, ATS-optimized resume in seconds.

🔗 **Live Demo:** [ai-resume-builder-cyberjev.vercel.app](https://ai-resume-builder-cyberjev.vercel.app)  
👨‍💻 **Built by:** [Jev](https://johnnyjev.vercel.app) — Frontend Developer & AI Engineer

---

## 🎯 Why I Built This

Writing a resume is one of the most dreaded tasks in any job search. Most people either don't know what to write, undersell themselves, or produce resumes that get filtered out by ATS systems before a human ever sees them.

I built this tool to solve that — giving anyone the ability to produce a polished, professional, ATS-friendly resume in under 2 minutes by combining their real experience with AI-powered writing.

This project demonstrates:
- Multi-step form UX design and state management
- Full-stack AI integration with real user input
- Production-ready SaaS-style product thinking
- Clean, mobile-first UI with Tailwind CSS

---

## ✨ Features

- 📋 **3-Step Guided Flow** — personal info → experience & skills → generated resume
- 🤖 **AI-Powered Writing** — transforms your raw input into polished professional language
- 🎯 **ATS-Optimized** — structured to pass Applicant Tracking Systems
- 💪 **Strong Action Verbs** — AI uses impactful language that stands out
- 📊 **Quantified Achievements** — AI adds metrics and results where possible
- 📋 **One-Click Copy** — copy your entire resume instantly
- 🔄 **Build Multiple Resumes** — start over and tailor for different roles
- 📱 **Fully Responsive** — works on any device
- ⚡ **Instant Generation** — powered by Groq's ultra-fast inference

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Frontend | React 19, Tailwind CSS |
| AI / LLM | Groq API (llama-3.3-70b-versatile) |
| Markdown Rendering | react-markdown |
| Deployment | Vercel |
| Package Manager | npm |

---

## 📦 NPM Packages Used

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "groq-sdk": "^0.8.0",
    "react-markdown": "^9.0.0",
    "tailwindcss": "^3.4.0"
  }
}
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A Groq API key (free at [console.groq.com](https://console.groq.com))

### Installation

```bash
# Clone the repository
git clone https://github.com/cyber-jev/ai-resume-builder.git

# Navigate into the project
cd ai-resume-builder

# Install dependencies
npm install

# Create environment file
touch .env.local
```

### Environment Variables

```env
GROQ_API_KEY=your_groq_api_key_here
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
ai-resume-builder/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.js        # API route — resume generation with Groq
│   ├── globals.css              # Global styles
│   ├── layout.js                # Root layout
│   └── page.js                  # Main UI — multi-step form + result
├── public/                      # Static assets
├── .env.local                   # Environment variables (not committed)
├── .gitignore
├── next.config.js
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🔄 How It Works

```
Step 1: User fills in personal info + target job title
        ↓
Step 2: User adds skills, work experience, education
        ↓
Step 3: All data sent to /api/generate
        ↓
Groq LLM generates a complete, polished resume
        ↓
Resume rendered as formatted markdown
        ↓
User copies resume with one click
```

---

## 💡 Who This Is For

- 🎓 **Fresh graduates** — who don't know how to format their first resume
- 🔄 **Career changers** — repositioning their experience for a new industry
- 📈 **Experienced professionals** — who want a faster, cleaner resume
- 🌍 **Remote job seekers** — targeting international companies and ATS systems
- 💼 **Freelancers** — creating resumes for different client proposals

---

## 🌐 Deployment

Deployed on **Vercel**. To deploy your own:

1. Push to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Add `GROQ_API_KEY` environment variable
4. Deploy!

---

## 👨‍💻 About the Developer

Built by **Jev** — a Frontend Developer & AI Engineer based in Port Harcourt, Nigeria.

- 🌐 Portfolio: [johnnyjev.vercel.app](https://johnnyjev.vercel.app)
- 💼 LinkedIn: [linkedin.com/in/johnnyjev](https://linkedin.com/in/johnnyjev)
- 🐙 GitHub: [github.com/cyber-jev](https://github.com/cyber-jev)
- 📧 Email: johnnye4u2c@gmail.com

---

## 📄 License

MIT License — free to use, modify, and build upon.

---

> *"The best way to learn is by building things that actually work."* — Jev
