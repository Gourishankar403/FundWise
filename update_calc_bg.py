import os
import re

folder = r"C:\FundWise\FundWise-main\src\screens"
files = [f for f in os.listdir(folder) if "Calculator" in f and f.endswith(".tsx")]
files.append("GoalPlannerScreen.tsx")

for filename in files:
    if "CalculatorHubScreen" in filename: continue
    path = os.path.join(folder, filename)
    if not os.path.exists(path): continue
    
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Update from whatever hex it is to the lighter greenish white
    content = re.sub(r"container:\s*\{\s*flex:\s*1,\s*backgroundColor:\s*'#[0-9A-Fa-f]{6}'", r"container: { flex: 1, backgroundColor: '#F0F7F4'", content)
    
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

print("Calculators background updated to F0F7F4")
