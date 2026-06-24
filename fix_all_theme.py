import os
import re

calc_files = [
    "CalculatorScreen.tsx", "CompoundingCalculatorScreen.tsx", "EMICalculatorScreen.tsx",
    "InflationCalculatorScreen.tsx", "LumpsumCalculatorScreen.tsx", "RetirementCalculatorScreen.tsx",
    "SIPCalculatorScreen.tsx", "SWPCalculatorScreen.tsx", "StepUpSIPCalculatorScreen.tsx",
    "TaxCalculatorScreen.tsx", "CalculatorHubScreen.tsx"
]

def remove_emojis(text):
    # Remove any character that is non-ascii except for Rupee symbol '₹'
    # Also keep basic math symbols, quotes, degree if any
    allowed_non_ascii = ['₹', '—', '°', '–', '’', '“', '”']
    
    res = []
    for c in text:
        if ord(c) > 127 and c not in allowed_non_ascii:
            continue
        res.append(c)
    return "".join(res).replace("  ", " ").replace("> ", ">")

for filename in calc_files:
    path = f"c:/FundWise/FundWise-main/src/screens/{filename}"
    if not os.path.exists(path):
        continue
        
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    # 1. Remove Emojis
    content = remove_emojis(content)
    
    # Split to logic and styles if possible
    if "StyleSheet.create({" in content:
        parts = content.split("StyleSheet.create({")
        logic = parts[0]
        styles = parts[1]
        
        # In logic/JSX:
        # Replace inline background colors for bars, etc.
        logic = re.sub(r"backgroundColor:\s*'#[0-9A-Fa-f]{3,6}'", "backgroundColor: '#3B82F6'", logic)
        logic = re.sub(r"minimumTrackTintColor=\"#[^\"]+\"", "minimumTrackTintColor=\"#3B82F6\"", logic)
        logic = re.sub(r"maximumTrackTintColor=\"#[^\"]+\"", "maximumTrackTintColor=\"rgba(255,255,255,0.2)\"", logic)
        logic = re.sub(r"thumbTintColor=\"#[^\"]+\"", "thumbTintColor=\"#FFF\"", logic)
        
        # In styles:
        # Eradicate ALL hardcoded background hex colors
        styles = re.sub(r"backgroundColor:\s*'#[0-9A-Fa-f]{3,6}'", "backgroundColor: 'rgba(255, 255, 255, 0.15)'", styles)
        # Eradicate ALL hardcoded border colors
        styles = re.sub(r"borderColor:\s*'#[0-9A-Fa-f]{3,6}'", "borderColor: 'rgba(255, 255, 255, 0.3)'", styles)
        # Eradicate ALL hardcoded text colors
        styles = re.sub(r"color:\s*'#[0-9A-Fa-f]{3,6}'", "color: '#FFF'", styles)
        
        # Restore the main container which MUST be #08756D
        styles = re.sub(r"container:\s*\{\s*flex:\s*1,\s*backgroundColor:\s*'[^']+'", "container: { flex: 1, backgroundColor: '#08756D'", styles)
        # Restore header to transparent if it was affected
        styles = re.sub(r"header:\s*\{(.*?)backgroundColor:\s*'[^']+'(.*)\}", r"header: {\1backgroundColor: 'transparent'\2}", styles)
        
        content = logic + "StyleSheet.create({" + styles

    with open(path, "w", encoding="utf-8") as f:
        f.write(content)

print("Eradicated all hardcoded colors and emojis")
