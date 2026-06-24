const fs = require('fs');

// 1. Fix BottomNav inactive colors
const navFile = 'c:/FundWise/FundWise-main/src/components/BottomNav.tsx';
let navContent = fs.readFileSync(navFile, 'utf8');

// Change inactive icon color to COLORS.primary instead of slate
navContent = navContent.replace(
  /const color = isActive \? COLORS\.white : '#1E293B'; \/\/ slate-800.*/g,
  "const color = isActive ? COLORS.white : COLORS.primary; // Make inactive icons dark green"
);

// Change inactive label color to COLORS.primary and add font weight
navContent = navContent.replace(
  /color: '#1E293B', \/\/ slate-800.*/g,
  "color: COLORS.primary, fontWeight: '700',"
);

fs.writeFileSync(navFile, navContent, 'utf8');

// 2. Fix CalculatorHubScreen faded text
const calcFile = 'c:/FundWise/FundWise-main/src/screens/CalculatorHubScreen.tsx';
let calcContent = fs.readFileSync(calcFile, 'utf8');

// Replace any rgba(255,255,255,0.x) with pure #FFF
calcContent = calcContent.replace(/color:\s*'rgba\(255,\s*255,\s*255,\s*0\.[0-9]+\)'/g, "color: '#FFF'");

fs.writeFileSync(calcFile, calcContent, 'utf8');

console.log('Fixed visibility issues in BottomNav and CalculatorHub!');
