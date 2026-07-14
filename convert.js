const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const files = fs.readdirSync(srcDir);

for (const file of files) {
  if (file.endsWith('.ts') || file.endsWith('.tsx')) {
    let content = fs.readFileSync(path.join(srcDir, file), 'utf-8');
    
    // Remove type imports
    content = content.replace(/import type .*?;?\n/g, '');
    
    // Naive type stripping (it's better to use esbuild)
  }
}
