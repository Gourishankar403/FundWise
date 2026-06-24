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
    
    # Fix the trailing `{ ,` issue caused by the previous regex
    content = re.sub(r"\{\s*,", "{ ", content)
    
    with open(path, "w", encoding="utf-8") as f: f.write(content)

print("Empty comma after brace fixed!")
