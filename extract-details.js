const fs = require('fs');
const html = fs.readFileSync('globiro.html', 'utf8');
const css = [0,1,2,3,4,5].map(i => fs.readFileSync(`chunk${i}.css`, 'utf8')).join('\n');

function findClassRules(className) {
  const escaped = className.replace(/[[\]/]/g, '\\$&');
  const reg = new RegExp(`\\.${escaped}\\s*\\{([^}]+)\\}`, 'g');
  const matches = [...css.matchAll(reg)].map(m => m[1]);
  return matches;
}

// Inspect hero banner classes
console.log('--- HERO BANNER CLASSES ---');
const heroMatches = [...html.matchAll(/class="([^"]*(?:banner|hero)[^"]*)"/gi)].map(m => m[1]);
console.log([...new Set(heroMatches)].slice(0, 10));

// Inspect promo banner / ticker
console.log('\n--- PROMO TICKER CLASSES ---');
const promoIdx = html.indexOf('Refer friends and get 10% off');
if (promoIdx !== -1) {
  console.log(html.slice(promoIdx - 300, promoIdx + 400));
}

// Inspect product card classes
console.log('\n--- PRODUCT CARD CLASSES ---');
const bestSellerIdx = html.indexOf('Best seller grocery near you');
if (bestSellerIdx !== -1) {
  console.log(html.slice(bestSellerIdx, bestSellerIdx + 1200));
}

// Inspect footer classes
console.log('\n--- FOOTER CLASSES ---');
const footerIdx = html.indexOf('<footer');
if (footerIdx !== -1) {
  console.log(html.slice(footerIdx, footerIdx + 1500));
}
