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

    # 1. Update slider labels to be bolder and more opaque
    content = re.sub(r"sliderLabel:\s*\{([^}]+)\}", 
                     r"sliderLabel: { fontSize: 16, ...FONTS.bodyBold, color: '#FFFFFF', opacity: 1 }", 
                     content)

    # 2. Update styles.card to look like a glassCard (inner rectangle with rounded corners)
    content = re.sub(r"card:\s*\{([^}]+)\}", 
                     r"card: { backgroundColor: 'rgba(255, 255, 255, 0.15)', borderRadius: 16, padding: 20, marginBottom: 16, borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.4)' }", 
                     content)
    
    # 3. Add transparentCard wrapper style
    if "inputsWrapper:" not in content:
        content = re.sub(r"card:\s*\{", 
                         r"inputsWrapper: { backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: 24, padding: 16, marginBottom: 24, borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.2)' },\n  card: {", 
                         content)

    # 4. Wrap all input cards in the inputsWrapper
    # Find the ScrollView and the first <View style={styles.card}>
    if "<View style={styles.inputsWrapper}>" not in content:
        # Replace the first instance of <View style={styles.card}> with the wrapper and the card
        content = re.sub(r"(<ScrollView[^>]*>[\s\n]*)<View style=\{styles\.card\}>", 
                         r"\1<View style={styles.inputsWrapper}>\n        <View style={styles.card}>", 
                         content, count=1)
        
        # Now we need to close the wrapper before the resultsCard or the end of the scrollview.
        # Find the resultsCard or the chart/table card.
        # It usually looks like: <View style={[styles.card, styles.resultsCard]}> OR <View style={styles.card}>\n<Text style={styles.cardTitle}>Year-wise
        content = re.sub(r"(<View style=\{\[styles\.card,\s*styles\.resultsCard\]\}>)", 
                         r"</View>\n\n        \1", 
                         content)
        # If it doesn't have resultsCard but has something else... we'll just try to match the general results wrapper.
        # Let's see if this worked for StepUpSIP.
        if "</View>\n\n        <View style={[styles.card, styles.resultsCard]}>" not in content:
             # Let's find the card that has Investment Summary or Year-wise Growth and insert </View> before it
             content = re.sub(r"(<View style=\{styles\.card\}>\s*<Text style=\{styles\.cardTitle\}>(?:Investment Summary|Year-wise Growth|Repayment Schedule))", 
                              r"</View>\n\n        \1", 
                              content)

    with open(path, "w", encoding="utf-8") as f: f.write(content)

print("Restructured cards into inner and outer wrappers with boosted slider labels!")
