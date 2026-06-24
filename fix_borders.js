const fs = require('fs');
const path = require('path');
const dir = 'c:/FundWise/FundWise-main/src/screens';
const targetScreens = [
  'SettingsScreen.tsx',
  'TrophyRoomScreen.tsx',
  'CertificateVaultScreen.tsx',
  'PrivacySecurityScreen.tsx',
  'HelpSupportScreen.tsx'
];

let changedFiles = [];
for (const file of targetScreens) {
  const filePath = path.join(dir, file);
  if (!fs.existsSync(filePath)) continue;
  
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;
  
  // Remove borders from cards to match the smooth look
  content = content.replace(/borderWidth:\s*1,\s*borderColor:\s*'rgba\(255,\s*255,\s*255,\s*0\.2\)'/g, 'borderWidth: 0');
  content = content.replace(/borderWidth:\s*1\.5,\s*borderColor:\s*'rgba\(255,\s*255,\s*255,\s*0\.2\)'/g, 'borderWidth: 0');
  content = content.replace(/borderWidth:\s*1,\s*borderColor:\s*'#C0C0C0'/g, 'borderWidth: 0');

  // Add the orbs to the other profile screens if they don't have them!
  // Wait, PrivacySecurityScreen already had them. What about Settings?
  // I won't add orbs to all screens automatically just yet, the user just asked for "the all calcuator page".
  
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    changedFiles.push(file);
  }
}
console.log('Removed borders in:', changedFiles);
