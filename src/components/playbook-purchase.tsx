"use client";

import { useState } from "react";

export function PlaybookPurchase() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/playbook/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok && data.checkoutUrl) {
        // Redirect to Stripe checkout
        window.location.href = data.checkoutUrl;
      } else {
        setError(data.error || "Something went wrong");
        setStatus("error");
      }
    } catch {
      setError("Network error. Please try again.");
      setStatus("error");
    }
  };

  return (
    <div className="max-w-md mx-auto">
      {status === "success" ? (
        <div className="glass-card rounded-2xl p-8 text-center">
          <div className="text-4xl mb-4">✅</div>
          <h3 className="text-xl font-bold text-white mb-2">You're In!</h3>
          <p className="text-slate-400 mb-4">
            Check your email for your download link. If you don't see it within 5 minutes, check your spam folder.
          </p>
          <p className="text-sm text-slate-500">
            Questions? Email us at hello@pageforge-ai.com
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Enter your email to get instant access
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 transition-all shadow-lg shadow-indigo-500/25"
          >
            {status === "loading" ? "Processing..." : "Get Instant Access - $29"}
          </button>
          {status === "error" && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}
          <p className="text-xs text-slate-500 text-center">
            30-day money-back guarantee • Instant download • No recurring charges
          </p>
        </form>
      )}
    </div>
  );
}
