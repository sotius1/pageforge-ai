const puppeteer = require('puppeteer');
const fs = require('fs');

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
  
  // Use completely random username
  const username = 'user' + Math.random().toString(36).substring(2, 12);
  const password = 'PageForge2025!';
  const firstName = 'Alex';
  const lastName = 'Smith';
  const birthMonth = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const birthDay = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  const birthYear = String(1990 + Math.floor(Math.random() * 15));
  
  const accountInfo = {
    email: `${username}@yahoo.com`,
    password,
    firstName,
    lastName,
    username,
    created: new Date().toISOString()
  };
  
  console.log('Creating Yahoo account with random username:');
  console.log('  Email:', accountInfo.email);
  
  try {
    await page.goto('https://login.yahoo.com/account/create?lang=en-GB&src=ym&done=https%3A%2F%2Fmail.yahoo.com%2Fsignup&specId=yidregsimplified', {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Check if we're on error page
    const currentUrl = page.url();
    console.log('Current URL:', currentUrl);
    
    if (currentUrl.includes('error')) {
      console.log('On error page, trying different approach...');
      await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-error-page.png', fullPage: true });
      
      // Go back to signup
      await page.goto('https://login.yahoo.com/account/create?lang=en-GB&src=ym&done=https%3A%2F%2Fmail.yahoo.com%2Fsignup&specId=yidregsimplified', {
        waitUntil: 'domcontentloaded',
        timeout: 30000
      });
      
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
    
    // Check if form is present
    const hasForm = await page.evaluate(() => !!document.querySelector('#reg-firstName'));
    console.log('Form present:', hasForm);
    
    if (!hasForm) {
      console.log('Form not found, cannot proceed');
      await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-no-form.png', fullPage: true });
      await browser.close();
      return;
    }
    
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
    
    console.log('Form filled');
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-filled.png', fullPage: true });
    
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
    
    const afterUrl = page.url();
    console.log('After submit URL:', afterUrl);
    
    const pageText = await page.evaluate(() => document.body.innerText.substring(0, 1000));
    console.log('Page text:', pageText);
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-after.png', fullPage: true });
    
    // Save account info
    fs.writeFileSync('/home/zaza/pageforge-ai/marketing/yahoo-account.json', JSON.stringify(accountInfo, null, 2));
    
    if (afterUrl.includes('mail.yahoo.com') || afterUrl.includes('login.yahoo.com/mail')) {
      console.log('\n✅ SUCCESS! Yahoo account created!');
      console.log(`   Email: ${accountInfo.email}`);
      console.log(`   Password: ${accountInfo.password}`);
    } else {
      console.log('\n⚠️  Check screenshots for result');
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
