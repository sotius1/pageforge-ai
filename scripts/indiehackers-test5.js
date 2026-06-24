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
    await page.goto('https://www.indiehackers.com/sign_up', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Click accept button
    await page.evaluate(() => {
      const btn = document.querySelector('#onetrust-accept-btn-handler');
      if (btn) btn.click();
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Take screenshot
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/indiehackers-full.png', fullPage: true });
    
    // Get ALL text on page
    const pageText = await page.evaluate(() => {
      return document.body.innerText.substring(0, 2000);
    });
    
    console.log('Page text:', pageText);
    
    // Check for password field
    const hasPassword = await page.evaluate(() => {
      return !!document.querySelector('input[type="password"]');
    });
    console.log('Has password field:', hasPassword);
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
