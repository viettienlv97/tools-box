import fs from 'fs';
import path from 'path';

const pagesPath = path.resolve('./pages');

console.log('Generating pages...', pagesPath);

const pages = fs
  .readdirSync(pagesPath, { withFileTypes: true })
  .filter((dir) => dir.isDirectory())
  .map((dir) => dir.name);

const outputPath = path.resolve('./public/pages.json');
fs.writeFileSync(outputPath, JSON.stringify(pages, null, 2));

console.log(`Pages generated successfully at ${outputPath}`);
