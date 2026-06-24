const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: '/usr/bin/google-chrome',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-web-security',
      '--allow-running-insecure-content',
      '--disable-features=IsolateOrigins,site-per-process',
      '--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    ]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  
  try {
    await page.goto('https://duckduckgo.com/?q=small+business+needs+website+contact&ia=web', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Extract ALL links
    const allLinks = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a'));
      return links
        .filter(a => a.href && a.href.startsWith('http') && !a.href.includes('duckduckgo.com'))
        .map(a => ({
          title: a.textContent.trim().substring(0, 100),
          url: a.href
        }));
    });
    
    console.log(`Found ${allLinks.length} external links`);
    allLinks.slice(0, 10).forEach(l => console.log(`  - ${l.title}: ${l.url}`));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/ddg-test2.png', fullPage: true });
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
