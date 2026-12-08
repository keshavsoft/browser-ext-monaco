import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import AdmZip from 'adm-zip';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const manifestPath = path.join(__dirname, 'manifest.json');
const distPath = path.join(__dirname, 'dist');

if (!fs.existsSync(distPath)) {
  console.error('Build the extension UI first: npm run build:extension');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const zip = new AdmZip();
zip.addLocalFile(manifestPath);
zip.addLocalFolder(path.join(__dirname, 'icons'), 'icons');
zip.addLocalFolder(path.join(__dirname, 'src'), 'src');
zip.addLocalFolder(distPath, 'dist');

const zipName = `tag-to-json-monaco-v${manifest.version}.zip`;
const zipPath = path.join(__dirname, zipName);
if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
zip.writeZip(zipPath);
console.log(`Created ${zipPath}`);
