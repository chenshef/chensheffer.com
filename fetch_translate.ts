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

async function fetchTranslate() {
  const results: Record<string, { title: string, content: string }> = {};
  
  for (const item of urls) {
    try {
      console.log(`Fetching ${item.name} via Google Translate...`);
      const translateUrl = `https://translate.google.com/translate?sl=en&tl=en&u=${encodeURIComponent(item.url)}`;
      const response = await fetch(translateUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      });
      const text = await response.text();
      
      const $ = cheerio.load(text);
      
      // Google Translate wraps content in iframes.
      // Actually, the translate page contains an iframe with src.
      // Let's just see if we can extract the iframe src.
      const iframeSrc = $('iframe').attr('src');
      if (iframeSrc) {
        console.log('Found iframe:', iframeSrc);
        const frameRes = await fetch(iframeSrc, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
          }
        });
        const frameText = await frameRes.text();
        const $frame = cheerio.load(frameText);
        $frame('header, footer, nav, script, style, noscript, iframe, .elementor-location-header, .elementor-location-footer').remove();
        const mainContent = $frame('main').length ? $frame('main').html() : $frame('body').html();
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
        console.log('No iframe found');
      }
    } catch (err) {
      console.error(`Error fetching ${item.name}:`, err);
    }
  }
  
  fs.writeFileSync('translate_results.json', JSON.stringify(results, null, 2));
  console.log('Done! Wrote translate_results.json');
}

fetchTranslate();
