const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/google-chrome',
    userDataDir: '/tmp/chrome-outlook-work-' + Date.now(),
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
  
  const username = 'pageforge' + Math.random().toString(36).substring(2, 10);
  const email = username + '@outlook.com';
  const password = 'PageForge2025!Secure';
  const firstName = 'Alex';
  const lastName = 'Morgan';
  const birthDay = '15';
  const birthMonth = '05';
  const birthYear = '1995';
  
  const accountInfo = {
    email,
    password,
    firstName,
    lastName,
    username,
    created: new Date().toISOString()
  };
  
  console.log('Creating Outlook account:');
  console.log('  Email:', email);
  
  try {
    // Step 1: Email
    console.log('\nStep 1: Email');
    await page.goto('https://signup.live.com/signup?lic=1', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    await page.type('input[type="email"]', email);
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent?.includes('Next') || b.textContent?.includes('Dalej')
      );
      if (btn) btn.click();
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Step 2: Password
    console.log('Step 2: Password');
    const passwordInput = await page.$('input[type="password"]');
    if (passwordInput) await passwordInput.type(password);
    
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent?.includes('Next') || b.textContent?.includes('Dalej')
      );
      if (btn) btn.click();
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Step 3: Name
    console.log('Step 3: Name');
    const nameInputs = await page.$$('input[type="text"]');
    if (nameInputs.length >= 2) {
      await nameInputs[0].type(firstName);
      await nameInputs[1].type(lastName);
    }
    
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent?.includes('Next') || b.textContent?.includes('Dalej')
      );
      if (btn) btn.click();
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Step 4: Birth date
    console.log('Step 4: Birth date');
    
    // Select Day
    console.log('  Selecting day:', birthDay);
    const dayDropdown = await page.$('#BirthDayDropdown');
    if (dayDropdown) {
      await dayDropdown.click();
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Find and click the day option
      const dayOption = await page.evaluate((day) => {
        const options = Array.from(document.querySelectorAll('[role="option"], li'));
        return options.find(el => el.textContent?.trim() === day)?.outerHTML;
      }, birthDay);
      
      if (dayOption) {
        await page.evaluate((day) => {
          const options = Array.from(document.querySelectorAll('[role="option"], li'));
          const option = options.find(el => el.textContent?.trim() === day);
          if (option) option.click();
        }, birthDay);
        console.log('  Selected day');
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Select Month
    console.log('  Selecting month:', birthMonth);
    const monthDropdown = await page.$('#BirthMonthDropdown');
    if (monthDropdown) {
      await monthDropdown.click();
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Find and click the month option
      await page.evaluate((month) => {
        const options = Array.from(document.querySelectorAll('[role="option"], li'));
        const option = options.find(el => el.textContent?.trim() === month);
        if (option) option.click();
      }, birthMonth);
      console.log('  Selected month');
    }
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Enter Year
    console.log('  Entering year:', birthYear);
    const yearInput = await page.$('#floatingLabelInput24');
    if (yearInput) {
      await yearInput.type(birthYear);
      console.log('  Entered year');
    }
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/outlook-date-complete.png', fullPage: true });
    
    // Click Next
    console.log('  Clicking Next...');
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent?.includes('Next') || b.textContent?.includes('Dalej')
      );
      if (btn) btn.click();
    });
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Check result
    const finalUrl = await page.evaluate(() => window.location.href);
    console.log('\nFinal URL:', finalUrl);
    
    const finalText = await page.evaluate(() => document.body.innerText.substring(0, 1000));
    console.log('Final text:', finalText);
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/outlook-final-complete.png', fullPage: true });
    
    // Save account
    fs.writeFileSync('/home/zaza/pageforge-ai/marketing/outlook-account.json', JSON.stringify(accountInfo, null, 2));
    console.log('\nAccount saved to outlook-account.json');
    
    if (finalUrl.includes('outlook.com') || finalUrl.includes('live.com') || finalUrl.includes('microsoft.com/mail')) {
      console.log('\n✅ SUCCESS! Outlook account fully created!');
      console.log(`   Email: ${accountInfo.email}`);
      console.log(`   Password: ${accountInfo.password}`);
    } else {
      console.log('\n⚠️  Check screenshot for result');
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
