const fs = require('fs');
const html = fs.readFileSync('globiro.html', 'utf8');

const heroIdx = html.indexOf('Farm Fresh');
if (heroIdx !== -1) {
  console.log(html.slice(heroIdx + 700, heroIdx + 1800));
}
