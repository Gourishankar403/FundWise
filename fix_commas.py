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
    
    # Fix the double comma syntax error
    content = re.sub(r",\s*,", ",", content)
    # Be safe: if it's like color: '#FFF',\n , ...FONTS
    content = re.sub(r",(\s*\n\s*),", r",\1", content)
    
    # Let's just do a blanket fix for any double commas inside the file
    while ", ," in content or ",\n," in content or ",\n ," in content or ",\n\r," in content:
        content = content.replace(", ,", ",")
        content = content.replace(",\n,", ",\n")
        content = content.replace(",\n ,", ",\n")
        content = content.replace(", \n,", ",\n")
    
    # One more regex to be absolutely sure about trailing comma before new comma
    content = re.sub(r",\s*,", ",", content)
    
    with open(path, "w", encoding="utf-8") as f: f.write(content)

print("Double commas fixed!")
