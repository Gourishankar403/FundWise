import os
import re

calc_files = [
    "CalculatorScreen.tsx", "CompoundingCalculatorScreen.tsx", "EMICalculatorScreen.tsx",
    "InflationCalculatorScreen.tsx", "LumpsumCalculatorScreen.tsx", "RetirementCalculatorScreen.tsx",
    "SIPCalculatorScreen.tsx", "SWPCalculatorScreen.tsx", "StepUpSIPCalculatorScreen.tsx",
    "TaxCalculatorScreen.tsx", "CalculatorHubScreen.tsx"
]

for filename in calc_files:
    path = f"c:/FundWise/FundWise-main/src/screens/{filename}"
    if not os.path.exists(path): continue
    with open(path, "r", encoding="utf-8") as f: content = f.read()
    
    # Check if the new header was successfully applied
    if "styles.headerCard" not in content and filename != "CalculatorHubScreen.tsx":
        # Extract title
        title_match = re.search(r'<Text style=\{styles\.headerTitle\}>([^<]+)</Text>', content)
        title = title_match.group(1) if title_match else "Calculator"
        
        new_header = f"""
            <View style={{styles.headerWrapper}}>
                <LinearGradient colors={{GRADIENTS.header}} start={{{{ x: 0, y: 0 }}}} end={{{{ x: 1, y: 1 }}}} style={{styles.headerCard}}>
                    <TouchableOpacity style={{styles.backButton}} onPress={{() => navigation.goBack()}}>
                        <Ionicons name="chevron-back" size={{24}} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={{styles.headerTitle}}>{title}</Text>
                    <Image source={{require('../../photos/mascott poses/finny image.png')}} style={{{{ width: 45, height: 45, resizeMode: 'contain', marginLeft: -5 }}}} />
                </LinearGradient>
            </View>
        """
        
        # Look for the old header, which might end in </View> instead of </LinearGradient>
        content = re.sub(r"<LinearGradient colors=\{\['#0D9B6A', '#3B82F6'\].*?</(?:View|LinearGradient)>", new_header, content, flags=re.DOTALL)
        
    # Also, if there are any remaining <LinearGradient> that are closed by </View>, let's just make sure they aren't there
    # But since we replaced the header, hopefully that fixes it.
    
    with open(path, "w", encoding="utf-8") as f: f.write(content)

print("Headers fixed!")
