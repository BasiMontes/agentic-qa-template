import { existsSync } from 'fs';
const path = require('path');

const checks = [
  { name: 'Node.js >= 20', test: () => parseInt(process.versions.node.split('.')[0], 10) >= 20 },
  { name: 'Bun installed', test: () => { try { require('child_process').execSync('bun --version'); return true; } catch { return false; } } },
  { name: '.agents/project.yaml', test: () => fs.existsSync(path.join(process.cwd(), '.agents/project.yaml')) },
  { name: 'AGENTS.md', test: () => fs.existsSync(path.join(process.cwd(), 'AGENTS.md')) },
  { name: 'opencode.jsonc', test: () => fs.existsSync(path.join(process.cwd(), 'opencode.jsonc')) || fs.existsSync(path.join(process.cwd(), 'opencode.json')) },
  { name: 'package.json', test: () => fs.existsSync(path.join(process.cwd(), 'package.json')) },
  { name: '.env', test: () => fs.existsSync(path.join(process.cwd(), '.env')) },
  { name: 'node_modules', test: () => fs.existsSync(path.join(process.cwd(), 'node_modules')) },
];

let hasError = false;

checks.forEach(check => {
  const passed = check.test();
  if (passed) {
    console.log(`✅ ${check.name}`);
  } else {
    console.log(`❌ ${check.name}`);
    hasError = true;
  }
});

if (hasError) {
  process.exit(1);
} else {
  process.exit(0);
}
