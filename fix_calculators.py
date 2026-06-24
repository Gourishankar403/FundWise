import os
import re

hub_file = "c:/FundWise/FundWise-main/src/screens/CalculatorHubScreen.tsx"

with open(hub_file, "r", encoding="utf-8") as f:
    hub_content = f.read()

# Fix CalculatorHubScreen
hub_content = hub_content.replace("['#F0FAF5', '#F0FAF5']", "['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)']")
hub_content = hub_content.replace("renderIcon(calc, 32, '#0F172A')", "renderIcon(calc, 32, '#FFF')")
hub_content = hub_content.replace('color="#0F172A"', 'color="#FFF"')
hub_content = hub_content.replace("color: '#0F172A'", "color: '#FFF'")
hub_content = hub_content.replace("color: '#7D7D7D'", "color: '#E0E0E0'")
hub_content = hub_content.replace("backgroundColor: 'rgba(11, 139, 112, 0.1)'", "backgroundColor: 'rgba(255, 255, 255, 0.2)'")

# Add border to calcCard
hub_content = hub_content.replace(
    "calcCard: { width: '48%' as any, borderRadius: RADIUS.xl, overflow: 'hidden' }",
    "calcCard: { width: '48%' as any, borderRadius: RADIUS.xl, overflow: 'hidden', borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.3)' }"
)

with open(hub_file, "w", encoding="utf-8") as f:
    f.write(hub_content)

calc_files = [
    "CalculatorScreen.tsx", "CompoundingCalculatorScreen.tsx", "EMICalculatorScreen.tsx",
    "InflationCalculatorScreen.tsx", "LumpsumCalculatorScreen.tsx", "RetirementCalculatorScreen.tsx",
    "SIPCalculatorScreen.tsx", "SWPCalculatorScreen.tsx", "StepUpSIPCalculatorScreen.tsx",
    "TaxCalculatorScreen.tsx"
]

for filename in calc_files:
    path = f"c:/FundWise/FundWise-main/src/screens/{filename}"
    if not os.path.exists(path):
        continue
        
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
        
    # Split into logic and styles
    if "StyleSheet.create({" not in content:
        continue
        
    parts = content.split("StyleSheet.create({")
    logic = parts[0]
    styles = parts[1]
    
    # Logic updates
    logic = logic.replace('barStyle="dark-content"', 'barStyle="light-content"')
    logic = logic.replace('color="#1A1A1A"', 'color="#FFF"')
    
    # Styles updates
    styles = re.sub(r"backgroundColor:\s*'#F8F9FA'", "backgroundColor: '#08756D'", styles)
    styles = re.sub(r"backgroundColor:\s*'#2C5F2D'", "backgroundColor: 'transparent'", styles)
    
    # White background -> Glassmorphism
    styles = re.sub(r"backgroundColor:\s*'#FFFFFF'", "backgroundColor: 'rgba(255, 255, 255, 0.15)', borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.3)'", styles)
    styles = re.sub(r"backgroundColor:\s*'#FFF'", "backgroundColor: 'rgba(255, 255, 255, 0.15)', borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.3)'", styles)
    
    # Light gray background -> Less opaque glass
    styles = re.sub(r"backgroundColor:\s*'#F5F5F5'", "backgroundColor: 'rgba(255, 255, 255, 0.1)'", styles)
    
    # Other specific background overrides
    styles = re.sub(r"backgroundColor:\s*'#E8F5E9'", "backgroundColor: 'rgba(255, 255, 255, 0.15)'", styles)
    styles = re.sub(r"borderColor:\s*'#A5D6A7'", "borderColor: 'rgba(255, 255, 255, 0.3)'", styles)
    styles = re.sub(r"backgroundColor:\s*'#FFF9E6'", "backgroundColor: 'rgba(255, 215, 0, 0.1)'", styles)
    
    # Text colors
    styles = re.sub(r"color:\s*'#1A1A1A'", "color: '#FFF'", styles)
    styles = re.sub(r"color:\s*'#7D7D7D'", "color: '#E0E0E0'", styles)
    styles = re.sub(r"color:\s*'#666'", "color: '#E0E0E0'", styles)
    styles = re.sub(r"color:\s*'#9CA3AF'", "color: '#E0E0E0'", styles)
    styles = re.sub(r"color:\s*'#A5D6A7'", "color: '#E0E0E0'", styles)
    
    # Total Box (which had #E64A19 or #2C5F2D depending on the file)
    styles = re.sub(r"backgroundColor:\s*'#E64A19'", "backgroundColor: 'rgba(255, 255, 255, 0.2)'", styles)
    
    # We replaced #FFFFFF and #FFF with glassmorphism, which breaks Buttons.
    # Let's fix primary buttons which might need to be solid white with dark green text
    # Actually, we can just leave buttons as glassmorphism, they look fine as glassy buttons!
    # Or, they had #4CAF50 or #FF5722 which didn't get replaced, so primary buttons will stay green/orange.
    # We replaced #FFF, which was the secondary button background. It is now glassy! That's good.
    
    # Finally, adjust border radius for cards
    styles = re.sub(r"borderRadius:\s*16", "borderRadius: 24", styles)
    styles = re.sub(r"borderRadius:\s*20", "borderRadius: 24", styles)
    
    # Assemble
    new_content = logic + "StyleSheet.create({" + styles
    
    with open(path, "w", encoding="utf-8") as f:
        f.write(new_content)

print("Theme applied to all calculators")
