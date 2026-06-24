import os
import re

calc_files = [
    "CalculatorHubScreen.tsx", "CalculatorScreen.tsx", "CompoundingCalculatorScreen.tsx", "EMICalculatorScreen.tsx",
    "InflationCalculatorScreen.tsx", "LumpsumCalculatorScreen.tsx", "RetirementCalculatorScreen.tsx",
    "SIPCalculatorScreen.tsx", "SWPCalculatorScreen.tsx", "StepUpSIPCalculatorScreen.tsx",
    "TaxCalculatorScreen.tsx"
]

emoji_map = {
    "📚": "<Ionicons name=\"book-outline\" size={18} color=\"#FFF\" /> ",
    "💡": "<Ionicons name=\"bulb-outline\" size={18} color=\"#FFF\" /> ",
    "📈": "<Ionicons name=\"trending-up\" size={18} color=\"#FFF\" /> ",
    "📉": "<Ionicons name=\"trending-down\" size={18} color=\"#FFF\" /> ",
    "💰": "<Ionicons name=\"cash-outline\" size={18} color=\"#FFF\" /> ",
    "⚠️": "<Ionicons name=\"warning-outline\" size={18} color=\"#FFF\" /> ",
    "✅": "<Ionicons name=\"checkmark-circle-outline\" size={18} color=\"#FFF\" /> ",
    "📊": "<Ionicons name=\"bar-chart-outline\" size={18} color=\"#FFF\" /> ",
    "🛡️": "<Ionicons name=\"shield-checkmark-outline\" size={18} color=\"#FFF\" /> ",
    "🎯": "<Ionicons name=\"bullseye\" size={18} color=\"#FFF\" /> ",
    "🌟": "<Ionicons name=\"star-outline\" size={18} color=\"#FFF\" /> ",
    "⚡": "<Ionicons name=\"flash-outline\" size={18} color=\"#FFF\" /> ",
    "🔍": "<Ionicons name=\"search-outline\" size={18} color=\"#FFF\" /> ",
    "🚀": "<Ionicons name=\"rocket-outline\" size={18} color=\"#FFF\" /> "
}

for filename in calc_files:
    path = f"c:/FundWise/FundWise-main/src/screens/{filename}"
    if not os.path.exists(path):
        continue
        
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    # Add LinearGradient import if missing
    if "LinearGradient" not in content and filename != "CalculatorHubScreen.tsx":
        content = content.replace("import {", "import { LinearGradient } from 'expo-linear-gradient';\nimport {", 1)

    # 1. Fix the Header to be a mix of blue and green with rounded corners
    if filename != "CalculatorHubScreen.tsx":
        # Usually it looks like:
        # <View style={styles.header}>
        #   <TouchableOpacity ...
        #   <Text style={styles.headerTitle}>...</Text>
        #   <View style={styles.placeholder} />
        # </View>
        # We will replace <View style={styles.header}> with <LinearGradient ...>
        # and closing </View> with </LinearGradient>
        
        # To do this safely, we find the first <View style={styles.header}> and its closing </View>
        if "<View style={styles.header}>" in content:
            # We replace the opening tag
            content = content.replace("<View style={styles.header}>", "<LinearGradient colors={['#0D9B6A', '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>", 1)
            # Find the corresponding closing tag. Since it's the header, the next </View> that is at the same indentation or just replacing the first one after placeholder.
            # Actually, it's easier to use regex to replace the first </View> after styles.placeholder
            content = re.sub(r"(<View style=\{styles\.placeholder\} />\s*)</View>", r"\1</LinearGradient>", content, count=1)
            
            # Now update the styles.header
            # We want: marginTop: 50, marginHorizontal: 20, borderRadius: 30, padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'
            styles_header_pattern = r"header:\s*\{[^}]+\}"
            new_header_style = "header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 50, marginHorizontal: 20, borderRadius: 30, padding: 20, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }"
            content = re.sub(styles_header_pattern, new_header_style, content)
            
            # Remove padding top 60 or anything from scrollView if it exists, or container.
            # Actually, container usually has flex: 1.
    else:
        # For CalculatorHubScreen.tsx
        # The header is already a LinearGradient or View with styles.header
        if "<View style={st.header}>" in content:
            content = content.replace("<View style={st.header}>", "<LinearGradient colors={['#0D9B6A', '#3B82F6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.header}>")
            content = re.sub(r"(<View style=\{st\.headerContent\}>.*?</View>\s*)</View>", r"\1</LinearGradient>", content, flags=re.DOTALL)
            
        content = re.sub(r"header:\s*\{[^}]+\}", "header: { marginTop: 40, marginHorizontal: 20, paddingTop: 20, paddingBottom: 20, paddingHorizontal: 24, borderRadius: 30, overflow: 'hidden', elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }", content)

    # 2. Replace emojis with Ionicons
    for emoji, icon in emoji_map.items():
        # Emojis inside Text tags: <Text>📚 Something</Text> -> <Text><Ionicons ... /> Something</Text>
        # We can just replace the emoji itself. React Native Text can contain other components like Ionicons?
        # Yes, but Ionicons inside Text might behave weirdly.
        # It's better to replace `>EMOJI ` with `><Ionicons ... /> `
        # Actually, if we just replace the emoji, it becomes JSX.
        # But if the emoji is in a string literal like '📚 For learning', we need to break it out: '{<Ionicons .../>} For learning'
        
        # Let's just do a simple replace in the file, and if it causes syntax errors, we can fix them.
        # In JSX, replacing "📚 For learning" with "<Ionicons name=\"book\" color=\"#FFF\" size={16} /> For learning" works IF it's inside <Text>.
        # But Ionicons is not imported everywhere.
        content = content.replace(emoji, icon)
        
    if "Ionicons" not in content:
         content = content.replace("import {", "import { Ionicons } from '@expo/vector-icons';\nimport {", 1)

    # 3. "no solid rectangles on the inside the card"
    # This means inputs that have backgroundColor: 'rgba(255, 255, 255, 0.1)' might look like solid rectangles if they lack rounded corners or border.
    # We can remove the background color completely and just use a bottom border, or use a very faint glass with fully rounded corners.
    # Let's change input/boxes from 'rgba(255, 255, 255, 0.1)' to 'transparent' and give them a border bottom, OR just increase borderRadius to 16 and keep it faint.
    # User said "no solid rectangles". Let's change 'rgba(255, 255, 255, 0.1)' to 'transparent', and add 'borderWidth: 1, borderColor: "rgba(255, 255, 255, 0.2)", borderRadius: 16'
    
    content = content.replace("backgroundColor: 'rgba(255, 255, 255, 0.1)'", "backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16")
    
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)

print("Headers updated, emojis replaced, and inner solid rectangles removed")
