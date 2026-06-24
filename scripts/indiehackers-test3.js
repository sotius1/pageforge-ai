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
    
    // Try to accept cookies using XPath or text content
    const buttons = await page.$$('button');
    for (const btn of buttons) {
      const text = await page.evaluate(el => el.textContent, btn);
      if (text.includes('Accept') || text.includes('Agree') || text.includes('OK')) {
        await btn.click();
        await new Promise(resolve => setTimeout(resolve, 2000));
        break;
      }
    }
    
    // Take screenshot after accepting cookies
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/indiehackers-after-cookies.png', fullPage: true });
    
    // Check for form fields
    const formFields = await page.evaluate(() => {
      const fields = [];
      document.querySelectorAll('input, button').forEach(el => {
        fields.push({
          tag: el.tagName,
          type: el.type || '',
          name: el.name || '',
          id: el.id || '',
          text: el.textContent?.substring(0, 50) || ''
        });
      });
      return fields;
    });
    
    console.log('Form fields after cookies:', formFields.length);
    formFields.slice(0, 20).forEach(f => console.log(`  - ${f.tag}.${f.type}: ${f.name || f.id || f.text}`));
    
    // Check for CAPTCHA
    const hasCaptcha = await page.evaluate(() => {
      return !!document.querySelector('[src*="captcha"], [src*="recaptcha"], .captcha, #captcha, iframe[src*="recaptcha"]');
    });
    console.log('Has CAPTCHA:', hasCaptcha);
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
