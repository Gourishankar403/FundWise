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
    
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    # The issue is leftover fragments from the `header` styles.
    # e.g., `  shadowOpacity: 0.3, shadowRadius: 8 },` or ` shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },`
    # We will remove any line in the stylesheet that starts with `shadow` and ends with `},` or `}` and is clearly broken.
    # Actually, let's just strip out any line that starts with spaces and `shadowOpacity:` or `shadowColor:` 
    # since we don't care about those particular shadow fragments that got left behind at the top of the stylesheet.
    
    lines = content.split('\n')
    new_lines = []
    in_stylesheet = False
    
    for line in lines:
        if "StyleSheet.create" in line:
            in_stylesheet = True
            
        if in_stylesheet:
            # Check for broken fragments. They typically look like:
            # "   shadowOpacity: 0.3, shadowRadius: 8 },"
            # "   elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },"
            if re.match(r'^\s*shadowOpacity:', line) or re.match(r'^\s*shadowColor:', line) or re.match(r'^\s*elevation:', line):
                # skip this line
                continue
            if "shadowOpacity:" in line and line.strip().startswith("shadow"):
                continue
        
        new_lines.append(line)
        
    content = '\n'.join(new_lines)
    
    # Fix any double `},` or similar inline just in case
    content = content.replace("shadowOpacity: 0.3, shadowRadius: 8 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },", "")
    
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)

print("Syntax errors cleaned!")
