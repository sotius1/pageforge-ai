'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function PricingPage() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Free',
      description: 'Perfect for trying out PageForge AI',
      price: { monthly: 0, yearly: 0 },
      features: [
        '5 pages per month',
        'Basic templates',
        'HTML export',
        'PageForge branding',
        'Community support'
      ],
      cta: 'Get Started',
      href: '/',
      popular: false
    },
    {
      name: 'Pro',
      description: 'For professionals and growing businesses',
      price: { monthly: 19, yearly: 15 },
      features: [
        'Unlimited pages',
        'All premium templates',
        'All export formats (HTML, React, Next.js)',
        'Remove branding',
        'Custom colors & fonts',
        'Priority support',
        'Early access to new features'
      ],
      cta: 'Start Free Trial',
      href: '/',
      popular: true
    },
    {
      name: 'Business',
      description: 'For teams and agencies at scale',
      price: { monthly: 49, yearly: 39 },
      features: [
        'Everything in Pro',
        'Team collaboration (5 seats)',
        'Custom templates',
        'API access',
        'White-label option',
        'Dedicated support',
        'SLA guarantee'
      ],
      cta: 'Contact Sales',
      href: '/',
      popular: false
    }
  ];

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
          <Link href="/playbook" className="text-sm text-slate-400 hover:text-white transition-colors">
            Playbook
          </Link>
          <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Header */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-12 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Simple, transparent pricing
          </span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Start for free, upgrade when you need more. No hidden fees, cancel anytime.
        </p>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm ${billing === 'monthly' ? 'text-white' : 'text-slate-500'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBilling(billing === 'monthly' ? 'yearly' : 'monthly')}
            className={`relative w-14 h-7 rounded-full transition-colors ${
              billing === 'yearly' ? 'bg-indigo-500' : 'bg-slate-700'
            }`}
          >
            <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
              billing === 'yearly' ? 'translate-x-8' : 'translate-x-1'
            }`}></div>
          </button>
          <span className={`text-sm ${billing === 'yearly' ? 'text-white' : 'text-slate-500'}`}>
            Yearly
            <span className="ml-2 px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs border border-indigo-500/30">
              Save 20%
            </span>
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative p-8 rounded-2xl ${
                plan.popular
                  ? 'bg-gradient-to-b from-indigo-500/20 to-slate-900/50 border-2 border-indigo-500/50 scale-105'
                  : 'bg-slate-900/50 border border-slate-800/50'
              } backdrop-blur-sm`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-indigo-500 text-white text-xs font-semibold">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-slate-400 text-sm mb-6">{plan.description}</p>
              
              <div className="mb-6">
                <span className="text-5xl font-bold">
                  ${billing === 'yearly' ? plan.price.yearly : plan.price.monthly}
                </span>
                {plan.price.monthly > 0 && (
                  <span className="text-slate-500">/mo</span>
                )}
                {billing === 'yearly' && plan.price.monthly > 0 && (
                  <p className="text-xs text-slate-500 mt-1">Billed ${plan.price.yearly * 12}/year</p>
                )}
              </div>

              <Link
                href={plan.href}
                className={`block w-full py-3 rounded-xl text-center font-semibold transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600'
                    : 'bg-slate-800 border border-slate-700 text-white hover:bg-slate-700'
                }`}
              >
                {plan.cta}
              </Link>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm">
                    <svg className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: 'Can I use the generated pages for commercial projects?',
                a: 'Yes! All pages generated with PageForge AI are yours to use commercially. Free tier includes PageForge branding, while Pro and Business plans offer fully unbranded pages.'
              },
              {
                q: 'What export formats are available?',
                a: 'Free tier includes HTML export. Pro and Business tiers include React component and Next.js full project exports, ready to deploy.'
              },
              {
                q: 'How does the AI generation work?',
                a: 'Our AI analyzes your prompt, selects the best template, and personalizes content, colors, and layout based on your description. It\'s like having a designer and developer working together.'
              },
              {
                q: 'Can I customize the generated pages?',
                a: 'Absolutely. After generation, you can edit the code directly in our editor, change colors, text, and layout. Pro users get additional customization options.'
              },
              {
                q: 'Is there a free trial for Pro?',
                a: 'Yes! All new users get a 7-day free trial of Pro features. No credit card required to start.'
              }
            ].map((faq, i) => (
              <div key={i} className="p-6 rounded-xl bg-slate-900/50 border border-slate-800/50">
                <h3 className="text-lg font-semibold mb-2 text-white">{faq.q}</h3>
                <p className="text-slate-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <div className="p-12 rounded-3xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30">
            <h2 className="text-3xl font-bold mb-4">Ready to create something amazing?</h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Join thousands of creators and businesses using PageForge AI to build beautiful landing pages.
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all hover:scale-105"
            >
              Start Generating Free
            </Link>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 border-t border-slate-800/50 pt-8 pb-12">
          <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © 2026 PageForge AI. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-sm text-slate-500 hover:text-white transition-colors">Home</Link>
              <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Terms</a>
              <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Privacy</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
