const puppeteer = require('puppeteer');
const axios = require('axios');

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
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-step2.png', fullPage: true });
    
    // Check current URL
    console.log('Current URL:', page.url());
    
    // Check for new form fields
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
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
