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
    // Try DuckDuckGo
    await page.goto('https://duckduckgo.com/?q=small+business+needs+website&ia=web', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    console.log('Title:', await page.title());
    console.log('URL:', page.url());
    
    // Try to extract results
    const results = await page.evaluate(() => {
      const items = [];
      
      // DuckDuckGo result links
      const links = document.querySelectorAll('.result__a');
      links.forEach(link => {
        items.push({
          title: link.textContent,
          url: link.href
        });
      });
      
      return items;
    });
    
    console.log(`Found ${results.length} results`);
    results.slice(0, 5).forEach(r => console.log(`  - ${r.title}: ${r.url}`));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/ddg-test.png', fullPage: true });
    console.log('Screenshot saved');
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
