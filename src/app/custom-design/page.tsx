import Link from "next/link";
import { CustomDesignForm } from "@/components/custom-design-form";

export default function CustomDesignPage() {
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
            <Link href="/playbook" className="text-sm text-slate-400 hover:text-white transition-colors">
              Playbook
            </Link>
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
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text-white">Custom Landing Page</span>
              <br />
              <span className="gradient-text">Design Service</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Need something truly unique? Our design team will create a bespoke landing page 
              tailored specifically to your brand and goals.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "100% Custom Design",
                description: "No templates. Every page is designed from scratch to match your brand identity perfectly."
              },
              {
                title: "Conversion Optimized",
                description: "Our designers apply proven CRO principles to maximize your conversion rates."
              },
              {
                title: "Fast Turnaround",
                description: "Most projects delivered within 1-2 weeks. Rush delivery available."
              }
            ].map((benefit, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 text-center">
                <div className="text-3xl mb-4">
                  {i === 0 ? "🎨" : i === 1 ? "📈" : "⚡"}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">{benefit.title}</h3>
                <p className="text-slate-400 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* Process */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-10 text-white">How It Works</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Submit Request", desc: "Fill out the form with your project details" },
                { step: "2", title: "Consultation", desc: "We'll schedule a call to discuss your vision" },
                { step: "3", title: "Design", desc: "Our team creates your custom landing page" },
                { step: "4", title: "Launch", desc: "Review, revise, and go live" }
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="glass-card rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl font-bold text-center mb-8 text-white">Request a Quote</h2>
            <CustomDesignForm />
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-8 text-white">Frequently Asked Questions</h2>
            <div className="space-y-4 max-w-2xl mx-auto">
              {[
                {
                  q: "How much does a custom landing page cost?",
                  a: "Projects typically start at $1,500 and vary based on complexity, features, and timeline. We'll provide a detailed quote after our initial consultation."
                },
                {
                  q: "How long does it take?",
                  a: "Most projects are completed within 1-2 weeks. Rush projects can be delivered in as little as 3-5 business days."
                },
                {
                  q: "Do you provide revisions?",
                  a: "Yes! Each project includes 2 rounds of revisions to ensure you're completely satisfied with the final result."
                },
                {
                  q: "What technologies do you use?",
                  a: "We build with modern web technologies including React, Next.js, Tailwind CSS, and ensure every page is fully responsive and optimized for performance."
                }
              ].map((faq, i) => (
                <div key={i} className="glass rounded-xl p-6">
                  <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-slate-400 text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
