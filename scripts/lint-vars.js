const fs = require('fs');
const path = require('path');

function walkDir(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      walkDir(filePath, fileList);
    } else if (file.endsWith('.md')) {
      fileList.push(filePath);
    }
  });
  return fileList;
}

function lintVars() {
  const targets = ['.agents/instructions', '.agents/skills', 'AGENTS.md'];
  let filesToCheck = [];

  targets.forEach(target => {
    const fullPath = path.join(process.cwd(), target);
    if (!fs.existsSync(fullPath)) return;
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath, filesToCheck);
    } else if (fullPath.endsWith('.md')) {
      filesToCheck.push(fullPath);
    }
  });

  const varRegex = /\{\{([A-Z_][A-Z0-9_]*)\}\}/g;
  const foundVars = new Set();

  filesToCheck.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    let match;
    while ((match = varRegex.exec(content)) !== null) {
      foundVars.add(match[1]);
    }
  });

  console.log('Variables encontradas en archivos markdown:');
  foundVars.forEach(v => console.log(`- {{${v}}}`);
}

lintVars();
