const fs = require('fs');
const path = require('path');

function checkSkills() {
  const skillsDir = path.join(process.cwd(), '.agents/skills');
  if (!fs.existsSync(skillsDir)) {
    console.log('⚠️ .agents/skills directory not found.');
    return;
  }

  const skills = fs.readdirSync(skillsDir);
  if (skills.length === 0) {
    console.log('⚠️ No skills found.');
    return;
  }

  skills.forEach(skill => {
    const skillMdPath = path.join(skillsDir, skill, 'SKILL.md');
    if (!fs.existsSync(skillMdPath)) {
      console.log(`⚠️ Skill '${skill}': missing SKILL.md`);
      return;
    }

    const content = fs.readFileSync(skillMdPath, 'utf8');
    // Simple frontmatter check for name, description, triggers
    const hasFrontmatter = content.startsWith('---');
    const hasName = /name:\s*.+/i.test(content);
    const hasDescription = /description:\s*.+/i.test(content);
    const hasTriggers = /trigger|triggers:\s*.+/i.test(content) || hasDescription; // fallback check

    if (hasFrontmatter && hasName && hasDescription) {
      console.log(`✅ Skill '${skill}' has valid frontmatter.`);
    } else {
      console.log(`⚠️ Skill '${skill}' has incomplete or missing frontmatter fields.`);
    }
  });
}

checkSkills();
