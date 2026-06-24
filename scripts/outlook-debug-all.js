const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/google-chrome',
    userDataDir: '/tmp/chrome-outlook-select-' + Date.now(),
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
  
  try {
    await page.goto('https://signup.live.com/signup?lic=1', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Email
    await page.type('input[type="email"]', 'pageforgetest456@outlook.com');
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent?.includes('Next') || b.textContent?.includes('Dalej')
      );
      if (btn) btn.click();
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Password
    const passwordInput = await page.$('input[type="password"]');
    if (passwordInput) await passwordInput.type('PageForge2025!Secure');
    
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent?.includes('Next') || b.textContent?.includes('Dalej')
      );
      if (btn) btn.click();
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Name
    const nameInputs = await page.$$('input[type="text"]');
    if (nameInputs.length >= 2) {
      await nameInputs[0].type('Alex');
      await nameInputs[1].type('Morgan');
    }
    
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent?.includes('Next') || b.textContent?.includes('Dalej')
      );
      if (btn) btn.click();
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Debug ALL form elements
    console.log('=== ALL FORM ELEMENTS ===');
    const allElements = await page.evaluate(() => {
      const result = [];
      
      // Inputs
      document.querySelectorAll('input').forEach(el => {
        result.push({
          tag: 'input',
          type: el.type,
          id: el.id,
          name: el.name,
          placeholder: el.placeholder || '',
          className: el.className || ''
        });
      });
      
      // Selects
      document.querySelectorAll('select').forEach(el => {
        result.push({
          tag: 'select',
          id: el.id,
          name: el.name,
          className: el.className || '',
          options: Array.from(el.options).map(o => o.textContent)
        });
      });
      
      // Buttons
      document.querySelectorAll('button').forEach(el => {
        result.push({
          tag: 'button',
          text: el.textContent?.trim() || '',
          id: el.id || '',
          className: el.className || ''
        });
      });
      
      return result;
    });
    
    allElements.forEach(el => console.log(JSON.stringify(el)));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/outlook-all-elements.png', fullPage: true });
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
