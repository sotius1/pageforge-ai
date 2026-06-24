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
    await page.goto('https://login.yahoo.com/?.src=ym&lang=en-GB&done=https%3A%2F%2Fmail.yahoo.com%2Fsignup', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Click "Create account" using XPath or text content
    const links = await page.$$('a');
    for (const link of links) {
      const text = await page.evaluate(el => el.textContent, link);
      if (text.includes('Create account')) {
        await link.click();
        console.log('Clicked Create account');
        break;
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-create-account.png', fullPage: true });
    
    console.log('Current URL:', page.url());
    
    // Check for form fields
    const formFields = await page.evaluate(() => {
      const fields = [];
      document.querySelectorAll('input').forEach(input => {
        fields.push({
          type: input.type,
          name: input.name,
          id: input.id,
          placeholder: input.placeholder
        });
      });
      return fields;
    });
    
    console.log('Form fields:', formFields.length);
    formFields.forEach(f => console.log(`  - ${f.type}: ${f.name || f.id || f.placeholder}`));
    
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
