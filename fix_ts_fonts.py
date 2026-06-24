import os
import re

calc_files = [
    "CalculatorScreen.tsx", "CompoundingCalculatorScreen.tsx", "EMICalculatorScreen.tsx",
    "InflationCalculatorScreen.tsx", "LumpsumCalculatorScreen.tsx", "RetirementCalculatorScreen.tsx",
    "SIPCalculatorScreen.tsx", "SWPCalculatorScreen.tsx", "StepUpSIPCalculatorScreen.tsx",
    "TaxCalculatorScreen.tsx", "CalculatorHubScreen.tsx", "VirtualPortfolioScreen.tsx"
]

for filename in calc_files:
    path = f"c:/FundWise/FundWise-main/src/screens/{filename}"
    if not os.path.exists(path): continue
    with open(path, "r", encoding="utf-8") as f: content = f.read()
    
    # Fix FONTS.bodySemibold -> FONTS.bodyMedium
    content = content.replace("FONTS.bodySemibold", "FONTS.bodyMedium")
    
    # Fix ...FONTS.h3 -> ...FONTS.headingBold
    content = content.replace("...FONTS.h3", "...FONTS.headingBold")
    
    # Fix duplicate fontSize in TaxCalculatorScreen 
    # e.g., fontSize: 18, ...FONTS.bodyMedium, color: '#FFF' , ...FONTS.headingBold, fontSize: 20 
    content = re.sub(r"fontSize:\s*\d+([^}]*?)fontSize:\s*20", r"\1fontSize: 20", content)
    
    with open(path, "w", encoding="utf-8") as f: f.write(content)

print("TS type errors fixed!")
