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
    
    # Remove the glowing orbs comment and the blue absolute positioned views that follow it
    # We'll use a regex that matches {/* Glowing Orbs */} and any View tags with absolute positioning right after it
    # Or more simply, delete any View with backgroundColor: '#3B82F6' and position: 'absolute'
    
    content = re.sub(r"\{\/\*\sGlowing Orbs\s\*\/\}.*?(?=<View|<ScrollView)", "", content, flags=re.DOTALL)
    
    # If they don't have the comment, we can specifically target the absolute views
    content = re.sub(r"<View style=\{\{\s*position:\s*'absolute',\s*top:[^>]+backgroundColor:\s*'#3B82F6'[^>]+/>\s*", "", content)
    content = re.sub(r"<View style=\{\{\s*position:\s*'absolute',\s*top:[^>]+backgroundColor:\s*'#0A8862'[^>]+/>\s*", "", content)
    
    # Just in case, let's aggressively remove the specific lines we saw:
    lines = content.split('\n')
    new_lines = []
    skip = False
    for line in lines:
        if "{/* Glowing Orbs */}" in line:
            skip = True
            continue
        if skip and ("position: 'absolute'" in line or "position: \"absolute\"" in line) and "borderRadius: 125" in line:
            continue
        if skip and "<View style=" in line and "position: 'absolute'" not in line:
            # We reached the next real view
            skip = False
        
        # If it's a glowing orb without the comment
        if "position: 'absolute'" in line and "borderRadius: 125" in line and ("#3B82F6" in line or "#0A8862" in line):
            continue
            
        if not skip:
            new_lines.append(line)
            
    content = '\n'.join(new_lines)

    if content != original:
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Removed orbs from {filename}")
    else:
        print(f"No orbs found in {filename}")

print("Orb removal complete!")
