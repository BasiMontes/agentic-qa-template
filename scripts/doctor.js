const fs = require('fs');
const path = require('path');

function check(name, condition, details = '') {
  if (condition) {
    console.log(`✅ ${name}${details ? ` (${details})` : ''}`);
    return true;
  } else {
    console.log(`❌ ${name}${details ? ` - ${details}` : ''}`);
    return false;
  }
}

function runDoctor() {
  let success = true;

  // Node version check >= 20
  const nodeVersion = process.version;
  const majorVersion = parseInt(nodeVersion.replace('v', '').split('.')[0], 10);
  success = check('Node >= 20', majorVersion >= 20, `current ${nodeVersion}`) && success;

  // Bun check
  let hasBun = false;
  try {
    const { execSync } = require('child_process');
    execSync('bun --version', { stdio: 'ignore' });
    hasBun = true;
  } catch (e) {
    hasBun = false;
  }
  success = check('Bun installed', hasBun) && success;

  // Files existence
  const requiredFiles = [
    '.agents/project.yaml',
    'AGENTS.md',
    'opencode.jsonc',
    'package.json',
    '.env',
    'node_modules'
  ];

  for (const file of requiredFiles) {
    const exists = fs.existsSync(path.join(process.cwd(), file));
    success = check(`File/Dir: ${file}`, exists) && success;
  }

  if (!success) {
    process.exit(1);
  } else {
    console.log('\nAll health checks passed successfully!');
    process.exit(0);
  }
}

runDoctor();
