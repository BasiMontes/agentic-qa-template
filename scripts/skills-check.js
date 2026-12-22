const fs = require('fs');
const path = require('path');

const skillsDir = '.agents/skills';
if (!fs.existsSync(skillsDir)) {
  console.log('No skills directory found.');
  process.exit(0);
}

const skills = fs.readdirSync(skillsDir);
skills.forEach(skill => {
  const skillMd = path.join(skillsDir, skill, 'SKILL.md');
  if (fs.existsSync(skillMd)) {
    const content = fs.readFileSync(skillMd, 'utf8');
    const hasFrontmatter = content.startsWith('---');
    const hasName = content.includes('name:');
    const hasDesc = content.includes('description:');
    const hasTriggers = content.includes('trigger') || content.includes('Triggers');

    if (hasFrontmatter && hasName && hasDesc) {
      console.log(`✅ ${skill} (valid)`);
    } else {
      console.log(`⚠️ ${skill} (missing frontmatter fields)`);
    }
  }
});
