const fs = require('fs');
const html = fs.readFileSync('globiro.html', 'utf8');

// Find all headings
const headings = [...html.matchAll(/<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi)].map(m => `<${m[1]}>: ${m[2].replace(/<[^>]+>/g, '').trim()}`);
console.log('--- HEADINGS IN GLOBIRO.AE ---');
console.log(headings.slice(0, 30).join('\n'));

// Find header structure
const headerMatch = html.match(/<header[^>]*>([\s\S]*?)<\/header>/i);
if (headerMatch) {
  console.log('\n--- HEADER TAG ATTRIBUTES & CLASSES ---');
  console.log(headerMatch[0].slice(0, 800));
}

// Find main sections
const sections = [...html.matchAll(/<(section|div)[^>]+class="[^"]*(banner|hero|promo|category|product|collection|testimonial|client|footer)[^"]*"[^>]*>/gi)].map(m => m[0]);
console.log('\n--- KEY SECTION TAGS ---');
console.log([...new Set(sections)].slice(0, 30).join('\n'));

// Let's search for "Best sellers", "Curated", "Refer", "Trusted", etc. in globiro.html
['Best', 'Curated', 'Refer', 'Trusted', 'Delivery', 'Shop', 'Categories', 'Review', 'Newsletter'].forEach(word => {
  const idx = html.indexOf(word);
  if (idx !== -1) {
    console.log(`\nMatch for "${word}":`);
    console.log(html.slice(Math.max(0, idx - 100), Math.min(html.length, idx + 200)).replace(/<[^>]+>/g, ' '));
  }
});
