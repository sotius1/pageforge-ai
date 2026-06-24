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
  
  const username = 'pageforge' + Math.random().toString(36).substring(2, 10);
  
  try {
    await page.goto('https://login.yahoo.com/?.src=ym&lang=en-GB&done=https%3A%2F%2Fmail.yahoo.com%2Fsignup', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Type username
    await page.type('input[name="username"]', username);
    console.log(`Typed username: ${username}`);
    
    // Click next button
    const nextBtn = await page.$('button[type="submit"]');
    if (nextBtn) {
      await nextBtn.click();
      console.log('Clicked next');
    }
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-error.png', fullPage: true });
    
    // Get page text
    const pageText = await page.evaluate(() => document.body.innerText);
    console.log('Page text:', pageText.substring(0, 1000));
    
    // Check for error messages
    const errors = await page.evaluate(() => {
      const errorEls = document.querySelectorAll('[role="alert"], .error, .error-text, .error-message');
      return Array.from(errorEls).map(el => el.textContent);
    });
    console.log('Errors:', errors);
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
