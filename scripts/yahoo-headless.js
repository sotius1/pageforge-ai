const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/google-chrome',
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
  
  try {
    await page.goto('https://login.yahoo.com/account/create?lang=en-GB', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const info = await page.evaluate(() => ({
      url: window.location.href,
      title: document.title,
      bodyLength: document.body.innerText.length,
      hasForm: !!document.querySelector('form'),
      inputCount: document.querySelectorAll('input').length,
      buttonCount: document.querySelectorAll('button').length
    }));
    
    console.log('Page info:', info);
    console.log('Body text:', document.body.innerText.substring(0, 500));
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/yahoo-headless.png', fullPage: true });
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
