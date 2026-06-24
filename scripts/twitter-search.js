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
    // Search Twitter for people needing landing pages
    await page.goto('https://twitter.com/search?q=need%20landing%20page&src=typed_query&f=live', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    console.log('Title:', await page.title());
    console.log('URL:', page.url());
    
    // Check if we're on login page
    if (page.url().includes('login')) {
      console.log('Twitter requires login for search');
      await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/twitter-login.png', fullPage: true });
    } else {
      // Try to extract tweets
      const tweets = await page.evaluate(() => {
        const items = [];
        document.querySelectorAll('[data-testid="tweet"]').forEach(tweet => {
          const text = tweet.textContent?.substring(0, 200) || '';
          const author = tweet.querySelector('[data-testid="User-Name"]')?.textContent || '';
          if (text) items.push({ author, text });
        });
        return items;
      });
      
      console.log(`Found ${tweets.length} tweets`);
      tweets.slice(0, 5).forEach(t => console.log(`  - ${t.author}: ${t.text}`));
    }
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/twitter-search.png', fullPage: true });
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
