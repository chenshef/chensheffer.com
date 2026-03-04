import fs from 'fs';

async function checkWpApi() {
  try {
    const res = await fetch('https://upsecurity.co.il/wp-json/wp/v2/pages?per_page=100');
    if (res.ok) {
      const data = await res.json();
      console.log(`Found ${data.length} pages via WP API!`);
      
      const results: Record<string, any> = {};
      for (const page of data) {
        results[page.title.rendered] = page.content.rendered;
      }
      fs.writeFileSync('wp_api_results.json', JSON.stringify(results, null, 2));
    } else {
      console.log(`WP API failed with status ${res.status}`);
    }
  } catch (err) {
    console.error(err);
  }
}

checkWpApi();
