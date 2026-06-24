import os
import re

folder = r"C:\FundWise\FundWise-main\src\screens"
files = [f for f in os.listdir(folder) if "Calculator" in f and f.endswith(".tsx")]
files.append("GoalPlannerScreen.tsx")

for filename in files:
    if "CalculatorHubScreen" in filename or filename == "CalculatorScreen.tsx":
        continue
    
    path = os.path.join(folder, filename)
    if not os.path.exists(path): continue
    
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    
    original = content
    
    # 1. Make inputsWrapper transparent so the background shows through
    content = re.sub(r"inputsWrapper:\s*\{\s*backgroundColor:\s*'#0D9B6A'(.*?)borderWidth:\s*1\.5,\s*borderColor:\s*'rgba\(255, 255, 255, 0\.2\)'\s*\}",
                     r"inputsWrapper: { backgroundColor: 'transparent'\1 }", content, flags=re.DOTALL)
    
    # 2. Make individual cards solid green instead of translucent
    content = re.sub(r"card:\s*\{\s*backgroundColor:\s*'rgba\(255, 255, 255, 0\.15\)'(.*?)borderWidth:\s*1\.5,\s*borderColor:\s*'rgba\(255, 255, 255, 0\.4\)'\s*\}",
                     r"card: { backgroundColor: '#0D9B6A'\1 shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }", content, flags=re.DOTALL)
                     
    # Also fix resultsCard which might still have borders
    content = re.sub(r"resultsCard:\s*\{\s*backgroundColor:\s*'#0D9B6A',\s*borderWidth:\s*2,\s*borderColor:\s*'rgba\(255, 255, 255, 0\.3\)'\s*\}",
                     r"resultsCard: { backgroundColor: '#0D9B6A', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }", content)

    # 3. For any other '#0D9B6A' containers with borders, remove the borders so they look like solid cards
    content = re.sub(r"backgroundColor:\s*'#0D9B6A',\s*borderWidth:\s*1\.5,\s*borderColor:\s*'rgba\(255, 255, 255, 0\.3\)'",
                     r"backgroundColor: '#0D9B6A'", content)

    # Ensure background is indeed #E0F2E9
    content = content.replace("backgroundColor: '#08756D'", "backgroundColor: '#E0F2E9'")

    if content != original:
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Fixed {filename}")
    else:
        print(f"No changes needed for {filename}")

print("Fix complete!")
