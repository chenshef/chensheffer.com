import fs from 'fs';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';

const turndownService = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced'
});

const urls = [
  { name: 'AppSec, Cloud & GenAI Security', url: 'https://upsecurity.co.il/service/appsec-cloud-genai-security/' },
  { name: 'Human Risk Management & Advanced Training', url: 'https://upsecurity.co.il/service/human-risk-management-advanced-training/' },
  { name: 'Business Continuity & Disaster Recovery (BCP/DRP)', url: 'https://upsecurity.co.il/service/business-continuity-disaster-recovery-bcp-drp/' },
  { name: 'Governance, Risk & Compliance (GRC)', url: 'https://upsecurity.co.il/service/governance-risk-compliance-grc/' },
  { name: 'Advanced AppSec, Cloud & GenAI Security', url: 'https://upsecurity.co.il/service/advanced-appsec-cloud-genai-security/' },
  { name: 'Advanced Penetration Testing & Red Teaming', url: 'https://upsecurity.co.il/service/advanced-penetration-testing-red-teaming/' },
  { name: 'Strategic Risk Assessment & Threat Modeling', url: 'https://upsecurity.co.il/service/strategic-risk-assessment-threat-modeling/' },
  { name: 'Contact Us', url: 'https://upsecurity.co.il/contact/' }
];

async function fetchAll() {
  const results: Record<string, { title: string, content: string }> = {};
  
  for (const item of urls) {
    try {
      console.log(`Fetching ${item.name}...`);
      const proxyUrl = `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(item.url)}`;
      const response = await fetch(proxyUrl);
      const text = await response.text();
      
      const $ = cheerio.load(text);
      
      // Remove header, footer, nav to get clean content
      $('header, footer, nav, script, style, noscript, iframe, .elementor-location-header, .elementor-location-footer').remove();
      
      // Find the main content area - usually elementor-widget-wrap or main
      const mainContent = $('main').length ? $('main').html() : $('body').html();
      
      if (mainContent) {
        let markdown = turndownService.turndown(mainContent);
        // Clean up excessive newlines
        markdown = markdown.replace(/\n{3,}/g, '\n\n');
        
        results[item.name] = {
          title: `${item.name} - UpSecurity`,
          content: markdown
        };
        console.log(`Successfully parsed ${item.name}`);
      }
    } catch (err) {
      console.error(`Error fetching ${item.name}:`, err);
    }
  }
  
  fs.writeFileSync('scraped_results.json', JSON.stringify(results, null, 2));
  console.log('Done! Wrote scraped_results.json');
}

fetchAll();
