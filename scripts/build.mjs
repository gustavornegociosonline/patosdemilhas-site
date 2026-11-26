import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { products } from '../src/data.js';

const root = process.cwd();
const source = join(root, 'src');
const dist = join(root, 'dist');
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await mkdir(join(dist, 'assets'), { recursive: true });
const publicAssets = [
  'fundadores-retrato.webp', 'fundadores-mala.webp',
  'fundadores-consultoria.webp', 'fundadores-cafe.webp',
  'fundadores-cidade.webp', 'fundadores-encontro.webp',
  'fundadores-evento.webp', 'fundadores-vinho.webp',
  'nuvens_11zon.webp', 'nuvens-1024x387.webp',
  'container-5-1024x588.webp', 'hero-1-scaled.webp',
  'nuvem-1-1024x506.webp', 'nuvem-1024x635.webp',
  'mascote-patos-de-milhas.webp', 'aeroporto-pexels-kelly.webp',
  'hero-casal-aeroporto.webp',
  'travel-experiencia.webp', 'curso-arte-milhas.webp',
  'curso-all-accor.webp', 'curso-alem-das-milhas.webp',
  'curso-ceu-limite.webp', 'curso-consultoria.webp',
  'curso-gestao-milhas.webp', 'grupo-alerta-emissoes.webp',
  'viagem-snowland-gramado.jpg', 'viagem-louvre-paris.jpeg',
  'viagem-torre-eiffel-paris.jpeg', 'viagem-torre-eiffel-selfie.jpg',
  'viagem-praia.webp',
  'gsap.min.js', 'ScrollTrigger.min.js', 'lenis.min.js',
];
for (const file of publicAssets) {
  await cp(join(source, 'assets', file), join(dist, 'assets', file));
}
for (const file of ['data.js', 'styles.css']) {
  await cp(join(source, file), join(dist, file), { force: true });
}
const app = await readFile(join(source, 'app.js'), 'utf8');
const data = await readFile(join(source, 'data.js'), 'utf8');
const css = await readFile(join(source, 'styles.css'), 'utf8');
const revision = createHash('sha256').update(app).update(data).update(css).digest('hex').slice(0, 10);
await writeFile(join(dist, 'app.js'), app.replace("from './data.js'", `from './data.js?v=${revision}'`));
const html = (await readFile(join(source, 'index.html'), 'utf8'))
  .replace('/styles.css"', `/styles.css?v=${revision}"`)
  .replace('/app.js"', `/app.js?v=${revision}"`);
const homeHtml = html.replace('    <link rel="stylesheet"', '    <link rel="preload" as="image" href="/assets/hero-casal-aeroporto.webp" fetchpriority="high">\n    <link rel="stylesheet"');
await writeFile(join(dist, 'index.html'), homeHtml);
for (const product of products) {
  const directory = join(dist, 'produtos', product.slug);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), html);
}
const clubDirectory = join(dist, 'clube-de-vantagens');
await mkdir(clubDirectory, { recursive: true });
await writeFile(join(clubDirectory, 'index.html'), html);
await mkdir(join(dist, '.openai'), { recursive: true });
await cp(join(root, '.openai', 'hosting.json'), join(dist, '.openai', 'hosting.json'), { force: true });
await writeFile(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n');
const count = homeHtml.length;
console.log(`Built ${products.length + 2} pages; home HTML ${count} bytes`);
