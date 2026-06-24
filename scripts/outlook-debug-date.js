const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/google-chrome',
    userDataDir: '/tmp/chrome-outlook-debug-' + Date.now(),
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
    await page.type('input[type="email"]', 'pageforgetest123@outlook.com');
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
    
    // Debug date fields
    console.log('=== DATE FIELDS DEBUG ===');
    const allInputs = await page.$$('input');
    console.log('Total inputs found:', allInputs.length);
    
    for (const input of allInputs) {
      const info = await page.evaluate(el => ({
        type: el.type,
        id: el.id,
        name: el.name,
        placeholder: el.placeholder || '',
        className: el.className || '',
        ariaLabel: el.getAttribute('aria-label') || '',
        value: el.value || ''
      }), input);
      
      console.log('Input:', JSON.stringify(info));
    }
    
    // Try to find and fill date fields
    console.log('\n=== TRYING TO FILL DATE ===');
    
    // Try by placeholder text (Polish)
    for (const input of allInputs) {
      const placeholder = await page.evaluate(el => el.placeholder || '', input);
      const text = placeholder.toLowerCase();
      
      if (text.includes('dzień') || text.includes('day')) {
        await input.type('15');
        console.log('Filled day field');
      } else if (text.includes('miesiąc') || text.includes('month')) {
        await input.type('05');
        console.log('Filled month field');
      } else if (text.includes('rok') || text.includes('year')) {
        await input.type('1995');
        console.log('Filled year field');
      }
    }
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/outlook-date-filled.png', fullPage: true });
    
    // Click Next
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent?.includes('Next') || b.textContent?.includes('Dalej')
      );
      if (btn) btn.click();
    });
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    const finalUrl = await page.evaluate(() => window.location.href);
    console.log('\nFinal URL:', finalUrl);
    
    const finalText = await page.evaluate(() => document.body.innerText.substring(0, 500));
    console.log('Final text:', finalText);
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/outlook-final-result.png', fullPage: true });
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
