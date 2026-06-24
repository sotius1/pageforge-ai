const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/google-chrome',
    userDataDir: '/tmp/chrome-yahoo-' + Date.now(),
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
  
  const username = 'user' + Math.random().toString(36).substring(2, 12);
  const password = 'PageForge2025!';
  const firstName = 'Alex';
  const lastName = 'Smith';
  
  try {
    await page.goto('https://login.yahoo.com/account/create?lang=en-GB', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const info = await page.evaluate(() => ({
      url: window.location.href,
      title: document.title,
      inputCount: document.querySelectorAll('input').length,
      buttonCount: document.querySelectorAll('button').length
    }));
    
    console.log('Page info:', info);
    
    const bodyText = await page.evaluate(() => document.body.innerText.substring(0, 500));
    console.log('Body:', bodyText);
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-fresh.png', fullPage: true });
    
    if (info.inputCount > 0) {
      // Fill form
      await page.type('#reg-firstName', firstName);
      await page.type('#reg-lastName', lastName);
      await page.type('#reg-userId', username);
      await page.type('#reg-password', password);
      await page.type('#undefined-mm', '05');
      await page.type('#undefined-dd', '15');
      await page.type('#undefined-yyyy', '1995');
      
      const termsCheckbox = await page.$('#checkTerms');
      if (termsCheckbox) await termsCheckbox.click();
      
      console.log('Form filled');
      
      // Click Next
      const allButtons = await page.$$('button');
      for (const btn of allButtons) {
        const text = await page.evaluate(el => el.textContent.trim(), btn);
        if (text === 'Next') {
          await btn.click();
          console.log('Clicked Next');
          break;
        }
      }
      
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      const afterUrl = await page.evaluate(() => window.location.href);
      console.log('After URL:', afterUrl);
      
      const afterText = await page.evaluate(() => document.body.innerText.substring(0, 500));
      console.log('After text:', afterText);
      
      await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-after-next.png', fullPage: true });
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
