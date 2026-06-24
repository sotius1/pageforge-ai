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
    await page.goto('https://www.google.com/search?q=small+business+web+design', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Try multiple selectors
    const selectors = ['#search', '#rso', '.g', '[data-header-feature]'];
    for (const selector of selectors) {
      const count = await page.$$(selector).then(el => el.length).catch(() => 0);
      console.log(`Selector "${selector}": ${count} elements`);
    }
    
    // Get page title and URL
    console.log('Title:', await page.title());
    console.log('URL:', page.url());
    
    // Try to extract results with different approach
    const results = await page.evaluate(() => {
      const items = [];
      
      // Try Google's result containers
      const containers = document.querySelectorAll('[data-sokoban-container]');
      console.log('sokoban containers:', containers.length);
      
      // Try common result patterns
      const allLinks = Array.from(document.querySelectorAll('a'));
      const resultLinks = allLinks.filter(a => {
        const href = a.href;
        return href && 
               href.startsWith('http') && 
               !href.includes('google.com') &&
               !href.includes('youtube.com') &&
               a.querySelector('h3');
      }).slice(0, 10);
      
      resultLinks.forEach(a => {
        items.push({
          title: a.querySelector('h3')?.textContent || '',
          url: a.href
        });
      });
      
      return items;
    });
    
    console.log('\nResults:', results.length);
    results.slice(0, 3).forEach(r => console.log(`  - ${r.title}: ${r.url}`));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/google-test.png', fullPage: true });
    console.log('\nScreenshot saved');
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
