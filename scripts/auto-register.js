const puppeteer = require('puppeteer');
const axios = require('axios');

class AutoRegister {
  constructor() {
    this.email = null;
    this.sidToken = null;
    this.browser = null;
  }

  async createTempEmail() {
    try {
      const response = await axios.get('http://api.guerrillamail.com/ajax.php', {
        params: {
          f: 'get_email_address',
          ip: '127.0.0.1',
          agent: 'Mozilla/5.0'
        }
      });
      
      const data = response.data;
      this.email = data.email_addr;
      this.sidToken = data.sid_token;
      console.log(`📧 Created temp email: ${this.email}`);
      return this.email;
    } catch (error) {
      console.error('Error creating temp email:', error.message);
      throw error;
    }
  }

  async checkInbox() {
    try {
      const response = await axios.get('http://api.guerrillamail.com/ajax.php', {
        params: {
          f: 'check_email',
          email: this.email,
          sid_token: this.sidToken,
          seq: '0'
        }
      });
      
      return response.data.list || [];
    } catch (error) {
      console.error('Error checking inbox:', error.message);
      return [];
    }
  }

  async getEmailBody(mailId) {
    try {
      const response = await axios.get('http://api.guerrillamail.com/ajax.php', {
        params: {
          f: 'get_email',
          email: this.email,
          sid_token: this.sidToken,
          mail_id: mailId
        }
      });
      
      return response.data;
    } catch (error) {
      console.error('Error getting email body:', error.message);
      return null;
    }
  }

  async extractLinks(text) {
    const urlRegex = /https?:\/\/[^\s<>"']+/g;
    return text.match(urlRegex) || [];
  }

  async registerIndieHackers() {
    console.log('\n🔐 Registering on Indie Hackers...');
    
    this.browser = await puppeteer.launch({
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

    const page = await this.browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    
    try {
      await page.goto('https://www.indiehackers.com/sign_up', {
        waitUntil: 'networkidle2',
        timeout: 30000
      });
      
      // Accept cookies
      await page.evaluate(() => {
        const btn = document.querySelector('#onetrust-accept-btn-handler');
        if (btn) btn.click();
      });
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Fill email
      await page.type('input[type="email"]', this.email);
      
      // Click submit
      const submitBtn = await page.$('button[type="submit"]');
      if (submitBtn) {
        await submitBtn.click();
      }
      
      console.log('   Submitted registration form');
      
      // Wait for email (check every 10 seconds for 2 minutes)
      let confirmationLink = null;
      for (let i = 0; i < 12; i++) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        console.log(`   Checking inbox... (${(i + 1) * 10}s)`);
        
        const emails = await this.checkInbox();
        console.log(`   Found ${emails.length} emails`);
        
        for (const email of emails) {
          if (email.mail_subject && email.mail_subject.toLowerCase().includes('indiehackers')) {
            console.log(`   Found confirmation email: ${email.mail_subject}`);
            const body = await this.getEmailBody(email.mail_id);
            if (body && body.mail_body) {
              const links = this.extractLinks(body.mail_body);
              console.log(`   Found ${links.length} links in email`);
              confirmationLink = links.find(link => 
                link.includes('indiehackers.com') && 
                (link.includes('confirm') || link.includes('verify') || link.includes('signup'))
              );
              
              if (confirmationLink) {
                console.log(`   ✅ Found confirmation link: ${confirmationLink}`);
                break;
              }
            }
          }
        }
        
        if (confirmationLink) break;
      }
      
      if (confirmationLink) {
        // Click confirmation link
        await page.goto(confirmationLink, {
          waitUntil: 'networkidle2',
          timeout: 30000
        });
        
        await new Promise(resolve => setTimeout(resolve, 3000));
        await page.screenshot({ path: '/home/zaza/pageforge-ai/marketing/indiehackers-confirmed.png', fullPage: true });
        
        console.log('   ✅ Email confirmed!');
        return true;
      } else {
        console.log('   ❌ No confirmation email found');
        return false;
      }
      
    } catch (error) {
      console.error('   Error during registration:', error.message);
      return false;
    } finally {
      if (this.browser) {
        await this.browser.close();
      }
    }
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
    }
  }
}

// Main execution
(async () => {
  const auto = new AutoRegister();
  
  try {
    // Create temp email
    await auto.createTempEmail();
    
    // Register on Indie Hackers
    const success = await auto.registerIndieHackers();
    
    if (success) {
      console.log('\n🎉 Successfully registered on Indie Hackers!');
      console.log(`   Email: ${auto.email}`);
      console.log(`   You can now login at indiehackers.com`);
    } else {
      console.log('\n❌ Registration failed');
    }
    
  } catch (error) {
    console.error('Fatal error:', error.message);
  } finally {
    await auto.close();
  }
})();
