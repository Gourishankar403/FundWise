const fs = require('fs');
const path = require('path');
const dir = 'c:/FundWise/FundWise-main/src/screens';

const targetScreens = [
  'HelpSupportScreen.tsx',
  'PrivacySecurityScreen.tsx',
  'SettingsScreen.tsx',
  'TrophyRoomScreen.tsx',
  'CertificateVaultScreen.tsx',
  'ProfileScreen.tsx'
];

let changedFiles = [];
for (const file of targetScreens) {
  const filePath = path.join(dir, file);
  if (!fs.existsSync(filePath)) continue;
  
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Change #E0E0E0 to #FFF
  content = content.replace(/color:\s*'#E0E0E0'/g, "color: '#FFF'");
  
  // Change transparent white text to solid white (but skip placeholderTextColor)
  content = content.replace(/color:\s*'rgba\(255,\s*255,\s*255,\s*0\.[0-9]+\)'/g, "color: '#FFF'");

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    changedFiles.push(file);
  }
}

console.log('Fixed text visibility in:', changedFiles);
