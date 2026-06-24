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
  
  try {
    await page.goto('https://login.yahoo.com/account/create?lang=en-GB&src=ym&done=https%3A%2F%2Fmail.yahoo.com%2Fsignup&specId=yidregsimplified', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Wait a bit more for form to fully load
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Try to find elements
    const firstNameInput = await page.$('#reg-firstName');
    console.log('firstName input found:', !!firstNameInput);
    
    if (firstNameInput) {
      await firstNameInput.type('Alex');
      console.log('Typed first name');
    }
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-ready.png', fullPage: true });
    
    // Check all input states
    const inputStates = await page.evaluate(() => {
      const result = [];
      document.querySelectorAll('input').forEach(input => {
        result.push({
          id: input.id,
          name: input.name,
          type: input.type,
          visible: input.offsetParent !== null || input.type === 'hidden',
          disabled: input.disabled,
          readOnly: input.readOnly
        });
      });
      return result;
    });
    
    console.log('Input states:');
    inputStates.forEach(inp => console.log(`  - ${inp.id || inp.name}: type=${inp.type}, visible=${inp.visible}, disabled=${inp.disabled}`));
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
