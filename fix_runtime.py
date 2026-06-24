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

    # 1. Navigation missing in CalculatorScreen
    if filename == "CalculatorScreen.tsx":
        if "const navigation = " not in content:
            content = content.replace("export default function CalculatorScreen() {", "import { useNavigation } from '@react-navigation/native';\n\nexport default function CalculatorScreen() {\n const navigation = useNavigation();")

    # 2. Duplicate backButton in StyleSheet
    content = re.sub(r"(backButton:\s*\{[^}]+\}\s*,.*?)(backButton:\s*\{[^}]+\}\s*,)", r"\1", content, flags=re.DOTALL)
    
    # 3. Duplicate headerWrapper in StyleSheet
    content = re.sub(r"(headerWrapper:\s*\{[^}]+\}\s*,.*?)(headerWrapper:\s*\{[^}]+\}\s*,)", r"\1", content, flags=re.DOTALL)
    
    # 4. CalculatorHubScreen duplicates
    if filename == "CalculatorHubScreen.tsx":
        content = content.replace("import { Ionicons } from '@expo/vector-icons';\nimport { Ionicons, MaterialCommunityIcons", "import { Ionicons, MaterialCommunityIcons")
        if "Platform" not in content[:500]:
            content = content.replace("import { View, Text", "import { Platform, View, Text")
        content = content.replace("colors={GRADIENTS.header}", "colors={['#0D9B6A', '#3B82F6']}") # It didn't have GRADIENTS.header available properly or had a duplicate
        content = content.replace("style={styles.header}", "style={styles.headerCard}")

    with open(path, "w", encoding="utf-8") as f: f.write(content)

print("Runtime errors fixed!")
