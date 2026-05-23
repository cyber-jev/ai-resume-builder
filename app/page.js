"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

const steps = ["Personal Info", "Experience & Skills", "Generate"];

export default function Home() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [resume, setResume] = useState("");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", location: "",
    jobTitle: "", summary: "", skills: "", experience: "", education: "",
  });

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const generateResume = async () => {
    setLoading(true);
    setResume("");
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      setResume(data.resume);
      setStep(2);
    } catch {
      setResume("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const copyResume = () => {
    navigator.clipboard.writeText(resume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass = "w-full bg-gray-900 border border-gray-700 focus:border-green-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors text-white placeholder-gray-500";
  const labelClass = "block text-xs font-medium text-gray-400 mb-1";

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center px-4 py-8">
      <div className="w-full max-w-2xl">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1 text-green-400 text-xs font-medium mb-3">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
            AI Powered
          </div>
          <h1 className="text-3xl font-bold text-white">AI Resume Builder</h1>
          <p className="text-gray-400 text-sm mt-1">Generate a professional, ATS-optimized resume in seconds</p>
        </div>

        {/* Progress Bar */}
        {step < 2 && (
          <div className="flex items-center justify-between mb-8">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    i <= step ? "bg-green-500 text-white" : "bg-gray-800 text-gray-500"
                  }`}>
                    {i < step ? "✓" : i + 1}
                  </div>
                  <span className={`text-xs mt-1 hidden sm:block ${i <= step ? "text-green-400" : "text-gray-600"}`}>
                    {s}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 transition-colors ${i < step ? "bg-green-500" : "bg-gray-800"}`} />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Step 1 — Personal Info */}
        {step === 0 && (
          <div className="bg-gray-900 rounded-2xl p-6 space-y-4 border border-gray-800">
            <h2 className="text-lg font-semibold text-white mb-4">Personal Information</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Full Name *</label>
                <input className={inputClass} placeholder="John Doe" value={form.name} onChange={(e) => update("name", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Email *</label>
                <input className={inputClass} placeholder="john@email.com" value={form.email} onChange={(e) => update("email", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input className={inputClass} placeholder="+1 234 567 8900" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Location</label>
                <input className={inputClass} placeholder="Lagos, Nigeria" value={form.location} onChange={(e) => update("location", e.target.value)} />
              </div>
            </div>

            <div>
              <label className={labelClass}>Target Job Title *</label>
              <input className={inputClass} placeholder="Frontend Developer & AI Engineer" value={form.jobTitle} onChange={(e) => update("jobTitle", e.target.value)} />
            </div>

            <div>
              <label className={labelClass}>Professional Summary</label>
              <textarea className={`${inputClass} resize-none`} rows={3} placeholder="Brief overview of who you are and what you bring..." value={form.summary} onChange={(e) => update("summary", e.target.value)} />
            </div>

            <button
              onClick={() => setStep(1)}
              disabled={!form.name || !form.email || !form.jobTitle}
              className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed py-3 rounded-xl text-sm font-semibold transition-all active:scale-95"
            >
              Next Step →
            </button>
          </div>
        )}

        {/* Step 2 — Experience & Skills */}
        {step === 1 && (
          <div className="bg-gray-900 rounded-2xl p-6 space-y-4 border border-gray-800">
            <h2 className="text-lg font-semibold text-white mb-4">Experience & Skills</h2>

            <div>
              <label className={labelClass}>Technical Skills *</label>
              <textarea className={`${inputClass} resize-none`} rows={3} placeholder="React, Next.js, JavaScript, Python, Groq AI, REST APIs, Tailwind CSS..." value={form.skills} onChange={(e) => update("skills", e.target.value)} />
            </div>

            <div>
              <label className={labelClass}>Work Experience *</label>
              <textarea className={`${inputClass} resize-none`} rows={5} placeholder="Job Title at Company (Year - Year)&#10;- What you built or achieved&#10;- Technologies used&#10;&#10;Add each role on a new line..." value={form.experience} onChange={(e) => update("experience", e.target.value)} />
            </div>

            <div>
              <label className={labelClass}>Education</label>
              <textarea className={`${inputClass} resize-none`} rows={3} placeholder="BSc Computer Science, University of Lagos (2019)&#10;Or any relevant certifications..." value={form.education} onChange={(e) => update("education", e.target.value)} />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(0)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 py-3 rounded-xl text-sm font-semibold transition-all"
              >
                ← Back
              </button>
              <button
                onClick={generateResume}
                disabled={!form.skills || !form.experience || loading}
                className="flex-1 bg-green-500 hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed py-3 rounded-xl text-sm font-semibold transition-all active:scale-95"
              >
                {loading ? "Generating..." : "✨ Generate Resume"}
              </button>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">⚡</div>
            <p className="text-green-400 font-semibold">Building your resume...</p>
            <p className="text-gray-500 text-sm mt-1">Our AI is crafting something impressive</p>
            <div className="flex justify-center gap-1 mt-4">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
            </div>
          </div>
        )}

        {/* Step 3 — Result */}
        {step === 2 && resume && !loading && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={copyResume}
                className="flex-1 bg-green-500 hover:bg-green-600 py-3 rounded-xl text-sm font-semibold transition-all active:scale-95"
              >
                {copied ? "✅ Copied!" : "📋 Copy Resume"}
              </button>
              <button
                onClick={() => { setStep(0); setResume(""); }}
                className="flex-1 bg-gray-800 hover:bg-gray-700 py-3 rounded-xl text-sm font-semibold transition-all"
              >
                🔄 Start Over
              </button>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 prose prose-invert max-w-none text-sm leading-relaxed">
              <ReactMarkdown>{resume}</ReactMarkdown>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={copyResume}
                className="flex-1 bg-green-500 hover:bg-green-600 py-3 rounded-xl text-sm font-semibold transition-all active:scale-95"
              >
                {copied ? "✅ Copied!" : "📋 Copy Resume"}
              </button>
              <button
                onClick={() => { setStep(0); setResume(""); }}
                className="flex-1 bg-gray-800 hover:bg-gray-700 py-3 rounded-xl text-sm font-semibold transition-all"
              >
                🔄 Build Another
              </button>
            </div>
          </div>
        )}

        <p className="text-center text-gray-700 text-xs mt-6">Built with Next.js & Groq AI</p>
      </div>
    </main>
  );
}