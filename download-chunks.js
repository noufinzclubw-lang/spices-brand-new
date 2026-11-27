const { execSync } = require('child_process');
const fs = require('fs');

const html = fs.readFileSync('globiro.html', 'utf8');
const matches = [...html.matchAll(/href="(\/_next\/static\/chunks\/[^"']+\.css)"/g)].map(m => m[1]);
console.log('Downloading CSS files:', matches);

matches.forEach((p, idx) => {
  const url = 'https://www.globiro.ae' + p;
  try {
    execSync(`curl.exe -sL "${url}" -o "chunk${idx}.css"`);
    console.log(`Downloaded ${url} -> chunk${idx}.css (${fs.statSync('chunk' + idx + '.css').size} bytes)`);
  } catch(e) {
    console.error('Error downloading', url, e.message);
  }
});
