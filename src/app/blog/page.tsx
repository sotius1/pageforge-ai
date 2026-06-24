'use client';

import Link from 'next/link';
import { useState } from 'react';

const blogPosts = [
  {
    id: '1',
    title: 'How AI is Revolutionizing Web Design in 2026',
    excerpt: 'Discover how artificial intelligence is transforming the way we create websites, making professional design accessible to everyone.',
    date: 'June 23, 2026',
    readTime: '5 min read',
    category: 'AI & Design',
    gradient: 'from-indigo-500 to-purple-500'
  },
  {
    id: '2',
    title: '10 Landing Page Templates That Convert in 2026',
    excerpt: 'A curated list of the highest-converting landing page templates, backed by data and real-world performance metrics.',
    date: 'June 20, 2026',
    readTime: '8 min read',
    category: 'Templates',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: '3',
    title: 'The Complete Guide to AI-Powered Website Generation',
    excerpt: 'Everything you need to know about using AI to generate websites, from prompt engineering to deployment strategies.',
    date: 'June 18, 2026',
    readTime: '12 min read',
    category: 'Tutorial',
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    id: '4',
    title: 'Why Every Startup Needs a Landing Page in 2026',
    excerpt: 'The importance of landing pages for modern startups and how to create one that actually drives conversions.',
    date: 'June 15, 2026',
    readTime: '6 min read',
    category: 'Startups',
    gradient: 'from-cyan-500 to-blue-500'
  },
  {
    id: '5',
    title: 'From Idea to Launch: Building a SaaS in 30 Days',
    excerpt: 'A behind-the-scenes look at how we built PageForge AI from concept to production in just one month.',
    date: 'June 10, 2026',
    readTime: '10 min read',
    category: 'Case Study',
    gradient: 'from-amber-500 to-orange-500'
  },
  {
    id: '6',
    title: 'The Future of No-Code: What\'s Next After Webflow?',
    excerpt: 'Exploring the next generation of no-code tools and how AI is bridging the gap between design and development.',
    date: 'June 5, 2026',
    readTime: '7 min read',
    category: 'No-Code',
    gradient: 'from-emerald-500 to-teal-500'
  }
];

export default function BlogPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/10 via-slate-950 to-purple-900/10"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          PageForge
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/playbook" className="text-sm text-slate-400 hover:text-white transition-colors">Playbook</Link>
          <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">Home</Link>
          <Link href="/pricing" className="text-sm text-slate-400 hover:text-white transition-colors">Pricing</Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-12 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            PageForge Blog
          </span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Insights, tutorials, and news about AI-powered web design and the future of no-code development.
        </p>
      </div>

      {/* Newsletter */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 mb-16">
        <div className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800/50 backdrop-blur-sm">
          <h2 className="text-2xl font-bold mb-2 text-center">Subscribe to our newsletter</h2>
          <p className="text-slate-400 text-center mb-6">Get the latest articles and updates delivered to your inbox.</p>
          {subscribed ? (
            <p className="text-center text-green-400">Thanks for subscribing! Check your inbox for confirmation.</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Blog Grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group rounded-2xl bg-slate-900/50 border border-slate-800/50 overflow-hidden hover:border-slate-700 transition-all"
            >
              <div className={`h-48 bg-gradient-to-br ${post.gradient} relative`}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-medium backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-400 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <button className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors">
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/50 mt-20">
        <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © 2026 PageForge AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/" className="text-sm text-slate-500 hover:text-white transition-colors">Home</Link>
            <Link href="/pricing" className="text-sm text-slate-500 hover:text-white transition-colors">Pricing</Link>
            <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
