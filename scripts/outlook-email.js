const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/google-chrome',
    userDataDir: '/tmp/chrome-outlook3-' + Date.now(),
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-web-security',
      '--allow-running-insecure-content',
      '--disable-features=IsolateOrigins,site-per-process',
      '--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      '--disable-blink-features=AutomationControlled'
    ]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  
  const username = 'pageforge' + Math.random().toString(36).substring(2, 10);
  
  try {
    await page.goto('https://signup.live.com/signup?lic=1', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Type email
    await page.type('input[type="email"]', username + '@outlook.com');
    console.log(`Typed: ${username}@outlook.com`);
    
    // Click Next/Dalej
    const buttons = await page.$$('button');
    for (const btn of buttons) {
      const text = await page.evaluate(el => el.textContent.trim(), btn);
      if (text.includes('Next') || text.includes('Dalej')) {
        await btn.click();
        console.log(`Clicked: ${text}`);
        break;
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const afterUrl = await page.evaluate(() => window.location.href);
    console.log('After URL:', afterUrl);
    
    const bodyText = await page.evaluate(() => document.body.innerText.substring(0, 500));
    console.log('Body:', bodyText);
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/outlook-after-email.png', fullPage: true });
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
