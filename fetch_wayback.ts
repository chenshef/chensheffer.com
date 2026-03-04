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
  { name: 'Strategic Risk Assessment & Threat Modeling', url: 'https://upsecurity.co.il/service/strategic-risk-assessment-threat-modeling/' }
];

async function fetchWayback() {
  const results: Record<string, { title: string, content: string }> = {};
  
  for (const item of urls) {
    try {
      console.log(`Checking Wayback Machine for ${item.name}...`);
      const archiveUrl = `https://archive.org/wayback/available?url=${item.url}`;
      const archiveRes = await fetch(archiveUrl);
      const archiveData = await archiveRes.json();
      
      if (archiveData.archived_snapshots && archiveData.archived_snapshots.closest) {
        const snapshotUrl = archiveData.archived_snapshots.closest.url;
        console.log(`Found snapshot: ${snapshotUrl}`);
        
        const response = await fetch(snapshotUrl);
        const text = await response.text();
        
        const $ = cheerio.load(text);
        $('header, footer, nav, script, style, noscript, iframe, .elementor-location-header, .elementor-location-footer, #wm-ipp-base').remove();
        
        const mainContent = $('main').length ? $('main').html() : $('body').html();
        
        if (mainContent) {
          let markdown = turndownService.turndown(mainContent);
          markdown = markdown.replace(/\n{3,}/g, '\n\n');
          
          results[item.name] = {
            title: `${item.name} - UpSecurity`,
            content: markdown
          };
          console.log(`Successfully parsed ${item.name}`);
        }
      } else {
        console.log(`No snapshot found for ${item.name}`);
      }
    } catch (err) {
      console.error(`Error fetching ${item.name}:`, err);
    }
  }
  
  fs.writeFileSync('wayback_results.json', JSON.stringify(results, null, 2));
  console.log('Done! Wrote wayback_results.json');
}

fetchWayback();
