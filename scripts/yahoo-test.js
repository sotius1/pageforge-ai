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
    await page.goto('https://mail.yahoo.com/signup', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    console.log('Title:', await page.title());
    console.log('URL:', page.url());
    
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
    formFields.slice(0, 15).forEach(f => console.log(`  - ${f.type}: ${f.name || f.id || f.placeholder}`));
    
    // Check for CAPTCHA
    const hasCaptcha = await page.evaluate(() => {
      return !!document.querySelector('[src*="captcha"], [src*="recaptcha"], .captcha, #captcha, iframe[src*="recaptcha"]');
    });
    console.log('Has CAPTCHA:', hasCaptcha);
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-signup.png', fullPage: true });
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
