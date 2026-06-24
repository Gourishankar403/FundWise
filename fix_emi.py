import os
import re

calc_files = [
    "EMICalculatorScreen.tsx", "TaxCalculatorScreen.tsx", "RetirementCalculatorScreen.tsx"
]

for filename in calc_files:
    path = f"c:/FundWise/FundWise-main/src/screens/{filename}"
    if not os.path.exists(path): continue
    with open(path, "r", encoding="utf-8") as f: content = f.read()

    # Remove the border from editable so that styles.card becomes the inner rectangle
    content = re.sub(r"editable:\s*\{([^}]+)\}", 
                     lambda m: "editable: {" + re.sub(r"(?:borderWidth|borderColor|borderRadius|padding|backgroundColor):\s*[^,]+,?", "", m.group(1)) + "}", 
                     content)
    
    # Also boost the editableText / editText size
    content = re.sub(r"editText:\s*\{([^}]+)\}", 
                     r"editText: { fontSize: 36, ...FONTS.headingBold, color: '#FFFFFF', opacity: 1, textShadowColor: 'rgba(255, 255, 255, 0.3)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 }", 
                     content)
    
    # Fix RetirementCalculatorScreen syntax error on line 162
    content = content.replace("headerTitle: {  ...FONTS.bodyMedium, color: '#FFF' , ...FONTS.headingBold, fontSize: 20 }, placeholder: { width: 40 },",
                              "headerTitle: { ...FONTS.headingBold, color: '#FFF', fontSize: 20 }, placeholder: { width: 40 },")

    with open(path, "w", encoding="utf-8") as f: f.write(content)

print("Fixed editable styles and syntax errors!")
