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
    username,
    created: new Date().toISOString()
  };
  
  console.log('Creating Yahoo account:');
  console.log('  Name:', firstName, lastName);
  console.log('  Email:', accountInfo.email);
  
  try {
    await page.goto('https://login.yahoo.com/account/create?lang=en-GB&src=ym&done=https%3A%2F%2Fmail.yahoo.com%2Fsignup&specId=yidregsimplified', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Wait for form to fully load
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
    if (termsCheckbox) {
      await termsCheckbox.click();
      console.log('Accepted terms');
    }
    
    console.log('Form filled');
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-form-ready.png', fullPage: true });
    
    // Click Next button
    const allButtons = await page.$$('button');
    let clicked = false;
    for (const btn of allButtons) {
      const text = await page.evaluate(el => el.textContent.trim(), btn);
      if (text === 'Next' || text === 'Sign up') {
        await btn.click();
        console.log(`Clicked: ${text}`);
        clicked = true;
        break;
      }
    }
    
    if (!clicked) {
      console.log('No Next button found');
    }
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-result.png', fullPage: true });
    
    const currentUrl = page.url();
    console.log('Current URL:', currentUrl);
    
    // Check page content
    const pageText = await page.evaluate(() => document.body.innerText.substring(0, 1000));
    console.log('Page text:', pageText);
    
    // Save account info
    fs.writeFileSync('/home/zaza/pageforge-ai/marketing/yahoo-account.json', JSON.stringify(accountInfo, null, 2));
    console.log('\nAccount info saved');
    
    if (currentUrl.includes('mail.yahoo.com') || currentUrl.includes('login.yahoo.com/mail')) {
      console.log('\n✅ SUCCESS! Yahoo account created!');
      console.log(`   Email: ${accountInfo.email}`);
      console.log(`   Password: ${accountInfo.password}`);
    } else {
      console.log('\n⚠️  Need to check result manually');
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
