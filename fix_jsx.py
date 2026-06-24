import os
import re

def fix_screen(path):
    if not os.path.exists(path): return
    with open(path, "r", encoding="utf-8") as f: content = f.read()

    # If it has an extra </View> before resultsCard
    content = content.replace("</View>\n\n        </View>\n\n        <View style={[styles.card, styles.resultsCard]}>", 
                              "</View>\n\n        <View style={[styles.card, styles.resultsCard]}>")

    # If it is missing inputsWrapper right after ScrollView
    if "<View style={styles.inputsWrapper}>" not in content:
        # We need to insert it right after <ScrollView ...>
        # Just find ScrollView... showsVerticalScrollIndicator={false}> and append the wrapper!
        content = re.sub(r"(<ScrollView[^>]*>)", r"\1\n        <View style={styles.inputsWrapper}>", content)

    # For CalculatorScreen, it might not have resultsCard, but it has the syntax error at the bottom!
    # Wait, the syntax error was already fixed by fix_dangling maybe?
    # Let's clean up any weird </View> duplicates
    if "CalculatorScreen.tsx" in path:
         content = content.replace("</View>\n\n        </View>\n\n        <View style={styles.card}>", 
                                   "</View>\n\n        <View style={styles.card}>")
         
    with open(path, "w", encoding="utf-8") as f: f.write(content)

fix_screen("c:/FundWise/FundWise-main/src/screens/RetirementCalculatorScreen.tsx")
fix_screen("c:/FundWise/FundWise-main/src/screens/CalculatorScreen.tsx")

print("Fixed JSX structures")
