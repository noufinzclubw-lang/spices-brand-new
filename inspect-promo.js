const fs = require('fs');
const html = fs.readFileSync('globiro.html', 'utf8');

const promoIdx = html.indexOf('Refer friends and get 10% off');
console.log('--- PROMO TICKER STRIP ---');
console.log(html.slice(promoIdx - 600, promoIdx + 1500));
