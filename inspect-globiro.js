const fs = require('fs');
const html = fs.readFileSync('globiro.html', 'utf8');

console.log('--- Head Links ---');
const links = html.match(/<link[^>]+>/gi) || [];
links.forEach(l => {
  if (l.includes('stylesheet') || l.includes('font') || l.includes('css')) {
    console.log(l);
  }
});

console.log('--- Inline Styles (first 3000 chars of each) ---');
const styleMatches = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)];
console.log('Found', styleMatches.length, 'style blocks');
styleMatches.forEach((m, i) => {
  console.log(`Style block ${i} (length ${m[1].length}):`);
  console.log(m[1].slice(0, 1000));
});
