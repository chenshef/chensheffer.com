import fs from 'fs';

const url = 'https://upsecurity.co.il/service/appsec-cloud-genai-security/';
const proxies = [
  `https://corsproxy.io/?url=${encodeURIComponent(url)}`,
  `https://thingproxy.freeboard.io/fetch/${url}`,
  `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`,
  `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`
];

async function testProxies() {
  for (const proxy of proxies) {
    try {
      console.log(`Testing ${proxy}...`);
      const res = await fetch(proxy);
      const text = await res.text();
      if (text.includes('Cloudflare') || text.includes('Sorry, you have been blocked')) {
        console.log('Blocked by Cloudflare');
      } else {
        console.log('SUCCESS! Length:', text.length);
        console.log(text.substring(0, 100));
      }
    } catch (err) {
      console.error('Failed:', err.message);
    }
  }
}

testProxies();
