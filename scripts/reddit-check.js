const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: '/usr/bin/google-chrome',
    userDataDir: '/tmp/chrome-profile-reddit-' + Date.now(),
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-web-security',
      '--allow-running-insecure-content',
      '--disable-features=IsolateOrigins,site-per-process',
      '--window-size=1920,1080'
    ]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  
  // First check if we're logged in by checking saved passwords
  console.log('Checking for saved Reddit credentials...');
  await page.goto('chrome://settings/passwords', { waitUntil: 'networkidle2', timeout: 30000 });
  await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/chrome-passwords.png', fullPage: true });
  
  console.log('Screenshot saved. Check for Reddit entries.');
  console.log('Press Enter to continue...');
  await new Promise(resolve => process.stdin.once('data', resolve));
  
  // Go to Reddit
  console.log('Navigating to Reddit...');
  await page.goto('https://www.reddit.com/', { waitUntil: 'networkidle2', timeout: 30000 });
  
  const currentUrl = page.url();
  console.log('Current URL:', currentUrl);
  
  if (currentUrl.includes('login')) {
    console.log('Not logged in to Reddit.');
    
    // Try to use saved password if available
    console.log('Checking for saved passwords on Reddit login page...');
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/reddit-login-page.png', fullPage: true });
    
    console.log('Screenshot saved. Check if login button is visible.');
  } else {
    console.log('Already logged in to Reddit!');
    await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/reddit-logged-in.png', fullPage: true });
  }
  
  console.log('Press Enter to close browser...');
  await new Promise(resolve => process.stdin.once('data', resolve));
  
  await browser.close();
})();
