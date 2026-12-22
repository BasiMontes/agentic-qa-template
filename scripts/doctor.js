import { existsSync } from 'fs';
import { execSync } from 'child_process';
import { join } from 'path';

const ROOT = process.cwd();

function check(name, fn) {
  try {
    const result = fn();
    if (result) {
      console.log(`✅ ${name}`);
      return true;
    } else {
      console.log(`❌ ${name}`);
      return false;
    }
  } catch (e) {
    console.log(`❌ ${name}: ${e.message}`);
    return false;
  }
}

console.log('\n🔍 Agentic QA Template — Health Check\n');

const checks = [
  ['Node.js >= 20', () => parseInt(process.versions.node) >= 20],
  ['Bun instalado', () => {
    try {
      execSync('bun --version', { stdio: 'ignore' });
      return true;
    } catch { return false; }
  }],
  ['.agents/project.yaml existe', () => existsSync(join(ROOT, '.agents/project.yaml'))],
  ['AGENTS.md existe', () => existsSync(join(ROOT, 'AGENTS.md'))],
  ['opencode.jsonc existe', () => existsSync(join(ROOT, 'opencode.jsonc'))],
  ['package.json existe', () => existsSync(join(ROOT, 'package.json'))],
  ['.env existe', () => existsSync(join(ROOT, '.env'))],
  ['node_modules instalado', () => existsSync(join(ROOT, 'node_modules'))],
];

let passed = 0;
checks.forEach(([name, fn]) => {
  if (check(name, fn)) passed++;
});

console.log(`\n${passed}/${checks.length} checks passed\n`);

if (passed < checks.length) {
  console.log('⚠️  Algunos checks fallaron. Revisa la documentación en README.md\n');
  process.exit(1);
} else {
  console.log('✅ Todo listo para trabajar con OpenCode + Groq/Gemini\n');
  process.exit(0);
}
