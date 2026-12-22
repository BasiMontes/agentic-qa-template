const fs = require('fs');
const path = require('path');

function getFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getFiles(filePath, fileList);
    } else if (filePath.endsWith('.md')) {
      fileList.push(filePath);
    }
  });
  return fileList;
}

const targets = [
  ...getFiles('.agents/instructions'),
  ...getFiles('.agents/skills'),
  'AGENTS.md'
].filter(f => fs.existsSync(f));

const variables = new Set();
const regex = /\{\{([A-Z_][A-Z0-9_]*)\}\}/g;

targets.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = regex.exec(content)) !== null) {
    variables.add(match[1]);
  }
});

console.log('Variables encontradas:');
variables.forEach(v => console.log(`- ${v}`));
