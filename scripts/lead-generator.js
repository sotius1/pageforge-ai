const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
  searchQueries: [
    'site:yelp.com "web design" "no website"',
    'site:yellowpages.com "needs website"',
    '"looking for web designer" "small business"',
    '"need a landing page" "startup"',
    '"website needed" "contact" email',
  ],
  maxResultsPerQuery: 5,
  outputFile: path.join(__dirname, '../marketing/leads.json')
};

async function searchDuckDuckGo(browser, query) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  
  try {
    await page.goto(`https://duckduckgo.com/?q=${encodeURIComponent(query)}&ia=web`, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Extract external links
    const results = await page.evaluate(() => {
      const items = [];
      const links = document.querySelectorAll('a');
      
      links.forEach(link => {
        const href = link.href;
        const text = link.textContent?.trim() || '';
        
        if (href && 
            href.startsWith('http') && 
            !href.includes('duckduckgo.com') &&
            !href.includes('youtube.com') &&
            !href.includes('google.com') &&
            text.length > 10) {
          items.push({
            title: text.substring(0, 100),
            url: href
          });
        }
      });
      
      return items.slice(0, 10);
    });
    
    await page.close();
    return results;
  } catch (error) {
    console.error(`Error searching for "${query}":`, error.message);
    await page.close();
    return [];
  }
}

async function findContactInfo(browser, url) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  
  try {
    await page.goto(url, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Look for email addresses
    const emails = await page.evaluate(() => {
      const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
      const text = document.body.textContent;
      const matches = text.match(emailRegex) || [];
      
      const filtered = matches.filter(email => {
        const lower = email.toLowerCase();
        return !lower.includes('example.com') &&
               !lower.includes('email.com') &&
               !lower.includes('your@') &&
               !lower.includes('test@') &&
               !lower.includes('sentry') &&
               !lower.includes('webpack') &&
               !lower.includes('github') &&
               !lower.includes('noreply') &&
               !lower.includes('.png') &&
               !lower.includes('.jpg');
      });
      
      return [...new Set(filtered)];
    });
    
    // Look for contact forms
    const hasContactForm = await page.evaluate(() => {
      const forms = document.querySelectorAll('form');
      for (const form of forms) {
        const text = form.textContent.toLowerCase();
        if (text.includes('contact') || text.includes('message') || text.includes('email') || text.includes('name')) {
          return true;
        }
      }
      return false;
    });
    
    // Get page title
    const title = await page.title();
    
    await page.close();
    
    return {
      url,
      title,
      emails: emails.slice(0, 3),
      hasContactForm
    };
  } catch (error) {
    console.error(`Error visiting ${url}:`, error.message);
    await page.close();
    return { url, title: '', emails: [], hasContactForm: false };
  }
}

async function main() {
  console.log('🔍 Starting lead generation for PageForge AI...\n');
  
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
  
  const allLeads = [];
  
  for (const query of CONFIG.searchQueries) {
    console.log(`\n📊 Searching: "${query}"`);
    const searchResults = await searchDuckDuckGo(browser, query);
    console.log(`   Found ${searchResults.length} results`);
    
    for (const result of searchResults) {
      console.log(`   🔗 Checking: ${result.title.substring(0, 50)}...`);
      
      // Skip if URL is not a business site
      if (result.url.includes('twitter.com') || 
          result.url.includes('facebook.com') ||
          result.url.includes('linkedin.com') ||
          result.url.includes('instagram.com')) {
        console.log(`   ⏭️  Skipping social media`);
        continue;
      }
      
      const contactInfo = await findContactInfo(browser, result.url);
      
      if (contactInfo.emails.length > 0 || contactInfo.hasContactForm) {
        console.log(`   ✅ Found contact: ${contactInfo.emails.join(', ') || 'contact form'}`);
        allLeads.push({
          ...result,
          ...contactInfo,
          foundAt: new Date().toISOString()
        });
      } else {
        console.log(`   ❌ No contact info`);
      }
      
      // Small delay
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  await browser.close();
  
  // Save leads
  fs.writeFileSync(CONFIG.outputFile, JSON.stringify(allLeads, null, 2));
  console.log(`\n\n💾 Saved ${allLeads.length} leads to ${CONFIG.outputFile}`);
  
  if (allLeads.length > 0) {
    console.log('\n📋 Top leads:');
    allLeads.slice(0, 5).forEach(lead => {
      console.log(`   - ${lead.title}`);
      console.log(`     URL: ${lead.url}`);
      console.log(`     Emails: ${lead.emails.join(', ') || 'none'}`);
      console.log(`     Contact form: ${lead.hasContactForm ? 'yes' : 'no'}`);
    });
  }
}

main().catch(console.error);
