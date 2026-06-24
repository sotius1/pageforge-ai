const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
  searchQueries: [
    'small business "web design" "no website"',
    '"landing page needed" "small business"',
    '"need website" "startup" "contact"',
    '"web developer" "freelance" "email"',
  ],
  targetEmail: 'hello@pageforge-ai.com', // Change to your email
  maxResultsPerQuery: 5,
  outputFile: path.join(__dirname, '../marketing/leads.json')
};

async function searchGoogle(browser, query) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  
  try {
    await page.goto(`https://www.google.com/search?q=${encodeURIComponent(query)}`, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Wait for results
    await page.waitForSelector('#search', { timeout: 10000 });
    
    // Extract search results
    const results = await page.evaluate(() => {
      const items = [];
      const searchResults = document.querySelectorAll('#search .g');
      
      searchResults.forEach((result, index) => {
        if (index >= 5) return; // Limit to 5 per query
        
        const titleEl = result.querySelector('h3');
        const linkEl = result.querySelector('a');
        const snippetEl = result.querySelector('.VwiC3b');
        
        if (titleEl && linkEl) {
          items.push({
            title: titleEl.textContent,
            url: linkEl.href,
            snippet: snippetEl ? snippetEl.textContent : ''
          });
        }
      });
      
      return items;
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
      
      // Filter out common false positives
      const filtered = matches.filter(email => {
        const lower = email.toLowerCase();
        return !lower.includes('example.com') &&
               !lower.includes('email.com') &&
               !lower.includes('your@') &&
               !lower.includes('test@') &&
               !lower.includes('sentry') &&
               !lower.includes('webpack') &&
               !lower.includes('github') &&
               !lower.includes('noreply');
      });
      
      return [...new Set(filtered)]; // Unique emails
    });
    
    // Look for contact forms
    const hasContactForm = await page.evaluate(() => {
      const forms = document.querySelectorAll('form');
      for (const form of forms) {
        const text = form.textContent.toLowerCase();
        if (text.includes('contact') || text.includes('message') || text.includes('email')) {
          return true;
        }
      }
      return false;
    });
    
    await page.close();
    
    return {
      url,
      emails: emails.slice(0, 3), // Max 3 emails per site
      hasContactForm
    };
  } catch (error) {
    console.error(`Error visiting ${url}:`, error.message);
    await page.close();
    return { url, emails: [], hasContactForm: false };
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
      '--disable-features=IsolateOrigins,site-per-process'
    ]
  });
  
  const allLeads = [];
  
  for (const query of CONFIG.searchQueries) {
    console.log(`\n📊 Searching: "${query}"`);
    const searchResults = await searchGoogle(browser, query);
    console.log(`   Found ${searchResults.length} results`);
    
    for (const result of searchResults) {
      console.log(`   🔗 Checking: ${result.title}`);
      const contactInfo = await findContactInfo(browser, result.url);
      
      if (contactInfo.emails.length > 0 || contactInfo.hasContactForm) {
        console.log(`   ✅ Found contact info: ${contactInfo.emails.join(', ') || 'contact form'}`);
        allLeads.push({
          ...result,
          ...contactInfo,
          foundAt: new Date().toISOString()
        });
      } else {
        console.log(`   ❌ No contact info found`);
      }
      
      // Small delay to be respectful
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  await browser.close();
  
  // Save leads
  fs.writeFileSync(CONFIG.outputFile, JSON.stringify(allLeads, null, 2));
  console.log(`\n\n💾 Saved ${allLeads.length} leads to ${CONFIG.outputFile}`);
  console.log('\n📋 Sample leads:');
  allLeads.slice(0, 3).forEach(lead => {
    console.log(`   - ${lead.title}`);
    console.log(`     URL: ${lead.url}`);
    console.log(`     Emails: ${lead.emails.join(', ') || 'none'}`);
    console.log(`     Contact form: ${lead.hasContactForm ? 'yes' : 'no'}`);
  });
}

main().catch(console.error);
