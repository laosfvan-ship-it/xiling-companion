import fs from 'node:fs';
import vm from 'node:vm';
const seed = vm.runInNewContext(fs.readFileSync('dist/seed.js', 'utf8') + ';seed');
const gateway = fs.readFileSync('server/gateway.mjs', 'utf8');
fs.mkdirSync('.netlify-build', { recursive: true });
fs.writeFileSync('.netlify-build/gateway.mjs', `const POIS=${JSON.stringify(seed.poi_spots)};\nconst ASSETS={};\n${gateway}`);
console.log(`Prepared Netlify API with ${seed.poi_spots.length} points.`);
