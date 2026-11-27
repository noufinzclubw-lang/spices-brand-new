const fs = require('fs');

const css = [0,1,2,3,4,5].map(i => fs.readFileSync(`chunk${i}.css`, 'utf8')).join('\n');

// Find classes with "brand"
const brandClasses = [...css.matchAll(/\.([a-zA-Z0-9_-]*brand[a-zA-Z0-9_-]*)\s*\{([^}]+)\}/gi)];
console.log('Brand classes found:', brandClasses.length);
brandClasses.slice(0, 40).forEach(m => {
  console.log(`.${m[1]} { ${m[2].trim()} }`);
});

// Let's search for specific colors
const colorsSearch = [...css.matchAll(/(background-color|color|border-color):\s*(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\))/gi)];
const uniqueColors = {};
colorsSearch.forEach(m => {
  const prop = m[1];
  const val = m[2];
  uniqueColors[val] = (uniqueColors[val] || 0) + 1;
});
console.log('\nTop Colors:');
console.log(Object.entries(uniqueColors).sort((a,b)=>b[1]-a[1]).slice(0, 30));
