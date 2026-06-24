import Link from "next/link";
import { EmailCapture } from "@/components/email-capture";

export default function Home() {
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
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-white transition-colors">How it works</Link>
            <Link href="/analyze" className="hover:text-white transition-colors">Analyze</Link>
            <Link href="/compare" className="hover:text-white transition-colors">Compare</Link>
            <Link href="/playbook" className="hover:text-white transition-colors">Playbook</Link>
            <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/generate" className="btn-secondary px-4 py-2 rounded-lg text-sm font-medium">
              Sign In
            </Link>
            <Link href="/generate" className="btn-primary px-4 py-2 rounded-lg text-sm font-medium text-white">
              Start Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background effects */}
        <div className="absolute inset-0 grid-bg"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] animate-pulse-glow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-[120px]"></div>

        {/* Floating elements */}
        <div className="absolute top-32 left-20 w-20 h-20 glass rounded-2xl rotate-12 animate-float opacity-60"></div>
        <div className="absolute bottom-32 right-20 w-32 h-32 glass rounded-full animate-float-delayed opacity-40"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 glass rounded-xl -rotate-12 animate-float opacity-50" style={{ animationDelay: '1s' }}></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-slide-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm text-slate-300">Now with GPT-4o & Claude 3.5 Sonnet</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <span className="gradient-text-white">Turn Ideas Into</span>
            <br />
            <span className="gradient-text animate-gradient">Stunning Pages</span>
          </h1>

          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Generate production-ready landing pages in seconds with AI. 
            No design skills. No coding. Just describe your vision and watch it come to life.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Link 
              href="/generate" 
              className="btn-primary px-8 py-4 rounded-xl text-lg font-semibold text-white flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Generate Your Page - Free
            </Link>
            <Link 
              href="/pricing"
              className="btn-secondary px-8 py-4 rounded-xl text-lg font-medium flex items-center gap-2"
            >
              View Pricing
            </Link>
          </div>

          {/* Email Capture */}
          <div className="animate-slide-up" style={{ animationDelay: '0.35s' }}>
            <p className="text-sm text-slate-500 mb-4">Get notified when we launch new features</p>
            <EmailCapture />
          </div>

          {/* Preview card */}
          <div className="relative max-w-4xl mx-auto mt-20 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="glass-card rounded-2xl p-2 shadow-2xl">
              <div className="bg-slate-900 rounded-xl overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <div className="flex-1 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-xs text-slate-400">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      your-business.pageforge.ai
                    </div>
                  </div>
                </div>
                <div className="p-8 space-y-6">
                  {/* Hero section mockup */}
                  <div className="text-center space-y-4">
                    <div className="h-8 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg w-3/4 mx-auto animate-pulse"></div>
                    <div className="h-4 bg-slate-800 rounded w-1/2 mx-auto"></div>
                    <div className="h-10 bg-indigo-500/30 rounded-lg w-32 mx-auto mt-4"></div>
                  </div>
                  {/* Features mockup */}
                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="glass rounded-xl p-4 space-y-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/20"></div>
                        <div className="h-3 bg-slate-800 rounded w-3/4"></div>
                        <div className="h-2 bg-slate-800/50 rounded w-full"></div>
                      </div>
                    ))}
                  </div>
                  {/* CTA mockup */}
                  <div className="glass rounded-xl p-6 text-center">
                    <div className="h-5 bg-slate-800 rounded w-1/3 mx-auto mb-3"></div>
                    <div className="h-3 bg-slate-800/50 rounded w-1/2 mx-auto mb-4"></div>
                    <div className="h-10 bg-indigo-500/40 rounded-lg w-40 mx-auto"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-12 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-slate-500 mb-8 uppercase tracking-wider">Trusted by innovative teams worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40">
            {['TechCrunch', 'Product Hunt', 'Hacker News', 'Indie Hackers', 'BetaList'].map((name) => (
              <div key={name} className="text-xl font-bold text-slate-400">{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Everything you need to</span>
              <br />
              <span className="text-white">launch in minutes</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Stop struggling with design tools. PageForge AI handles the heavy lifting so you can focus on your business.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Lightning Fast Generation",
                description: "Create complete landing pages in under 30 seconds. Our AI understands your business and generates optimized content instantly."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                ),
                title: "Production-Ready Code",
                description: "Export clean, semantic HTML/CSS that you can deploy anywhere. No vendor lock-in, full ownership of your code."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                ),
                title: "Beautiful by Default",
                description: "Every page follows modern design principles. Stunning gradients, perfect spacing, and responsive layouts out of the box."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "SEO Optimized",
                description: "Generated pages include proper meta tags, structured data, and semantic HTML to help you rank higher in search results."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                ),
                title: "Fully Responsive",
                description: "Every generated page looks perfect on desktop, tablet, and mobile. Your audience gets the best experience everywhere."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                ),
                title: "Easy Customization",
                description: "Not satisfied? Tweak colors, copy, and layout with our intuitive editor. Make it truly yours in minutes."
              }
            ].map((feature, index) => (
              <div key={index} className="glass-card rounded-2xl p-8 hover:border-indigo-500/30 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-32 relative bg-slate-900/30">
        <div className="absolute inset-0 grid-bg opacity-50"></div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">From idea to launch in</span>
              <br />
              <span className="gradient-text">3 simple steps</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Describe Your Business",
                description: "Tell us about your product, target audience, and goals. Our AI analyzes your input to create the perfect page structure.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                )
              },
              {
                step: "02",
                title: "AI Generates Your Page",
                description: "Watch as our AI crafts a complete landing page with compelling copy, beautiful design, and optimized conversions.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )
              },
              {
                step: "03",
                title: "Launch & Grow",
                description: "Preview, customize if needed, and export clean code. Deploy anywhere or use our one-click hosting integration.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                )
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="glass-card rounded-2xl p-8 h-full">
                  <div className="text-6xl font-bold text-indigo-500/10 mb-4">{item.step}</div>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-indigo-500/30">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2">
                    <svg className="w-8 h-8 text-indigo-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">Simple, transparent</span>
              <br />
              <span className="gradient-text">pricing</span>
            </h2>
            <p className="text-xl text-slate-400">Start free, upgrade when you need more power.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                price: "$0",
                period: "forever",
                description: "Perfect for trying out PageForge AI",
                features: ["3 landing pages", "Basic templates", "HTML export", "Community support"],
                cta: "Start Free",
                popular: false
              },
              {
                name: "Pro",
                price: "$29",
                period: "/month",
                description: "For professionals and growing businesses",
                features: ["Unlimited pages", "Premium templates", "Custom domains", "Priority support", "Team collaboration", "Analytics dashboard"],
                cta: "Start Pro Trial",
                popular: true
              },
              {
                name: "Enterprise",
                price: "$99",
                period: "/month",
                description: "For teams that need it all",
                features: ["Everything in Pro", "Custom AI training", "SSO & advanced security", "Dedicated account manager", "SLA guarantee", "Custom integrations"],
                cta: "Contact Sales",
                popular: false
              }
            ].map((plan, index) => (
              <div key={index} className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                <div className={`glass-card rounded-2xl p-8 h-full flex flex-col ${plan.popular ? 'border-indigo-500/50 shadow-2xl shadow-indigo-500/10' : ''}`}>
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-white">{plan.price}</span>
                      <span className="text-slate-400">{plan.period}</span>
                    </div>
                    <p className="text-slate-400 mt-2 text-sm">{plan.description}</p>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                        <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link 
                    href="/generate" 
                    className={`w-full py-3 rounded-xl font-semibold text-center block transition-all ${
                      plan.popular 
                        ? 'btn-primary text-white' 
                        : 'btn-secondary text-white hover:bg-white/10'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px]"></div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text-white">Ready to build something</span>
            <br />
            <span className="gradient-text">amazing?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Join thousands of founders, marketers, and creators who are launching faster with PageForge AI.
          </p>
          <Link 
            href="/generate" 
            className="btn-primary px-10 py-4 rounded-xl text-lg font-semibold text-white inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Start Generating for Free
          </Link>
          <p className="text-sm text-slate-500 mt-4">No credit card required • 3 free pages • Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-bold gradient-text">PageForge AI</span>
            </div>
            <div className="flex items-center gap-8 text-sm text-slate-400">
              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
              <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
            <p className="text-sm text-slate-500">© 2025 PageForge AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
