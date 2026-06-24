# PageForge AI 🚀

**AI-powered landing page generator** that transforms your ideas into stunning, production-ready websites in seconds. No coding required.

[![Live Demo](https://img.shields.io/badge/demo-pageforge--ai--two.vercel.app-blue)](https://pageforge-ai-two.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.2.9-black)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-blue)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)

## ✨ Features

- **Real AI Generation** - Powered by OpenAI GPT-4o-mini for intelligent content creation
- **10 Professional Templates** - SaaS, Restaurant, Fitness, Portfolio, E-commerce, Consultant, Nonprofit, Event, Real Estate, Education, Medical
- **Live Preview & Editor** - See your page in real-time and customize every detail
- **Multiple Export Formats** - Download as HTML, React, or Next.js
- **Smart Personalization** - AI automatically adjusts content, colors, and layout based on your industry
- **Responsive Design** - All generated pages are mobile-responsive out of the box
- **Blog & SEO** - Built-in blog system with SEO-optimized pages

## 🎯 How It Works

1. **Describe** your landing page in natural language (e.g., "AI-powered SaaS for project management")
2. **Generate** - AI selects the best template and creates personalized content
3. **Customize** - Edit the live preview or download the source code
4. **Deploy** - Export and deploy anywhere

## 🛠 Technology Stack

| Technology | Purpose |
|------------|---------|
| Next.js 16.2.9 | React framework with App Router |
| React 19.2.4 | UI library |
| Tailwind CSS v4 | Utility-first styling |
| TypeScript 5 | Type safety |
| OpenAI API | AI content generation |
| Stripe | Payment processing (scaffolded) |
| Vercel | Hosting & deployment |

## 📁 Project Structure

```
pageforge-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generate/        # AI page generation endpoint
│   │   │   ├── email/           # Email capture & templates
│   │   │   └── checkout/        # Stripe checkout
│   │   ├── editor/[id]/         # Visual editor
│   │   ├── preview/[id]/        # Live preview
│   │   ├── pricing/             # Pricing page
│   │   ├── blog/                # Blog system
│   │   └── page.tsx             # Landing page
│   ├── lib/
│   │   ├── ai.ts                # OpenAI integration
│   │   ├── generator.ts         # Page generation engine
│   │   └── templates.ts         # 10 template definitions
│   └── components/              # Reusable UI components
├── public/                      # Static assets
└── package.json
```

## 📊 Available Templates

| Template | Best For | Key Sections |
|----------|----------|--------------|
| SaaS Startup | Software, apps, platforms | Hero, Features, Stats, Pricing, CTA |
| Restaurant | Food, cafes, dining | Hero, About, Features, Gallery, Contact |
| Fitness Studio | Gyms, health, sports | Hero, Features, Stats, Pricing, CTA |
| Portfolio | Designers, artists, agencies | Hero, About, Gallery, Testimonials, CTA |
| E-Commerce | Shops, stores, retail | Hero, Features, Gallery, Testimonials, CTA |
| Consultant | Business, finance, coaching | Hero, About, Features, Stats, Contact |
| Nonprofit | Charities, NGOs, causes | Hero, About, Features, Donation, CTA |
| Event | Conferences, meetups, festivals | Hero, Schedule, Speakers, Tickets, CTA |
| Real Estate | Properties, housing, rentals | Hero, Properties, About, Contact |
| Education | Schools, courses, academies | Hero, Courses, About, Testimonials, CTA |
| Medical | Clinics, hospitals, wellness | Hero, Services, About, Contact |

## 💰 Monetization Plans

### Free Tier
- 3 pages per month
- 5 basic templates
- HTML export
- PageForge branding

### Pro Tier ($19/month)
- Unlimited pages
- All 10+ templates
- All export formats (HTML, React, Next.js)
- Remove branding
- Custom colors & fonts
- Priority support

### Business Tier ($49/month)
- Everything in Pro
- Team collaboration (5 seats)
- Custom template creation
- API access
- White-label option
- Dedicated support

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/sotius1/pageforge-ai.git
cd pageforge-ai

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your OPENAI_API_KEY and STRIPE keys

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## 🎨 Screenshots

| Hero Section | Editor | Pricing |
|-------------|--------|---------|
| ![Hero](https://pageforge-ai-two.vercel.app) | ![Editor](https://pageforge-ai-two.vercel.app/editor/demo) | ![Pricing](https://pageforge-ai-two.vercel.app/pricing) |

## 🗺️ Roadmap

- [x] AI-powered content generation with OpenAI
- [x] 10 professional templates
- [x] Live preview and editor
- [x] Multiple export formats
- [ ] Visual drag-and-drop editor
- [ ] Custom component library
- [ ] Team collaboration features
- [ ] White-label solution
- [ ] Mobile app builder
- [ ] WordPress plugin
- [ ] Figma plugin

## 💰 Support This Project

If you find PageForge AI useful, consider supporting its development:

- **Bitcoin**: `1EeHTa5aDsY5HrGHV6BwzavVUaWUwbNUjA`
- **GitHub Sponsors**: Coming soon
- **Stripe**: Available on the pricing page

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning or as a starting point for your own projects.

## 🌐 Live Demo

Visit **[PageForge AI](https://pageforge-ai-two.vercel.app)** to try it out!

---

Built with ❤️ using Next.js, Tailwind CSS, and OpenAI
