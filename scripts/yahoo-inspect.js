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
    
    // Get all inputs
    const inputs = await page.evaluate(() => {
      const result = [];
      document.querySelectorAll('input').forEach(input => {
        result.push({
          tag: 'input',
          type: input.type,
          name: input.name,
          id: input.id,
          placeholder: input.placeholder,
          autocomplete: input.autocomplete,
          visible: input.offsetParent !== null || input.type === 'hidden'
        });
      });
      return result;
    });
    
    console.log('All inputs:');
    inputs.forEach(inp => console.log(`  - ${inp.type}: name=${inp.name}, id=${inp.id}, placeholder=${inp.placeholder}, visible=${inp.visible}`));
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
