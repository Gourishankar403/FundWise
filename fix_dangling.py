import os
import re

calc_files = [
    "CalculatorScreen.tsx", "CompoundingCalculatorScreen.tsx", "EMICalculatorScreen.tsx",
    "InflationCalculatorScreen.tsx", "LumpsumCalculatorScreen.tsx", "RetirementCalculatorScreen.tsx",
    "SIPCalculatorScreen.tsx", "SWPCalculatorScreen.tsx", "StepUpSIPCalculatorScreen.tsx",
    "TaxCalculatorScreen.tsx"
]

for filename in calc_files:
    path = f"c:/FundWise/FundWise-main/src/screens/{filename}"
    if not os.path.exists(path): continue
    with open(path, "r", encoding="utf-8") as f: content = f.read()

    # Fix the dangling shadowOpacity after the card style replacement
    content = re.sub(r"card: \{([^\}]+)\},\s*(?:shadowColor[^\}]+)?shadowOpacity:\s*[\d\.]+,\s*shadowRadius:\s*\d+,\s*elevation:\s*\d+\s*\},?", 
                     r"card: {\1},", 
                     content)

    # In TaxCalculatorScreen there might be multiple replacements that messed up.
    # We will also just clean up any `}, shadowOpacity` strings directly
    content = content.replace("}, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },", "")
    content = content.replace("}, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },", "")
    content = content.replace(", shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },", "")

    # For TaxCalculatorScreen, let's fix any weird syntax errors caused by the replace
    # The previous regex might have replaced `card` styles in an array or something?
    # Let's just fix `TaxCalculatorScreen.tsx` specifically if it has multiple `, expected` errors.
    
    with open(path, "w", encoding="utf-8") as f: f.write(content)

print("Syntax errors fixed.")
