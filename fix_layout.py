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
    
    # 1. Remove the inner rectangle (border) from editableValueContainer
    # It usually looks like: editableValueContainer: { ..., borderWidth: 1, borderColor: '...', borderRadius: 16, padding: 12 }
    content = re.sub(r"(editableValueContainer:\s*\{[^\}]*)borderWidth:\s*1,\s*borderColor:\s*'[^']+',?\s*(?:borderRadius:\s*\d+,?\s*)?(?:padding:\s*\d+,?\s*)?", r"\1", content)
    
    # Let's just aggressively remove any borderWidth or borderColor or padding from editableValueContainer
    # Since editableValueContainer should just be a transparent wrapper now
    content = re.sub(r"editableValueContainer:\s*\{([^}]+)\}", 
                     lambda m: "editableValueContainer: {" + re.sub(r"(?:borderWidth|borderColor|borderRadius|padding|backgroundColor):\s*[^,]+,?", "", m.group(1)) + "}", 
                     content)

    # 2. Increase the opacity/boldness of the numbers
    # The editableValue text uses: editableValue: { fontSize: 28, ...FONTS.bodyBold, color: '#FFF' }
    # We will change it to fontSize: 32, FONTS.headingBold (or displaySemiBold), and ensure color: '#FFF'
    content = re.sub(r"editableValue:\s*\{([^}]+)\}", 
                     r"editableValue: { fontSize: 36, ...FONTS.headingBold, color: '#FFFFFF', opacity: 1, textShadowColor: 'rgba(255, 255, 255, 0.3)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 }", 
                     content)
    
    # Also increase slider label opacity and size slightly just in case
    content = re.sub(r"sliderLabel:\s*\{([^}]+)\}", 
                     lambda m: "sliderLabel: {" + re.sub(r"fontSize:\s*\d+", "fontSize: 14", m.group(1)).replace("opacity", "ignore") + ", opacity: 1 }", 
                     content)

    # Make the card outer border slightly more prominent so it acts as the primary rectangle
    content = re.sub(r"card:\s*\{([^}]+)borderColor:\s*'rgba\(255, 255, 255, 0\.3\)'", 
                     r"card: {\1borderColor: 'rgba(255, 255, 255, 0.4)'", content)

    with open(path, "w", encoding="utf-8") as f: f.write(content)

print("Inner rectangle removed and numbers boosted!")
