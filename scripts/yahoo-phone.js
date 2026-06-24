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
  const birthMonth = '05';
  const birthDay = '15';
  const birthYear = '1995';
  
  try {
    await page.goto('https://login.yahoo.com/account/create?lang=en-GB&src=ym&done=https%3A%2F%2Fmail.yahoo.com%2Fsignup&specId=yidregsimplified', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Fill form
    await page.type('#reg-firstName', firstName);
    await page.type('#reg-lastName', lastName);
    await page.type('#reg-userId', username);
    await page.type('#reg-password', password);
    await page.type('#undefined-mm', birthMonth);
    await page.type('#undefined-dd', birthDay);
    await page.type('#undefined-yyyy', birthYear);
    
    // Check terms
    const termsCheckbox = await page.$('#checkTerms');
    if (termsCheckbox) await termsCheckbox.click();
    
    // Click Next
    const allButtons = await page.$$('button');
    for (const btn of allButtons) {
      const text = await page.evaluate(el => el.textContent.trim(), btn);
      if (text === 'Next') {
        await btn.click();
        break;
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Check for skip button
    const pageText = await page.evaluate(() => document.body.innerText);
    console.log('Page text:', pageText.substring(0, 1500));
    
    // Look for skip/not now buttons
    const skipBtn = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button, a'));
      return buttons
        .filter(btn => {
          const text = btn.textContent?.toLowerCase() || '';
          return text.includes('skip') || text.includes('not now') || text.includes('later') || text.includes('no thanks');
        })
        .map(btn => btn.textContent);
    });
    
    console.log('Skip buttons found:', skipBtn);
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-phone-screen.png', fullPage: true });
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
