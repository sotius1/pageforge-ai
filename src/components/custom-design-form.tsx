"use client";

import { useState } from "react";

export function CustomDesignForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    description: "",
    timeline: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://formspree.io/f/xpznprza", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, source: "pageforge_custom_design" }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", projectType: "", budget: "", description: "", timeline: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Project Type</label>
          <select
            value={formData.projectType}
            onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50"
          >
            <option value="" className="bg-slate-900">Select type...</option>
            <option value="saas" className="bg-slate-900">SaaS Landing Page</option>
            <option value="ecommerce" className="bg-slate-900">E-commerce</option>
            <option value="portfolio" className="bg-slate-900">Portfolio</option>
            <option value="restaurant" className="bg-slate-900">Restaurant/Food</option>
            <option value="fitness" className="bg-slate-900">Fitness/Health</option>
            <option value="corporate" className="bg-slate-900">Corporate/Business</option>
            <option value="other" className="bg-slate-900">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Budget Range</label>
          <select
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50"
          >
            <option value="" className="bg-slate-900">Select budget...</option>
            <option value="500-1000" className="bg-slate-900">$500 - $1,000</option>
            <option value="1000-3000" className="bg-slate-900">$1,000 - $3,000</option>
            <option value="3000-5000" className="bg-slate-900">$3,000 - $5,000</option>
            <option value="5000+" className="bg-slate-900">$5,000+</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Project Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={4}
          required
          placeholder="Tell us about your project, goals, and any specific requirements..."
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Timeline</label>
        <select
          value={formData.timeline}
          onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
          required
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50"
        >
          <option value="" className="bg-slate-900">Select timeline...</option>
          <option value="asap" className="bg-slate-900">ASAP (Rush)</option>
          <option value="1-2weeks" className="bg-slate-900">1-2 Weeks</option>
          <option value="2-4weeks" className="bg-slate-900">2-4 Weeks</option>
          <option value="1month+" className="bg-slate-900">1+ Month</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full py-4 rounded-xl font-semibold text-white disabled:opacity-50"
      >
        {status === "loading" ? "Submitting..." : status === "success" ? "✓ Request Sent!" : "Request Custom Design"}
      </button>

      {status === "success" && (
        <p className="text-center text-green-400 text-sm">
          Thanks! We'll get back to you within 24 hours.
        </p>
      )}
    </form>
  );
}
