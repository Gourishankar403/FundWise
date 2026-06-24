const fs = require('fs');
const filePath = 'c:/FundWise/FundWise-main/src/screens/CalculatorHubScreen.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// 1. Remove the blue orbs
content = content.replace(/\s*\{?\/\*\s*Glowing Orbs\s*\*\/\s*\}?\s*<View style=\{\{\s*position:\s*'absolute',\s*top:\s*-50,\s*right:\s*-100,\s*width:\s*250,\s*height:\s*250,\s*borderRadius:\s*125,\s*backgroundColor:\s*'#3B82F6',\s*opacity:\s*0\.5,\s*transform:\s*\[\{\s*scaleX:\s*1\.5\s*\}\]\s*\}\}\s*\/>\s*<View style=\{\{\s*position:\s*'absolute',\s*top:\s*'40%',\s*left:\s*-100,\s*width:\s*250,\s*height:\s*250,\s*borderRadius:\s*125,\s*backgroundColor:\s*'#3B82F6',\s*opacity:\s*0\.4\s*\}\}\s*\/>/g, '');

// 2. Restore the heading tabs for Most Popular and All Calculators
content = content.replace(
  /<Text style=\{st\.sectionTitle\}>Most Popular<\/Text>/g,
  `<View style={{ width: '100%', marginBottom: 16 }}>
      <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.headingTab}>
       <Text style={st.headingTabText}>Most Popular</Text>
      </LinearGradient>
     </View>`
);

content = content.replace(
  /<Text style=\{st\.sectionTitle\}>All Calculators<\/Text>/g,
  `<View style={{ width: '100%', marginBottom: 16 }}>
      <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.headingTab}>
       <Text style={st.headingTabText}>All Calculators</Text>
      </LinearGradient>
     </View>`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Restored gradient tabs and removed blue balls!');
