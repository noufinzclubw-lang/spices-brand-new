const fs = require('fs');

const css = [0,1,2,3,4,5].map(i => fs.readFileSync(`chunk${i}.css`, 'utf8')).join('\n');

// 1. Root variables
console.log('=== CSS VARIABLES (:root) ===');
const varMatches = [...css.matchAll(/--[a-zA-Z0-9_-]+:\s*[^;]+;/g)].map(m => m[0]);
console.log([...new Set(varMatches)].slice(0, 50).join('\n'));

// 2. Color hexes
console.log('\n=== COLOR HEXES (Frequent) ===');
const hexMatches = css.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
const hexCounts = {};
hexMatches.forEach(h => {
  const norm = h.toLowerCase();
  hexCounts[norm] = (hexCounts[norm] || 0) + 1;
});
const sortedHex = Object.entries(hexCounts).sort((a,b) => b[1] - a[1]);
console.log(sortedHex.slice(0, 30));

// 3. Fonts
console.log('\n=== FONT FAMILIES ===');
const fonts = [...css.matchAll(/font-family:\s*([^;]+);/gi)].map(m => m[1].trim());
console.log([...new Set(fonts)]);

// 4. Border Radius
console.log('\n=== BORDER RADIUS ===');
const radii = [...css.matchAll(/border-radius:\s*([^;]+);/gi)].map(m => m[1].trim());
console.log([...new Set(radii)].slice(0, 25));

// 5. Box Shadow
console.log('\n=== BOX SHADOWS ===');
const shadows = [...css.matchAll(/box-shadow:\s*([^;]+);/gi)].map(m => m[1].trim());
console.log([...new Set(shadows)].slice(0, 25));

// 6. Containers and Max-Width
console.log('\n=== MAX WIDTH ===');
const maxWidths = [...css.matchAll(/max-width:\s*([^;]+);/gi)].map(m => m[1].trim());
console.log([...new Set(maxWidths)].slice(0, 20));
