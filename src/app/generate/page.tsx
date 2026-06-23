"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface GeneratedPage {
  html: string;
  title: string;
  description: string;
}

export default function GeneratePage() {
  const [description, setDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPage, setGeneratedPage] = useState<GeneratedPage | null>(null);
  const [error, setError] = useState("");
  const [pagesGenerated, setPagesGenerated] = useState(0);
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("pageforge_pages_generated");
    if (stored) setPagesGenerated(parseInt(stored));
    const pro = localStorage.getItem("pageforge_pro");
    if (pro === "true") setIsPro(true);
  }, []);

  const handleGenerate = async () => {
    if (!description.trim()) {
      setError("Please describe your business or idea");
      return;
    }
    if (!isPro && pagesGenerated >= 3) {
      setError("You've reached the free tier limit. Upgrade to Pro for unlimited pages!");
      return;
    }

    setIsGenerating(true);
    setError("");
    setGeneratedPage(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Generation failed");
      }

      const data = await response.json();
      setGeneratedPage(data);
      if (!isPro) {
        const newCount = pagesGenerated + 1;
        setPagesGenerated(newCount);
        localStorage.setItem("pageforge_pages_generated", newCount.toString());
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUpgrade = async () => {
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "pro" }),
      });
      const data = await response.json();
      if (data.url) {
        if (data.url.includes("demo=true")) {
          // Demo mode - simulate upgrade
          setIsPro(true);
          localStorage.setItem("pageforge_pro", "true");
          localStorage.setItem("pageforge_pages_generated", "0");
          setPagesGenerated(0);
          alert("Demo Mode: Pro features unlocked! In production, this would redirect to Stripe checkout.");
        } else {
          window.location.href = data.url;
        }
      }
    } catch (err) {
      setError("Failed to start checkout. Please try again.");
    }
  };

  const downloadHTML = () => {
    if (!generatedPage) return;
    const blob = new Blob([generatedPage.html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${generatedPage.title.toLowerCase().replace(/\s+/g, "-")}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold gradient-text">PageForge AI</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full glass">
              <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm text-slate-300">
                {isPro ? "Pro Account" : `${pagesGenerated}/3 free pages`}
              </span>
            </div>
            {!isPro && (
              <button onClick={handleUpgrade} className="btn-primary px-4 py-2 rounded-lg text-sm font-medium text-white">
                Upgrade to Pro
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text-white">Generate Your Landing Page</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Describe your business, product, or idea. Our AI will create a complete, professional landing page for you.
            </p>
          </div>

          {/* Input Section */}
          <div className="glass-card rounded-2xl p-8 mb-8">
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Describe your business or project
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="E.g., A SaaS platform that helps small businesses automate their social media posting using AI. Target audience: small business owners and marketing managers. Key features: multi-platform scheduling, AI content generation, analytics dashboard..."
              className="w-full h-40 bg-slate-900/50 border border-white/10 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
            />
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-slate-500">
                {isPro ? "Unlimited generations" : `${3 - pagesGenerated} free generations remaining`}
              </p>
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="btn-primary px-8 py-3 rounded-xl font-semibold text-white flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Generate Page
                  </>
                )}
              </button>
            </div>
            {error && (
              <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Preview Section */}
          {generatedPage && (
            <div className="glass-card rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Your Generated Page</h2>
                <div className="flex gap-3">
                  <button
                    onClick={downloadHTML}
                    className="btn-secondary px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download HTML
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedPage.html);
                      alert("HTML copied to clipboard!");
                    }}
                    className="btn-primary px-4 py-2 rounded-lg text-sm font-medium text-white flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy Code
                  </button>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/10 bg-slate-900">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                </div>
                <iframe
                  srcDoc={generatedPage.html}
                  className="w-full h-[600px] bg-white"
                  sandbox="allow-scripts"
                />
              </div>
            </div>
          )}

          {/* Example Prompts */}
          {!generatedPage && (
            <div className="mt-12">
              <h3 className="text-lg font-semibold text-slate-300 mb-4 text-center">Need inspiration? Try one of these:</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  "An AI-powered writing assistant that helps users create better content faster. Features: grammar checking, tone adjustment, SEO optimization. Target: content creators and marketers.",
                  "A fitness app that creates personalized workout plans using machine learning. Target audience: busy professionals aged 25-45. Key features: adaptive routines, progress tracking, nutrition tips.",
                  "A sustainable fashion marketplace connecting eco-conscious brands with environmentally aware consumers. Features: carbon footprint tracking, ethical ratings, community reviews.",
                  "An online learning platform specializing in practical programming skills with project-based curriculum. Target: career changers and junior developers.",
                  "A B2B SaaS for inventory management with AI-powered demand forecasting. Target: small to medium retailers and e-commerce businesses.",
                  "A mental wellness app offering guided meditation and mood tracking with AI personalization. Target: stressed professionals and students."
                ].map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => setDescription(prompt)}
                    className="text-left p-4 rounded-xl glass hover:border-indigo-500/30 transition-all group"
                  >
                    <p className="text-sm text-slate-400 group-hover:text-slate-300 line-clamp-3">{prompt}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
