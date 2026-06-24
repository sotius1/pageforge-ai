'use client';

import { useState } from 'react';

interface CompetitorAnalysis {
  url: string;
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export default function ComparePage() {
  const [url1, setUrl1] = useState('');
  const [url2, setUrl2] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ competitor1: CompetitorAnalysis; competitor2: CompetitorAnalysis } | null>(null);
  const [error, setError] = useState('');

  const comparePages = async () => {
    if (!url1 || !url2) return;
    
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/compare', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url1, url2 }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to compare pages');
      }

      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-400';
    if (score >= 60) return 'bg-yellow-400';
    return 'bg-red-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Landing Page Comparator
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Compare two landing pages side-by-side. Discover strengths, weaknesses, and opportunities to outperform your competition.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Your Landing Page URL
                </label>
                <input
                  type="url"
                  value={url1}
                  onChange={(e) => setUrl1(e.target.value)}
                  placeholder="https://your-landing-page.com"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Competitor's Landing Page URL
                </label>
                <input
                  type="url"
                  value={url2}
                  onChange={(e) => setUrl2(e.target.value)}
                  placeholder="https://competitor.com"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>
            <button
              onClick={comparePages}
              disabled={loading || !url1 || !url2}
              className="w-full px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? 'Analyzing...' : 'Compare Pages'}
            </button>
            {error && (
              <p className="mt-4 text-red-400 text-sm">{error}</p>
            )}
          </div>

          {result && (
            <div className="space-y-8">
              {/* Score Comparison */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                <h2 className="text-2xl font-bold text-white mb-6">Overall Score Comparison</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className={`text-5xl font-bold mb-2 ${getScoreColor(result.competitor1.score)}`}>
                      {result.competitor1.score}/100
                    </div>
                    <div className="text-slate-400 mb-4">Your Page</div>
                    <div className="w-full bg-slate-700 rounded-full h-4">
                      <div
                        className={`h-4 rounded-full ${getScoreBg(result.competitor1.score)} transition-all duration-500`}
                        style={{ width: `${result.competitor1.score}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className={`text-5xl font-bold mb-2 ${getScoreColor(result.competitor2.score)}`}>
                      {result.competitor2.score}/100
                    </div>
                    <div className="text-slate-400 mb-4">Competitor</div>
                    <div className="w-full bg-slate-700 rounded-full h-4">
                      <div
                        className={`h-4 rounded-full ${getScoreBg(result.competitor2.score)} transition-all duration-500`}
                        style={{ width: `${result.competitor2.score}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Analysis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Competitor 1 */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                  <h3 className="text-xl font-bold text-white mb-4">Your Page</h3>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-green-400 mb-2">Strengths</h4>
                    <ul className="space-y-2">
                      {result.competitor1.strengths.map((strength, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-green-400 mt-1">✓</span>
                          <span className="text-slate-300">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-red-400 mb-2">Weaknesses</h4>
                    <ul className="space-y-2">
                      {result.competitor1.weaknesses.map((weakness, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-red-400 mt-1">✗</span>
                          <span className="text-slate-300">{weakness}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-indigo-400 mb-2">Suggestions</h4>
                    <ul className="space-y-2">
                      {result.competitor1.suggestions.map((suggestion, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-indigo-400 mt-1">→</span>
                          <span className="text-slate-300">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Competitor 2 */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                  <h3 className="text-xl font-bold text-white mb-4">Competitor</h3>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-green-400 mb-2">Strengths</h4>
                    <ul className="space-y-2">
                      {result.competitor2.strengths.map((strength, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-green-400 mt-1">✓</span>
                          <span className="text-slate-300">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-red-400 mb-2">Weaknesses</h4>
                    <ul className="space-y-2">
                      {result.competitor2.weaknesses.map((weakness, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-red-400 mt-1">✗</span>
                          <span className="text-slate-300">{weakness}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-indigo-400 mb-2">Suggestions</h4>
                    <ul className="space-y-2">
                      {result.competitor2.suggestions.map((suggestion, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-indigo-400 mt-1">→</span>
                          <span className="text-slate-300">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Want to outperform your competitor?
                </h3>
                <p className="text-indigo-100 mb-6">
                  Use PageForge AI to generate a high-converting landing page that beats the competition.
                </p>
                <a
                  href="/generate"
                  className="inline-block px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors"
                >
                  Generate Your Page
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
