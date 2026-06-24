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
  
  const username = 'user' + Math.random().toString(36).substring(2, 12);
  const password = 'PageForge2025!';
  
  try {
    await page.goto('https://login.yahoo.com/account/create?lang=en-GB&src=ym&done=https%3A%2F%2Fmail.yahoo.com%2Fsignup&specId=yidregsimplified', {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Fill form quickly
    await page.type('#reg-firstName', 'Alex');
    await page.type('#reg-lastName', 'Smith');
    await page.type('#reg-userId', username);
    await page.type('#reg-password', password);
    await page.type('#undefined-mm', '05');
    await page.type('#undefined-dd', '15');
    await page.type('#undefined-yyyy', '1995');
    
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
    
    // Check ALL buttons and links on phone page
    const allElements = await page.evaluate(() => {
      const result = [];
      document.querySelectorAll('button, a, input[type="submit"]').forEach(el => {
        result.push({
          tag: el.tagName,
          type: el.type || '',
          text: el.textContent?.trim() || '',
          href: el.href || '',
          id: el.id || '',
          className: el.className || ''
        });
      });
      return result;
    });
    
    console.log('All clickable elements:');
    allElements.forEach(el => console.log(`  - ${el.tag}.${el.type}: "${el.text}" id=${el.id} href=${el.href}`));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-phone-buttons.png', fullPage: true });
    
    // Try to find skip button
    const skipBtn = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button, a'));
      return buttons
        .filter(btn => {
          const text = (btn.textContent || '').toLowerCase();
          const id = (btn.id || '').toLowerCase();
          return text.includes('skip') || text.includes('later') || text.includes('not now') || 
                 id.includes('skip') || id.includes('later');
        })
        .map(btn => btn.textContent?.trim());
    });
    
    console.log('Skip buttons:', skipBtn);
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
