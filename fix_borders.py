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

    # 1. Slider lines: increase opacity of the dragger tracks
    content = content.replace('maximumTrackTintColor="rgba(255,255,255,0.2)"', 'maximumTrackTintColor="rgba(255, 255, 255, 0.6)"')
    # Some files might have different spacing
    content = content.replace('maximumTrackTintColor="rgba(255, 255, 255, 0.2)"', 'maximumTrackTintColor="rgba(255, 255, 255, 0.6)"')

    # 2. Table borders: make them clear, professional, and white/glassy
    content = re.sub(r"borderBottomColor:\s*'(#E5E7EB|#F3F4F6)'", r"borderBottomColor: 'rgba(255, 255, 255, 0.4)'", content)
    content = re.sub(r"borderBottomColor:\s*'rgba\([^)]+\)'", r"borderBottomColor: 'rgba(255, 255, 255, 0.4)'", content) # For any other faint borders
    content = re.sub(r"borderBottomWidth:\s*1([^\.5]?)", r"borderBottomWidth: 1.5\1", content) # Make them slightly thicker if they were 1
    
    # 3. Add a nice glass border around the entire table to look more like a professional grid board
    content = re.sub(r"(yearTable:\s*\{[^\}]+)\}", r"\1, borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.3)', borderRadius: 16, paddingBottom: 8 }", content)
    
    with open(path, "w", encoding="utf-8") as f: f.write(content)

print("Updated borders and slider track opacity!")
