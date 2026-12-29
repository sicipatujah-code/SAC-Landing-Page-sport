// Copy only browser-facing files into an isolated static deployment directory.
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const files = ['index.html', 'css', 'js', 'assets'];
for (const entry of files) {
  if (!existsSync(join(root, entry))) throw new Error('Missing build input: ' + entry);
}
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const entry of files) {
  cpSync(join(root, entry), join(dist, entry), { recursive: true });
}
console.log('Static website ready in dist/');
