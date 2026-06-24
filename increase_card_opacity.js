const fs = require('fs');
const path = require('path');
const dir = 'c:/FundWise/FundWise-main/src/screens';

const files = fs.readdirSync(dir);
let changedCount = 0;

for (const file of files) {
  if (!file.endsWith('.tsx')) continue;
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Replace 0.65 opacity with 0.75
  content = content.replace(/rgba\(13,\s*155,\s*106,\s*0\.65\)/g, 'rgba(13, 155, 106, 0.75)');
  
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    changedCount++;
    console.log('Updated:', file);
  }
}

console.log(`Changed ${changedCount} files to increase card opacity to 0.75!`);
