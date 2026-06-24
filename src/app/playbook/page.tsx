import Link from "next/link";
import { PlaybookPurchase } from "@/components/playbook-purchase";

export default function PlaybookPage() {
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
            <Link href="/generate" className="text-sm text-slate-400 hover:text-white transition-colors">
              Try Free
            </Link>
            <Link href="/pricing" className="btn-primary px-4 py-2 rounded-lg text-sm font-medium text-white">
              Pricing
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* Hero */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
              <span className="text-2xl">📚</span>
              <span className="text-sm font-medium text-indigo-400">Complete Guide + Templates</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text-white">The AI Landing Page</span>
              <br />
              <span className="gradient-text">Playbook</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-8">
              Everything you need to launch your SaaS in 24 hours using AI. 
              Includes 50+ prompts, copywriting templates, and real case studies.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <span className="px-3 py-1 rounded-full glass-card text-sm text-slate-300">📄 100+ Pages</span>
              <span className="px-3 py-1 rounded-full glass-card text-sm text-slate-300">🎯 50+ Prompts</span>
              <span className="px-3 py-1 rounded-full glass-card text-sm text-slate-300">📊 Case Studies</span>
              <span className="px-3 py-1 rounded-full glass-card text-sm text-slate-300">🎨 Templates</span>
            </div>
            <div className="flex justify-center items-baseline gap-2 mb-8">
              <span className="text-slate-500 line-through text-2xl">$49</span>
              <span className="text-5xl font-bold gradient-text">$29</span>
              <span className="text-slate-400">one-time</span>
            </div>
            <PlaybookPurchase />
          </div>

          {/* What's Inside */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">What's Inside</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: "📖",
                  title: "Complete Ebook (100+ Pages)",
                  description: "Step-by-step guide to creating high-converting landing pages with AI"
                },
                {
                  icon: "🎯",
                  title: "50+ Landing Page Prompts",
                  description: "Ready-to-use prompts for SaaS, e-commerce, portfolios, and more"
                },
                {
                  icon: "✍️",
                  title: "Copywriting Templates",
                  description: "Headlines, CTAs, and body copy templates that convert"
                },
                {
                  icon: "🎨",
                  title: "Design Checklist",
                  description: "Before-you-launch checklist to ensure your page converts"
                },
                {
                  icon: "🧪",
                  title: "A/B Testing Framework",
                  description: "Systematic approach to optimizing your landing page"
                },
                {
                  icon: "📈",
                  title: "Case Studies",
                  description: "Real examples of 2-3x conversion rate improvements"
                },
                {
                  icon: "🎥",
                  title: "Video Tutorials",
                  description: "Watch the process in action with screen recordings"
                },
                {
                  icon: "🛠️",
                  title: "Tool Stack Guide",
                  description: "Best AI tools for landing page creation in 2025"
                },
                {
                  icon: "📋",
                  title: "Launch Checklist",
                  description: "30-point checklist to ensure you don't miss anything"
                }
              ].map((item, i) => (
                <div key={i} className="glass-card rounded-2xl p-6 hover:border-indigo-500/30 transition-colors">
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-semibold mb-2 text-white">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Who This Is For */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">Who This Is For</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  emoji: "🚀",
                  title: "Indie Hackers",
                  description: "Launch your side project fast without spending weeks on design"
                },
                {
                  emoji: "💼",
                  title: "Startup Founders",
                  description: "Validate your idea with a professional landing page in hours, not weeks"
                },
                {
                  emoji: "🛍️",
                  title: "E-commerce Owners",
                  description: "Create product pages that convert visitors into buyers"
                },
                {
                  emoji: "🎓",
                  title: "Course Creators",
                  description: "Build a landing page that sells your online course"
                },
                {
                  emoji: "📱",
                  title: "App Developers",
                  description: "Showcase your app with a page that drives downloads"
                },
                {
                  emoji: "🎨",
                  title: "Freelancers",
                  description: "Offer landing page creation services to clients using AI"
                }
              ].map((persona, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl mb-3">{persona.emoji}</div>
                  <h3 className="font-semibold text-white mb-2">{persona.title}</h3>
                  <p className="text-sm text-slate-400">{persona.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* What You'll Learn */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">What You'll Learn</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {[
                "How to write landing page prompts that get amazing results",
                "The exact structure of high-converting landing pages",
                "Design principles that make people trust your brand",
                "How to A/B test your way to 2-3x conversions",
                "Common landing page mistakes (and how to avoid them)",
                "How to launch your SaaS in 24 hours using AI",
                "The best free and paid tools for 2025",
                "How to write copy that sells without being salesy",
                "Optimization strategies from real case studies",
                "How to measure what matters (beyond vanity metrics)"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-indigo-400 mt-1">✓</span>
                  <span className="text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">What People Are Saying</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  quote: "This playbook helped me launch my SaaS in one weekend. The prompts are incredibly detailed and the templates saved me hours.",
                  author: "Sarah Chen",
                  role: "Indie Hacker"
                },
                {
                  quote: "I've been building landing pages for 5 years and still learned new optimization techniques. The A/B testing framework alone is worth the price.",
                  author: "Marcus Johnson",
                  role: "Freelance Developer"
                },
                {
                  quote: "Finally, a practical guide that doesn't waste time on theory. I implemented the checklist and my conversion rate jumped 40%.",
                  author: "Alex Rivera",
                  role: "Startup Founder"
                }
              ].map((testimonial, i) => (
                <div key={i} className="glass-card rounded-2xl p-6">
                  <p className="text-slate-300 mb-4 italic">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold text-white">{testimonial.author}</p>
                    <p className="text-sm text-slate-400">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">Frequently Asked Questions</h2>
            <div className="max-w-2xl mx-auto space-y-4">
              {[
                {
                  q: "Do I need design skills?",
                  a: "No! This playbook is designed for non-designers. We show you how to use AI tools to create professional-looking pages without any design experience."
                },
                {
                  q: "What if I'm not technical?",
                  a: "Perfect. This guide is written for beginners. We walk you through every step, from writing your first prompt to launching your page."
                },
                {
                  q: "How long will it take to get results?",
                  a: "Most readers launch their first landing page within 24 hours of reading the playbook. Optimization takes ongoing effort, but you'll see immediate improvements."
                },
                {
                  q: "Is this only for SaaS?",
                  a: "No! While many examples are SaaS-focused, the principles apply to any type of landing page: e-commerce, portfolios, courses, restaurants, and more."
                },
                {
                  q: "What if I don't like it?",
                  a: "We offer a 30-day money-back guarantee. If the playbook doesn't help you create better landing pages, we'll refund every penny."
                },
                {
                  q: "Do I get updates?",
                  a: "Yes! You'll receive free updates for life as we add new content, prompts, and case studies."
                }
              ].map((faq, i) => (
                <div key={i} className="glass rounded-xl p-6">
                  <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-slate-400 text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center glass-card rounded-3xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Ready to Launch Your Landing Page?
            </h2>
            <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
              Join 500+ founders who've used the AI Landing Page Playbook to launch faster and convert better.
            </p>
            <div className="flex justify-center items-baseline gap-2 mb-6">
              <span className="text-slate-500 line-through text-2xl">$49</span>
              <span className="text-5xl font-bold gradient-text">$29</span>
              <span className="text-slate-400">one-time</span>
            </div>
            <PlaybookPurchase />
            <p className="text-sm text-slate-500 mt-4">30-day money-back guarantee • Instant download</p>
          </div>
        </div>
      </main>
    </div>
  );
}
