import os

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
    
    # 1. Update container background
    content = content.replace("backgroundColor: '#08756D'", "backgroundColor: '#E0F2E9'")
    content = content.replace("backgroundColor: COLORS.primaryDark", "backgroundColor: '#E0F2E9'")

    # 2. Update all 0.08 alpha white backgrounds to solid #0D9B6A (vibrant green)
    content = content.replace("backgroundColor: 'rgba(255, 255, 255, 0.08)'", "backgroundColor: '#0D9B6A'")
    content = content.replace('backgroundColor: "rgba(255, 255, 255, 0.08)"', "backgroundColor: '#0D9B6A'")

    # 3. Ensure headerCard has a solid green background
    if "headerCard: {" in content and "backgroundColor: '#0D9B6A'" not in content:
        content = content.replace("headerCard: {", "headerCard: { backgroundColor: '#0D9B6A',")

    # 4. Update StatusBar styling
    content = content.replace('backgroundColor="#08756D"', 'backgroundColor="#E0F2E9" barStyle="dark-content"')
    content = content.replace('barStyle="light-content"', 'barStyle="dark-content"')

    if content != original:
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated {filename}")
    else:
        print(f"No changes needed for {filename}")

print("Batch update complete!")
