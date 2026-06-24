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
  
  // Generate random account details
  const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Quinn', 'Avery'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'];
  const username = 'pageforge' + Math.random().toString(36).substring(2, 8);
  const password = 'PageForge2025!';
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const birthMonth = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const birthDay = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  const birthYear = String(1990 + Math.floor(Math.random() * 15));
  
  const accountInfo = {
    email: `${username}@yahoo.com`,
    password,
    firstName,
    lastName,
    username
  };
  
  console.log('Creating Yahoo account:');
  console.log('  Name:', firstName, lastName);
  console.log('  Email:', accountInfo.email);
  console.log('  Username:', username);
  
  try {
    await page.goto('https://login.yahoo.com/account/create?lang=en-GB&src=ym&done=https%3A%2F%2Fmail.yahoo.com%2Fsignup&specId=yidregsimplified', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Fill form
    await page.type('input[name="firstName"]', firstName);
    await page.type('input[name="lastName"]', lastName);
    await page.type('input[name="userId"]', username);
    await page.type('input[name="password"]', password);
    await page.type('input[name="mm"]', birthMonth);
    await page.type('input[name="dd"]', birthDay);
    await page.type('input[name="yyyy"]', birthYear);
    
    // Check terms
    const termsCheckbox = await page.$('input[name="checkTerms"]');
    if (termsCheckbox) {
      await termsCheckbox.click();
    }
    
    console.log('Form filled');
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-form-filled.png', fullPage: true });
    
    // Submit
    const submitBtn = await page.$('button[type="submit"]');
    if (submitBtn) {
      await submitBtn.click();
      console.log('Submitted form');
    }
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-after-submit.png', fullPage: true });
    
    const currentUrl = page.url();
    console.log('Current URL:', currentUrl);
    
    // Check for success or error
    const pageText = await page.evaluate(() => document.body.innerText.substring(0, 1000));
    console.log('Page text:', pageText);
    
    // Save account info
    const fs = require('fs');
    fs.writeFileSync('/home/zaza/pageforge-ai/marketing/yahoo-account.json', JSON.stringify(accountInfo, null, 2));
    console.log('\nAccount info saved to yahoo-account.json');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
