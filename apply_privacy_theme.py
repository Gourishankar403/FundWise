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
    if not os.path.exists(path):
        continue
        
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    # 1. IMPORTS
    if "FONTS, GRADIENTS, RADIUS" not in content and "FONTS" not in content:
        content = content.replace("import { Ionicons } from '@expo/vector-icons';", "import { Ionicons } from '@expo/vector-icons';\nimport { FONTS, GRADIENTS, RADIUS } from '../lib/theme';")
    
    # Add Image and Platform if missing
    if "Image" not in content and "import { View" in content:
        content = re.sub(r"import \{([^}]+)\} from 'react-native';", lambda m: f"import {{{m.group(1)}{', Image' if 'Image' not in m.group(1) else ''}{', Platform' if 'Platform' not in m.group(1) else ''}}} from 'react-native';", content, count=1)

    # 2. GLOWING ORBS
    orbs = """
            {/* Glowing Orbs */}
            <View style={{ position: 'absolute', top: -50, right: -100, width: 250, height: 250, borderRadius: 125, backgroundColor: '#3B82F6', opacity: 0.5, transform: [{ scaleX: 1.5 }] }} />
            <View style={{ position: 'absolute', top: '40%', left: -100, width: 250, height: 250, borderRadius: 125, backgroundColor: '#3B82F6', opacity: 0.4 }} />
    """
    if "Glowing Orbs" not in content:
        content = content.replace('<StatusBar barStyle="light-content" />', f'<StatusBar barStyle="light-content" />{orbs}')

    # 3. HEADER JSX
    # Extract Title
    title_match = re.search(r'<Text style=\{styles\.headerTitle\}>([^<]+)</Text>', content)
    if title_match:
        title = title_match.group(1)
        
        new_header = f"""
            <View style={{styles.headerWrapper}}>
                <LinearGradient colors={{GRADIENTS.header}} start={{{{ x: 0, y: 0 }}}} end={{{{ x: 1, y: 1 }}}} style={{styles.headerCard}}>
                    <TouchableOpacity style={{styles.backButton}} onPress={{() => navigation.goBack()}}>
                        <Ionicons name="chevron-back" size={{24}} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={{styles.headerTitle}}>{title}</Text>
                    <Image source={{require('../../photos/mascott poses/finny image.png')}} style={{{{ width: 45, height: 45, resizeMode: 'contain', marginLeft: -5 }}}} />
                </LinearGradient>
            </View>
        """
        # Replace the entire old LinearGradient header block
        # Using a regex to match the <LinearGradient ...> ... </LinearGradient> right after the orbs
        content = re.sub(r"<LinearGradient colors=\{\['#0D9B6A', '#3B82F6'\].*?</LinearGradient>", new_header, content, flags=re.DOTALL)

    # 4. STYLESHEET
    if "StyleSheet.create({" in content:
        parts = content.split("StyleSheet.create({")
        logic = parts[0]
        styles = parts[1]
        
        # Replace header styles
        styles = re.sub(r"header:\s*\{[^}]+\},", "", styles)
        styles = re.sub(r"backBtn:\s*\{[^}]+\},", "", styles)
        styles = re.sub(r"backIcon:\s*\{[^}]+\},", "", styles)
        
        # Add new header styles
        new_header_styles = """
    headerWrapper: { paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 10 : 40, paddingBottom: 20 },
    headerCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)' },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255, 255, 255, 0.2)', justifyContent: 'center', alignItems: 'center' },
"""
        styles = new_header_styles + styles

        # Enhance headerTitle
        styles = re.sub(r"headerTitle:\s*\{([^}]+)\}", r"headerTitle: { \1, ...FONTS.h3, fontSize: 20 }", styles)
        
        # Enhance Card styles (from Privacy & Security)
        # backgroundColor: 'rgba(255, 255, 255, 0.15)' -> 'rgba(255, 255, 255, 0.08)'
        styles = styles.replace("backgroundColor: 'rgba(255, 255, 255, 0.15)'", "backgroundColor: 'rgba(255, 255, 255, 0.08)'")
        
        # Replace fonts
        styles = re.sub(r"fontWeight:\s*'bold'", "...FONTS.bodyBold", styles)
        styles = re.sub(r"fontWeight:\s*'600'", "...FONTS.bodySemibold", styles)
        styles = re.sub(r"fontWeight:\s*'700'", "...FONTS.bodyBold", styles)
        
        content = logic + "StyleSheet.create({" + styles

    with open(path, "w", encoding="utf-8") as f:
        f.write(content)

print("Applied Privacy theme to all calculators successfully!")
