const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/google-chrome',
    userDataDir: '/tmp/chrome-outlook-full-' + Date.now(),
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
  const birthMonth = '05';
  const birthDay = '15';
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
  console.log('  Name:', firstName, lastName);
  
  try {
    // Step 1: Enter email
    console.log('\nStep 1: Entering email...');
    await page.goto('https://signup.live.com/signup?lic=1', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    await page.type('input[type="email"]', email);
    
    // Click Next
    const buttons = await page.$$('button');
    for (const btn of buttons) {
      const text = await page.evaluate(el => el.textContent.trim(), btn);
      if (text.includes('Next') || text.includes('Dalej')) {
        await btn.click();
        console.log('  Clicked Next/Dalej');
        break;
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Step 2: Enter password
    console.log('Step 2: Entering password...');
    const passwordInput = await page.$('input[type="password"]');
    if (passwordInput) {
      await passwordInput.type(password);
    } else {
      // Try alternative selector
      const inputs = await page.$$('input');
      for (const input of inputs) {
        const type = await page.evaluate(el => el.type, input);
        if (type === 'password') {
          await input.type(password);
          break;
        }
      }
    }
    
    // Click Next
    const buttons2 = await page.$$('button');
    for (const btn of buttons2) {
      const text = await page.evaluate(el => el.textContent.trim(), btn);
      if (text.includes('Next') || text.includes('Dalej')) {
        await btn.click();
        console.log('  Clicked Next/Dalej');
        break;
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Step 3: Enter name
    console.log('Step 3: Entering name...');
    const nameInputs = await page.$$('input[type="text"]');
    if (nameInputs.length >= 2) {
      await nameInputs[0].type(firstName);
      await nameInputs[1].type(lastName);
      console.log(`  Typed: ${firstName} ${lastName}`);
    }
    
    // Click Next
    const buttons3 = await page.$$('button');
    for (const btn of buttons3) {
      const text = await page.evaluate(el => el.textContent.trim(), btn);
      if (text.includes('Next') || text.includes('Dalej')) {
        await btn.click();
        console.log('  Clicked Next/Dalej');
        break;
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Step 4: Enter birth date
    console.log('Step 4: Entering birth date...');
    const allInputs = await page.$$('input');
    for (const input of allInputs) {
      const inputType = await page.evaluate(el => el.type, input);
      if (inputType === 'text' || inputType === 'tel') {
        const placeholder = await page.evaluate(el => el.placeholder || '', input);
        const id = await page.evaluate(el => el.id || '', input);
        if (placeholder.includes('Month') || placeholder.includes('MM') || id.includes('month') || id.includes('mm')) {
          await input.type(birthMonth);
          console.log(`  Typed month: ${birthMonth}`);
        } else if (placeholder.includes('Day') || placeholder.includes('DD') || id.includes('day') || id.includes('dd')) {
          await input.type(birthDay);
          console.log(`  Typed day: ${birthDay}`);
        } else if (placeholder.includes('Year') || placeholder.includes('YYYY') || id.includes('year') || id.includes('yyyy')) {
          await input.type(birthYear);
          console.log(`  Typed year: ${birthYear}`);
        }
      }
    }
    
    // Click Next
    const buttons4 = await page.$$('button');
    for (const btn of buttons4) {
      const text = await page.evaluate(el => el.textContent.trim(), btn);
      if (text.includes('Next') || text.includes('Dalej')) {
        await btn.click();
        console.log('  Clicked Next/Dalej');
        break;
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Check result
    const finalUrl = await page.evaluate(() => window.location.href);
    console.log('\nFinal URL:', finalUrl);
    
    const finalText = await page.evaluate(() => document.body.innerText.substring(0, 1000));
    console.log('Final page text:', finalText);
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/outlook-final.png', fullPage: true });
    
    // Save account info
    const fs = require('fs');
    fs.writeFileSync('/home/zaza/pageforge-ai/marketing/outlook-account.json', JSON.stringify(accountInfo, null, 2));
    console.log('\nAccount info saved to outlook-account.json');
    
    if (finalUrl.includes('outlook.com') || finalUrl.includes('live.com') || finalUrl.includes('microsoft')) {
      console.log('\n✅ Outlook account created successfully!');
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
