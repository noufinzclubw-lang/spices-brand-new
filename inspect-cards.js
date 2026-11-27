const fs = require('fs');
const html = fs.readFileSync('globiro.html', 'utf8');

// Search for product card structure in chunk2.css or in globiro.html
const freshVegIdx = html.indexOf('Fresh vegetables');
if (freshVegIdx !== -1) {
  console.log('--- FRESH VEGETABLES CATEGORY ROW ---');
  console.log(html.slice(freshVegIdx - 200, freshVegIdx + 1500));
}

// Search for Curated collections
const curatedIdx = html.indexOf('Curated collections');
if (curatedIdx !== -1) {
  console.log('--- CURATED COLLECTIONS ---');
  console.log(html.slice(curatedIdx - 200, curatedIdx + 1500));
}

// Search for Our Clients / Trusted by
const clientIdx = html.indexOf('Our Clients');
if (clientIdx !== -1) {
  console.log('--- CLIENTS / TRUSTED BY ---');
  console.log(html.slice(clientIdx - 200, clientIdx + 1500));
}
