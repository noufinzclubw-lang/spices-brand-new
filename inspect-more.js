const fs = require('fs');
const html = fs.readFileSync('globiro.html', 'utf8');

// Find the hero section in html
const heroMatch = html.match(/Farm Fresh[\s\S]{1,500}/);
if (heroMatch) console.log('Hero context:\n', heroMatch[0]);

// Look for product card markup (search for product title or price or card)
const productMatches = [...html.matchAll(/class="[^"]*(?:product-card|card)[^"]*"/gi)].map(m => m[0]);
console.log('Card classes:', [...new Set(productMatches)].slice(0, 15));

// Look at the script tag with NEXT_DATA or state
const nextDataMatch = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i);
if (nextDataMatch) {
  try {
    const data = JSON.parse(nextDataMatch[1]);
    console.log('Next.js Page Props Keys:', Object.keys(data.props?.pageProps || {}));
    if (data.props?.pageProps?.products) {
      console.log('Products sample:', JSON.stringify(data.props.pageProps.products[0], null, 2));
    }
    if (data.props?.pageProps?.banners) {
      console.log('Banners sample:', JSON.stringify(data.props.pageProps.banners, null, 2));
    }
  } catch (e) {
    console.log('Error parsing NEXT_DATA:', e.message);
  }
}
