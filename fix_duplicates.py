import os
import re

calc_files = [
    "CompoundingCalculatorScreen.tsx", "InflationCalculatorScreen.tsx", "TaxCalculatorScreen.tsx"
]

for filename in calc_files:
    path = f"c:/FundWise/FundWise-main/src/screens/{filename}"
    if not os.path.exists(path): continue
    with open(path, "r", encoding="utf-8") as f: content = f.read()

    # Replace duplicate borderRadius
    content = content.replace("borderRadius: 12, alignItems: 'center', backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16", "alignItems: 'center', backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16")
    
    with open(path, "w", encoding="utf-8") as f: f.write(content)

print("Fixed duplicate properties!")
