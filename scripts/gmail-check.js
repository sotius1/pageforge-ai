const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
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
  
  try {
    await page.goto('https://mail.google.com', { waitUntil: 'networkidle2', timeout: 30000 });
    const url = page.url();
    console.log('Gmail URL:', url);
    
    if (url.includes('mail.google.com/mail')) {
      console.log('LOGGED IN TO GMAIL!');
      // Get email address
      const email = await page.evaluate(() => {
        const el = document.querySelector('[aria-label*="Google Account"]') || 
                   document.querySelector('.gb_9') ||
                   document.querySelector('[data-email]');
        return el ? (el.getAttribute('aria-label') || el.textContent || el.getAttribute('data-email')) : 'unknown';
      });
      console.log('Email:', email);
    } else if (url.includes('accounts.google.com')) {
      console.log('NOT logged in - on login page');
    } else {
      console.log('Unexpected URL:', url);
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();
