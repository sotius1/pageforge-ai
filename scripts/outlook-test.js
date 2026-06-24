const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/google-chrome',
    userDataDir: '/tmp/chrome-outlook-' + Date.now(),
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
    await page.goto('https://outlook.live.com/owa/?nlp=signup', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const info = await page.evaluate(() => ({
      url: window.location.href,
      title: document.title,
      inputCount: document.querySelectorAll('input').length,
      buttonCount: document.querySelectorAll('button').length
    }));
    
    console.log('Page info:', info);
    
    const bodyText = await page.evaluate(() => document.body.innerText.substring(0, 500));
    console.log('Body:', bodyText);
    
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/outlook-signup.png', fullPage: true });
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
