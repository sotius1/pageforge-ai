const puppeteer = require('puppeteer');

(async () => {
  // Use existing Chrome profile to stay logged in
  const browser = await puppeteer.launch({
    headless: false,
    executablePath: '/usr/bin/google-chrome',
    userDataDir: '/home/zaza/.config/google-chrome',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-web-security',
      '--allow-running-insecure-content',
      '--disable-features=IsolateOrigins,site-per-process'
    ]
  });

  const page = await browser.newPage();
  
  // Check if we're already logged in to Reddit
  await page.goto('https://www.reddit.com/settings', { waitUntil: 'networkidle2', timeout: 30000 });
  
  const currentUrl = page.url();
  console.log('Current URL:', currentUrl);
  
  if (currentUrl.includes('login')) {
    console.log('Not logged in to Reddit. Need to login first.');
    console.log('Please login manually in the browser window...');
    
    // Wait for user to login (check every 5 seconds for 5 minutes)
    let loggedIn = false;
    for (let i = 0; i < 60; i++) {
      await new Promise(resolve => setTimeout(resolve, 5000));
      const url = page.url();
      if (!url.includes('login') && !url.includes('reddit.com/')) {
        console.log('Still on login page...');
      } else if (!url.includes('login')) {
        console.log('Logged in! Current URL:', url);
        loggedIn = true;
        break;
      }
    }
    
    if (!loggedIn) {
      console.log('Login timeout. Please login and press Enter...');
      await new Promise(resolve => process.stdin.once('data', resolve));
    }
  } else {
    console.log('Already logged in to Reddit!');
  }
  
  // Now try to submit to r/SideProject
  console.log('Navigating to submit page...');
  await page.goto('https://www.reddit.com/r/SideProject/submit', { waitUntil: 'networkidle2', timeout: 30000 });
  
  console.log('Current URL:', page.url());
  console.log('Page title:', await page.title());
  
  // Take screenshot
  await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/reddit-login-check.png', fullPage: true });
  console.log('Screenshot saved to reddit-login-check.png');
  
  // Keep browser open for manual interaction
  console.log('Browser is open. Press Enter to close...');
  await new Promise(resolve => process.stdin.once('data', resolve));
  
  await browser.close();
})();
