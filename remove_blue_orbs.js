const fs = require('fs');
const path = require('path');
const dir = 'c:/FundWise/FundWise-main/src/screens';
const targetScreens = [
  'SettingsScreen.tsx',
  'PrivacySecurityScreen.tsx'
];

let changedFiles = [];
for (const file of targetScreens) {
  const filePath = path.join(dir, file);
  if (!fs.existsSync(filePath)) continue;
  
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;
  
  // Remove the Glowing Orbs blocks
  content = content.replace(/\s*\{\/\*\s*Glowing Orbs\s*\*\/\}\s*<View style=\{\{[\s\S]*?backgroundColor:\s*'#3B82F6'[\s\S]*?\}\}\s*\/>\s*<View style=\{\{[\s\S]*?backgroundColor:\s*'#3B82F6'[\s\S]*?\}\}\s*\/>/g, '');

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    changedFiles.push(file);
  }
}
console.log('Removed blue orbs from:', changedFiles);
