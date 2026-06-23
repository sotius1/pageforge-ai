# PageForge AI

AI-powered landing page generator that transforms your ideas into stunning, production-ready websites in seconds. No coding required.

## Features

- **AI-Powered Generation** - Describe your landing page and watch it come to life
- **6+ Professional Templates** - SaaS, Restaurant, Fitness, Portfolio, E-commerce, and Consultant
- **Live Preview** - See your page in real-time as it's being generated
- **Multiple Export Formats** - Download as HTML, React, or Next.js
- **Smart Customization** - AI automatically adjusts colors, fonts, and content based on your industry
- **Responsive Design** - All generated pages are mobile-responsive out of the box

## Quick Start

```bash
# Clone the repository
git clone https://github.com/sotius1/pageforge-ai.git
cd pageforge-ai

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## How It Works

1. **Describe** your landing page in natural language
2. **Generate** - AI selects the best template and personalizes it
3. **Customize** - Edit the live preview or export the code
4. **Deploy** - Download and deploy anywhere

## Technology Stack

- **Next.js 16** - React framework for production
- **Tailwind CSS v4** - Utility-first CSS framework
- **TypeScript** - Type-safe development
- **Vercel** - Hosting and deployment

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── generate/     # AI generation API
│   ├── editor/[id]/      # Visual editor
│   ├── preview/[id]/     # Page preview
│   ├── pricing/          # Pricing page
│   ├── generate/         # Main generator UI
│   ├── page.tsx          # Landing page
│   └── layout.tsx        # Root layout
├── lib/
│   ├── generator.ts      # Page generation engine
│   └── templates.ts      # Template definitions
└── components/           # Reusable components
```

## Available Templates

| Template | Best For | Sections |
|----------|----------|----------|
| SaaS Startup | Software, apps, platforms | Hero, Features, Stats, Pricing, CTA |
| Restaurant | Food, cafes, dining | Hero, About, Features, Gallery, Contact |
| Fitness Studio | Gyms, health, sports | Hero, Features, Stats, Pricing, CTA |
| Creative Portfolio | Designers, artists, agencies | Hero, About, Gallery, Testimonials, CTA |
| E-Commerce | Shops, stores, retail | Hero, Features, Gallery, Testimonials, CTA |
| Consultant | Business, finance, coaching | Hero, About, Features, Stats, Contact |

## Monetization

### Free Tier
- 3 pages per month
- Basic templates
- HTML export
- PageForge branding

### Pro Tier ($19/month)
- Unlimited pages
- All templates
- All export formats (HTML, React, Next.js)
- Remove branding
- Custom colors & fonts
- Priority support

### Business Tier ($49/month)
- Everything in Pro
- Team collaboration (5 seats)
- Custom templates
- API access
- White-label option
- Dedicated support

## Roadmap

- [ ] Real AI integration (OpenAI/Claude API)
- [ ] Visual drag-and-drop editor
- [ ] Custom component library
- [ ] Team collaboration features
- [ ] White-label solution
- [ ] Mobile app builder
- [ ] WordPress plugin
- [ ] Figma plugin

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning or as a starting point for your own projects.

## Live Demo

Visit [PageForge AI](https://pageforge-ai-two.vercel.app) to try it out!

---

Built with ❤️ using Next.js and Tailwind CSS
