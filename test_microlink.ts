import fs from 'fs';

const url = 'https://upsecurity.co.il/service/appsec-cloud-genai-security/';
const proxies = [
  `https://api.microlink.io?url=${encodeURIComponent(url)}&prerender=true`,
  `https://api.microlink.io?url=${encodeURIComponent(url)}`
];

async function testProxies() {
  for (const proxy of proxies) {
    try {
      console.log(`Testing ${proxy}...`);
      const res = await fetch(proxy);
      const data = await res.json();
      console.log('SUCCESS!', data);
    } catch (err) {
      console.error('Failed:', err.message);
    }
  }
}

testProxies();
