import glob
import re
import os

files = glob.glob("c:/FundWise/FundWise-main/src/screens/*Calculator*.tsx")
files.append("c:/FundWise/FundWise-main/src/screens/GoalPlannerScreen.tsx")

for path in files:
    if not os.path.exists(path): continue
    if "CalculatorHubScreen.tsx" in path or "CalculatorScreen.tsx" in path:
        continue
    
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    
    original = content
    
    # 1. Update container background
    content = content.replace("backgroundColor: '#08756D'", "backgroundColor: '#E0F2E9'")
    content = content.replace("backgroundColor: COLORS.primaryDark", "backgroundColor: '#E0F2E9'")

    # 2. Update all 0.08 alpha white backgrounds to solid #0D9B6A (vibrant green)
    content = content.replace("backgroundColor: 'rgba(255, 255, 255, 0.08)'", "backgroundColor: '#0D9B6A'")
    content = content.replace('backgroundColor: "rgba(255, 255, 255, 0.08)"', "backgroundColor: '#0D9B6A'")

    # 3. Ensure headerCard has a solid green background
    if "headerCard: {" in content and "backgroundColor: '#0D9B6A'" not in content:
        content = content.replace("headerCard: {", "headerCard: { backgroundColor: '#0D9B6A',")

    # 4. If any screen uses SafeAreaView and StatusBar, ensure the StatusBar matches
    content = content.replace('backgroundColor="#08756D"', 'backgroundColor="#E0F2E9" barStyle="dark-content"')

    if content != original:
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated {os.path.basename(path)}")
    else:
        print(f"No changes needed for {os.path.basename(path)}")

print("Batch update complete!")
