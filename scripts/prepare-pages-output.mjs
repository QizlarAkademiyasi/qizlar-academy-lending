import fs from 'node:fs';
import path from 'node:path';

const outputDir = path.resolve('.open-next');

function copyFile(from, to) {
  fs.copyFileSync(from, to);
}

function copyDirectoryContents(fromDir, toDir) {
  if (!fs.existsSync(fromDir)) return;

  for (const entry of fs.readdirSync(fromDir, { withFileTypes: true })) {
    const sourcePath = path.join(fromDir, entry.name);
    const targetPath = path.join(toDir, entry.name);

    if (entry.isDirectory()) {
      fs.mkdirSync(targetPath, { recursive: true });
      copyDirectoryContents(sourcePath, targetPath);
      continue;
    }

    if (!fs.existsSync(targetPath)) {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}

const workerPath = path.join(outputDir, 'worker.js');
if (!fs.existsSync(workerPath)) {
  console.error('Missing .open-next/worker.js. Run `npm run build:cf` first.');
  process.exit(1);
}

copyFile(workerPath, path.join(outputDir, '_worker.js'));
copyDirectoryContents(path.join(outputDir, 'assets'), outputDir);

const routesPath = path.join(outputDir, '_routes.json');
if (!fs.existsSync(routesPath)) {
  fs.writeFileSync(
    routesPath,
    `${JSON.stringify(
      {
        version: 1,
        include: ['/*'],
        exclude: [
          '/_next/static/*',
          '/favicon.ico',
          '/apple-icon.png',
          '/icon.png',
          '/manifest.json',
          '/sitemap.xml',
          '/robots.txt',
          '/assets/*',
          '/store-badges/*',
          '/sponsers/*',
          '/.well-known/*',
          '/*.webp',
          '/*.png',
          '/*.jpg',
          '/*.jpeg',
          '/*.svg',
          '/*.css',
          '/*.js',
          '/*.json',
          '/*.xml',
          '/*.txt',
        ],
      },
      null,
      2,
    )}\n`,
  );
}

console.log('Prepared .open-next for Cloudflare Pages deployment.');
