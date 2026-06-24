const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/google-chrome',
    userDataDir: '/tmp/chrome-outlook-final-' + Date.now(),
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
  
  try {
    // Step 1: Email
    console.log('\nStep 1: Email');
    await page.goto('https://signup.live.com/signup?lic=1', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const emailInput = await page.$('input[type="email"]');
    if (emailInput) {
      await emailInput.type(email);
    }
    
    // Click Next
    const nextBtn = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      return buttons.find(btn => {
        const text = btn.textContent?.trim() || '';
        return text.includes('Next') || text.includes('Dalej');
      })?.textContent?.trim();
    });
    
    if (nextBtn) {
      const btn = await page.$('button');
      for (const b of await page.$$('button')) {
        const text = await page.evaluate(el => el.textContent.trim(), b);
        if (text === nextBtn) {
          await b.click();
          console.log('  Clicked:', text);
          break;
        }
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Step 2: Password
    console.log('Step 2: Password');
    const passwordInput = await page.$('input[type="password"]');
    if (passwordInput) {
      await passwordInput.type(password);
    }
    
    const nextBtn2 = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      return buttons.find(btn => {
        const text = btn.textContent?.trim() || '';
        return text.includes('Next') || text.includes('Dalej');
      })?.textContent?.trim();
    });
    
    if (nextBtn2) {
      for (const b of await page.$$('button')) {
        const text = await page.evaluate(el => el.textContent.trim(), b);
        if (text === nextBtn2) {
          await b.click();
          console.log('  Clicked:', text);
          break;
        }
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Step 3: Name
    console.log('Step 3: Name');
    const nameInputs = await page.$$('input[type="text"]');
    if (nameInputs.length >= 2) {
      await nameInputs[0].type(firstName);
      await nameInputs[1].type(lastName);
      console.log('  Typed:', firstName, lastName);
    }
    
    const nextBtn3 = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      return buttons.find(btn => {
        const text = btn.textContent?.trim() || '';
        return text.includes('Next') || text.includes('Dalej');
      })?.textContent?.trim();
    });
    
    if (nextBtn3) {
      for (const b of await page.$$('button')) {
        const text = await page.evaluate(el => el.textContent.trim(), b);
        if (text === nextBtn3) {
          await b.click();
          console.log('  Clicked:', text);
          break;
        }
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Step 4: Birth date (additional step)
    console.log('Step 4: Birth date');
    
    // Check current page
    const currentText = await page.evaluate(() => document.body.innerText);
    console.log('  Current page text:', currentText.substring(0, 300));
    
    // Find date inputs
    const inputs = await page.$$('input');
    for (const input of inputs) {
      const inputType = await page.evaluate(el => el.type, input);
      const placeholder = await page.evaluate(el => el.placeholder || '', input);
      const id = await page.evaluate(el => el.id || '', input);
      const name = await page.evaluate(el => el.name || '', input);
      
      console.log(`  Input: type=${inputType}, placeholder=${placeholder}, id=${id}, name=${name}`);
      
      if (inputType === 'text' || inputType === 'tel') {
        if (placeholder.toLowerCase().includes('day') || 
            placeholder.toLowerCase().includes('dzień') ||
            id.toLowerCase().includes('day') ||
            name.toLowerCase().includes('day')) {
          await input.type(birthDay);
          console.log('    Typed day:', birthDay);
        } else if (placeholder.toLowerCase().includes('month') || 
                   placeholder.toLowerCase().includes('miesiąc') ||
                   id.toLowerCase().includes('month') ||
                   name.toLowerCase().includes('month')) {
          await input.type(birthMonth);
          console.log('    Typed month:', birthMonth);
        } else if (placeholder.toLowerCase().includes('year') || 
                   placeholder.toLowerCase().includes('rok') ||
                   id.toLowerCase().includes('year') ||
                   name.toLowerCase().includes('year')) {
          await input.type(birthYear);
          console.log('    Typed year:', birthYear);
        }
      }
    }
    
    // Click Next
    const buttons = await page.$$('button');
    for (const btn of buttons) {
      const text = await page.evaluate(el => el.textContent.trim(), btn);
      if (text.includes('Next') || text.includes('Dalej')) {
        await btn.click();
        console.log('  Clicked:', text);
        break;
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Check final result
    const finalUrl = await page.evaluate(() => window.location.href);
    console.log('\nFinal URL:', finalUrl);
    
    const finalText = await page.evaluate(() => document.body.innerText.substring(0, 1000));
    console.log('Final text:', finalText);
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/outlook-result.png', fullPage: true });
    
    // Save account
    const fs = require('fs');
    fs.writeFileSync('/home/zaza/pageforge-ai/marketing/outlook-account.json', JSON.stringify(accountInfo, null, 2));
    console.log('\nAccount saved to outlook-account.json');
    
    if (finalUrl.includes('outlook.com') || finalUrl.includes('live.com') || finalUrl.includes('microsoft.com/mail')) {
      console.log('\n✅ SUCCESS! Outlook account created!');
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
