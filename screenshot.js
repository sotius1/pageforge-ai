const puppeteer = require('puppeteer');

async function takeScreenshots() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  
  // Screenshot 1: Landing page hero
  await page.goto('https://pageforge-ai-two.vercel.app', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: '/home/zaza/pageforge-ai/public/screenshot-hero.png', fullPage: false });
  
  // Screenshot 2: Features section
  await page.goto('https://pageforge-ai-two.vercel.app/#features', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: '/home/zaza/pageforge-ai/public/screenshot-features.png', fullPage: false });
  
  // Screenshot 3: Generator page
  await page.goto('https://pageforge-ai-two.vercel.app/generate', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: '/home/zaza/pageforge-ai/public/screenshot-generator.png', fullPage: false });
  
  // Screenshot 4: Pricing page
  await page.goto('https://pageforge-ai-two.vercel.app/pricing', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: '/home/zaza/pageforge-ai/public/screenshot-pricing.png', fullPage: false });
  
  await browser.close();
  console.log('Screenshots taken successfully!');
}

takeScreenshots().catch(console.error);
