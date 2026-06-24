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
  
  const username = 'pageforge' + Math.random().toString(36).substring(2, 8);
  const password = 'PageForge2025!';
  const firstName = 'Alex';
  const lastName = 'Smith';
  
  try {
    await page.goto('https://login.yahoo.com/account/create?lang=en-GB&src=ym&done=https%3A%2F%2Fmail.yahoo.com%2Fsignup&specId=yidregsimplified', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Fill form
    await page.type('input[name="firstName"]', firstName);
    await page.type('input[name="lastName"]', lastName);
    await page.type('input[name="userId"]', username);
    await page.type('input[name="password"]', password);
    await page.type('input[name="mm"]', '05');
    await page.type('input[name="dd"]', '15');
    await page.type('input[name="yyyy"]', '1995');
    
    // Try to find and check terms checkbox
    const checkboxes = await page.$$('input[type="checkbox"]');
    for (const cb of checkboxes) {
      const name = await page.evaluate(el => el.name, cb);
      console.log('Checkbox name:', name);
      await cb.click();
    }
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-checkboxes.png', fullPage: true });
    
    // Find all buttons
    const buttons = await page.$$('button');
    for (const btn of buttons) {
      const text = await page.evaluate(el => el.textContent, btn);
      console.log('Button:', text);
    }
    
    // Try clicking Next button
    const nextBtn = await page.$('button:has-text("Next")');
    // Note: :has-text doesn't work in querySelector, use evaluate
    const allButtons = await page.$$('button');
    for (const btn of allButtons) {
      const text = await page.evaluate(el => el.textContent, btn);
      if (text.includes('Next') || text.includes('Sign up')) {
        await btn.click();
        console.log(`Clicked button: ${text}`);
        break;
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-after-next.png', fullPage: true });
    console.log('Current URL:', page.url());
    
    const pageText = await page.evaluate(() => document.body.innerText.substring(0, 500));
    console.log('Page text:', pageText);
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
