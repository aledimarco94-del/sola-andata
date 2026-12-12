/* Genera js/data/bandiere.js: le bandiere delle nazioni del gioco come piccole
   immagini SVG incorporate, così si vedono anche offline e nelle anteprime.
   Fonte: pacchetto npm country-flag-icons (licenza MIT, bandiere di pubblico dominio).
   Uso:  npm install country-flag-icons  &&  node strumenti/genera-bandiere.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['js/core/base.js', 'js/data/europa1.js', 'js/data/europa2.js', 'js/data/europa3.js', 'js/data/mondo.js'])
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const ids = Object.keys(ctx.G.COUNTRIES).sort();
const dir = path.dirname(require.resolve('country-flag-icons/package.json'));
const versione = require('country-flag-icons/package.json').version;
function dataUri(svg) {
  svg = svg.replace(/"/g, "'").replace(/\s+/g, ' ').replace(/> </g, '><').trim();
  return 'data:image/svg+xml,' + svg.replace(/[\r\n%#()<>?\[\\\]^`{|}]/g, encodeURIComponent);
}
const righe = ids.map(id => {
  const svg = fs.readFileSync(path.join(dir, '3x2', id + '.svg'), 'utf8');
  return '  ' + id + ': ' + JSON.stringify(dataUri(svg));
});
const out = '/* Bandiere delle nazioni del gioco (generato da strumenti/genera-bandiere.js).\n' +
  '   Fonte: country-flag-icons ' + versione + ' (licenza MIT, bandiere di pubblico dominio). */\n' +
  'G.BANDIERE = {\n' + righe.join(',\n') + '\n};\n';
fs.writeFileSync(path.join(root, 'js/data/bandiere.js'), out);
console.log('js/data/bandiere.js:', ids.length, 'bandiere,', Math.round(out.length / 1024), 'KB');
