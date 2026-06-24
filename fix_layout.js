const fs = require('fs');
const filePath = 'c:/FundWise/FundWise-main/src/screens/CalculatorHubScreen.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add Orbs after StatusBar
content = content.replace(
  '<StatusBar barStyle="dark-content" backgroundColor={COLORS.bgScreen} />',
  `<StatusBar barStyle="dark-content" backgroundColor={COLORS.bgScreen} />
   {/* Glowing Orbs */}
   <View style={{ position: 'absolute', top: -50, right: -100, width: 250, height: 250, borderRadius: 125, backgroundColor: '#3B82F6', opacity: 0.5, transform: [{ scaleX: 1.5 }] }} />
   <View style={{ position: 'absolute', top: '40%', left: -100, width: 250, height: 250, borderRadius: 125, backgroundColor: '#3B82F6', opacity: 0.4 }} />`
);

// 2. Remove headingTab LinearGradient wrappers and replace with simple Text
content = content.replace(
  /<LinearGradient colors={GRADIENTS\.header}[^>]*style={st\.headingTab}>\s*<Text style={st\.headingTabText}>Most Popular<\/Text>\s*<\/LinearGradient>/g,
  '<Text style={st.sectionTitle}>Most Popular</Text>'
);

content = content.replace(
  /<LinearGradient colors={GRADIENTS\.header}[^>]*style={st\.headingTab}>\s*<Text style={st\.headingTabText}>All Calculators<\/Text>\s*<\/LinearGradient>/g,
  '<Text style={st.sectionTitle}>All Calculators</Text>'
);

// 3. Remove allCalcGradientBox wrapper but keep the grid
content = content.replace(
  /<LinearGradient colors={tealGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st\.allCalcGradientBox}>\s*(<View style={st\.featuredGrid}>[\s\S]*?<\/View>)\s*<\/LinearGradient>/g,
  '$1'
);

content = content.replace(
  /<LinearGradient colors={tealGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st\.allCalcGradientBox}>\s*(<View style={st\.grid}>[\s\S]*?<\/View>)\s*<\/LinearGradient>/g,
  '$1'
);

// 4. Remove borders from cards to match the smooth look
content = content.replace(/borderWidth:\s*1,\s*borderColor:\s*'rgba\(255,\s*255,\s*255,\s*0\.2\)'/g, 'borderWidth: 0');
content = content.replace(/borderWidth:\s*1,\s*borderColor:\s*'#C0C0C0'/g, 'borderWidth: 0');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed CalculatorHubScreen layout!');
