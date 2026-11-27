const fs = require('fs');
const html = fs.readFileSync('globiro.html', 'utf8');

const heroIdx = html.indexOf('Farm Fresh');
if (heroIdx !== -1) {
  console.log('--- HERO SECTION FULL HTML ---');
  console.log(html.slice(heroIdx - 400, heroIdx + 1200));
}
