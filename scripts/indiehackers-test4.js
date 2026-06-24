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
    
    // Click accept button using evaluate
    await page.evaluate(() => {
      const btn = document.querySelector('#onetrust-accept-btn-handler');
      if (btn) btn.click();
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/indiehackers-form.png', fullPage: true });
    
    // Check for form fields
    const formFields = await page.evaluate(() => {
      const fields = [];
      document.querySelectorAll('input').forEach(el => {
        fields.push({
          type: el.type || '',
          name: el.name || '',
          id: el.id || '',
          placeholder: el.placeholder || ''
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
