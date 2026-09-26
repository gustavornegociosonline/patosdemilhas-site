import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { products } from '../src/data.js';

const root = process.cwd();
const source = join(root, 'src');
const dist = join(root, 'dist');
await mkdir(dist, { recursive: true });
await cp(join(source, 'assets'), join(dist, 'assets'), { recursive: true, force: true });
for (const file of ['app.js', 'data.js', 'styles.css', 'index.html']) {
  await cp(join(source, file), join(dist, file), { force: true });
}
for (const product of products) {
  const directory = join(dist, 'produtos', product.slug);
  await mkdir(directory, { recursive: true });
  await cp(join(source, 'index.html'), join(directory, 'index.html'), { force: true });
}
await mkdir(join(dist, '.openai'), { recursive: true });
await cp(join(root, '.openai', 'hosting.json'), join(dist, '.openai', 'hosting.json'), { force: true });
await writeFile(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n');
const count = (await readFile(join(dist, 'index.html'), 'utf8')).length;
console.log(`Built ${products.length + 1} pages; home HTML ${count} bytes`);
