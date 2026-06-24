import os
import re

calc_files = [
    "CalculatorHubScreen.tsx", "CalculatorScreen.tsx", "CompoundingCalculatorScreen.tsx", "EMICalculatorScreen.tsx",
    "InflationCalculatorScreen.tsx", "LumpsumCalculatorScreen.tsx", "RetirementCalculatorScreen.tsx",
    "SIPCalculatorScreen.tsx", "SWPCalculatorScreen.tsx", "StepUpSIPCalculatorScreen.tsx",
    "TaxCalculatorScreen.tsx"
]

for filename in calc_files:
    path = f"c:/FundWise/FundWise-main/src/screens/{filename}"
    if not os.path.exists(path):
        continue
        
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    # Add missing Ionicons import if needed
    if "import { Ionicons }" not in content and "import Ionicons from" not in content:
        content = content.replace("import {", "import { Ionicons } from '@expo/vector-icons';\nimport {", 1)
        
    # Check for duplicate border properties in StyleSheet
    # We will regex out the duplicate properties. For example, if there's two "borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.3)'," followed later by "borderWidth: 2" etc
    
    # Or maybe it's "borderRadius: 24" duplicated?
    # Let's clean up any obvious duplicates. The compiler says 171,237 which means a very long line.
    
    # Instead of complex regex, let's just parse the file and remove trailing duplicates in StyleSheet lines
    lines = content.split('\n')
    for i in range(len(lines)):
        line = lines[i]
        if ":" in line and "{" in line and "}" in line:
            # simple deduplication of properties in a single line
            # properties are usually comma separated.
            # a bit risky, let's just find "borderRadius: 16" and if it's there twice, remove the second
            pass
            
        # Hardcode removing the specific known duplicates caused by my scripts
        # My script 1 did: replaced "#FFF" with "backgroundColor: 'rgba...', borderWidth: 1.5, borderColor: '...'"
        # Then my script 3 did: replaced "backgroundColor: 'rgba(255, 255, 255, 0.1)'" with "backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba...', borderRadius: 16"
        # Oh! If the original had "backgroundColor: 'rgba(255, 255, 255, 0.1)', padding: 12, borderRadius: 12"
        # It became "backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba...', borderRadius: 16, padding: 12, borderRadius: 12"
        # Duplicate borderRadius!
        
        # We need to remove the trailing "borderRadius: 12" or "borderRadius: 24"
        lines[i] = re.sub(r"(borderRadius:\s*16.*?),?\s*borderRadius:\s*\d+", r"\1", lines[i])
        lines[i] = re.sub(r"(borderWidth:\s*1.*?),?\s*borderWidth:\s*\d+(\.\d+)?", r"\1", lines[i])
        lines[i] = re.sub(r"(borderColor:\s*'[^']+'.*?),?\s*borderColor:\s*'[^']+'", r"\1", lines[i])

    content = '\n'.join(lines)
        
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)

print("Fixed Ionicons import and duplicate borderRadius/borderWidth/borderColor properties")
