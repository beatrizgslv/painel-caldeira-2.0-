const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src_js');
const files = fs.readdirSync(srcDir);

for (const file of files) {
  if (file.endsWith('.js')) {
    const filePath = path.join(srcDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // Add .js to relative imports
    content = content.replace(/from\s+['"](\.[^'"]+)['"]/g, "from '$1.js'");
    content = content.replace(/import\s+['"](\.[^'"]+)['"]/g, "import '$1.js'");
    // Don't add .js.js if it's already there
    content = content.replace(/\.js\.js/g, '.js');
    // .css imports should not have .js
    content = content.replace(/\.css\.js/g, '.css');

    fs.writeFileSync(filePath, content, 'utf-8');
  }
}
