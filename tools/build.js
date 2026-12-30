// Joins the modules into one readable, dependency-free dist/index.html.
import { readFileSync as rd, writeFileSync, mkdirSync } from 'node:fs';
const js = ['config', 'questions', 'engine', 'daily', 'replay', 'art', 'ui'].map(f => `// ---- ${f}.js\n` + rd(`src/${f}.js`, 'utf8').replace(/^import .*$/gm, '').replace(/^export \{.*\};?$/gm, '').replace(/^export /gm, '')).join('\n');
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', rd('src/index.template.html', 'utf8').replace('/*STYLE*/', () => rd('src/style.css', 'utf8')).replace('/*SCRIPT*/', () => js));
writeFileSync('index.html', rd('dist/index.html'));   // GitHub Pages serves this copy from the repository root
const { icon } = await import('../src/art.js');           // the icon uses the same brain as the game
mkdirSync('icons', { recursive: true }); writeFileSync('icons/icon.svg', icon());
console.log('dist/index.html', (rd('dist/index.html').length / 1024).toFixed(0) + ' KB');
