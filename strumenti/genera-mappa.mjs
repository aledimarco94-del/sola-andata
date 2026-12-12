import fs from 'fs';
import * as topojson from 'topojson-client';
import * as simp from 'topojson-simplify';
import { geoMercator, geoPath, geoCentroid } from 'd3-geo';
const NAME2ISO = {'Italy':'IT','France':'FR','Spain':'ES','Portugal':'PT','United Kingdom':'GB','Ireland':'IE','Germany':'DE','Austria':'AT','Switzerland':'CH','Netherlands':'NL','Belgium':'BE','Luxembourg':'LU','Denmark':'DK','Sweden':'SE','Norway':'NO','Finland':'FI','Iceland':'IS','Estonia':'EE','Latvia':'LV','Lithuania':'LT','Poland':'PL','Czechia':'CZ','Slovakia':'SK','Hungary':'HU','Slovenia':'SI','Croatia':'HR','Greece':'GR','Malta':'MT','Cyprus':'CY','Romania':'RO','Bulgaria':'BG','Serbia':'RS','Bosnia and Herz.':'BA','Montenegro':'ME','Albania':'AL','Macedonia':'MK','Moldova':'MD','Japan':'JP','South Korea':'KR','China':'CN','India':'IN','Thailand':'TH','Morocco':'MA','Egypt':'EG','Kenya':'KE','South Africa':'ZA','Senegal':'SN','United States of America':'US','Canada':'CA','Mexico':'MX','Costa Rica':'CR','Argentina':'AR','Brazil':'BR','Peru':'PE','Colombia':'CO','Chile':'CL','Australia':'AU','New Zealand':'NZ','Fiji':'FJ'};
const W = 2000, s = W/(2*Math.PI);
const yOf = lat => -s*Math.log(Math.tan(Math.PI/4 + lat*Math.PI/360));
const ty = -yOf(84);
const H = Math.round(yOf(-58)+ty);
const proj = geoMercator().scale(s).translate([W/2, ty]).precision(0.3);
const raw = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
function feats(minW){ let t = simp.presimplify(raw); t = simp.simplify(t, minW); return topojson.feature(t, t.objects.countries).features; }
const fine = feats(0.03), coarse = feats(0.15);
const path = geoPath(proj).digits(1);
const out = {}; const bg = [];
for (let i=0;i<fine.length;i++){
  const f0 = fine[i]; if (f0.properties.name==='Antarctica') continue;
  const [lon,lat] = geoCentroid(f0);
  const isEU = lon>-30 && lon<50 && lat>33 && lat<75;
  const f = isEU ? f0 : coarse[i];
  const d = path(f); if (!d) continue;
  const iso = NAME2ISO[f.properties.name];
  if (iso) out[iso]=d; else bg.push(d);
}
const js = `// Generato da world-atlas (Natural Earth 1:50m, semplificato). Proiezione di Mercatore.\nwindow.G = window.G || {};\nG.MAPDATA = ${JSON.stringify({W, H, s:+s.toFixed(5), ty:+ty.toFixed(3), countries: out, bg: bg.join('')})};\n`;
fs.mkdirSync(new URL('../js/data', import.meta.url).pathname, {recursive:true});
fs.writeFileSync(new URL('../js/data/mapdata.js', import.meta.url).pathname, js);
console.log('written', js.length, 'bytes; countries', Object.keys(out).length, 'H', H);
