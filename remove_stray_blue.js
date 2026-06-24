const fs = require('fs');

const trophyFile = 'c:/FundWise/FundWise-main/src/screens/TrophyRoomScreen.tsx';
let trophyContent = fs.readFileSync(trophyFile, 'utf8');

// Remove blue orb
trophyContent = trophyContent.replace(/<View style=\{\[styles\.bgOrbBlue, \{ top: '30%' \}\]\} \/>/g, '');

// Replace blue gradient color
trophyContent = trophyContent.replace(/#0D6F9A/g, '#0D9B6A');

fs.writeFileSync(trophyFile, trophyContent, 'utf8');

const certFile = 'c:/FundWise/FundWise-main/src/screens/CertificateVaultScreen.tsx';
let certContent = fs.readFileSync(certFile, 'utf8');

// Replace blue gradient color
certContent = certContent.replace(/#0D6F9A/g, '#0D9B6A');

fs.writeFileSync(certFile, certContent, 'utf8');

console.log('Removed blue from Trophy Room and Certificate Vault!');
