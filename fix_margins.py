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
    
    # Add marginHorizontal to resultsCard
    content = re.sub(r"resultsCard:\s*\{\s*backgroundColor:\s*'#0D9B6A',\s*shadowColor:",
                     r"resultsCard: { marginHorizontal: 16, borderRadius: 16, padding: 20, backgroundColor: '#0D9B6A', shadowColor:", content)
    
    # SWP Calculator specific fixes
    if "SWPCalculator" in filename:
        # Mascot bigger
        content = re.sub(r"mascot:\s*\{\s*width:\s*50,\s*height:\s*50\s*\}",
                         r"mascot: { width: 85, height: 85, marginTop: -20, marginRight: -10 }", content)
        
        # Perpetual text bolder/larger
        content = re.sub(r"perpetualTitle:\s*\{\s*fontSize:\s*24,",
                         r"perpetualTitle: { fontSize: 28,", content)
        content = re.sub(r"perpetualText:\s*\{\s*fontSize:\s*14,\s*color:\s*'#FFF',\s*textAlign:\s*'center'\s*\}",
                         r"perpetualText: { fontSize: 16, color: '#FFF', textAlign: 'center', fontWeight: 'bold' }", content)
                         
        # Result Title bolder/larger
        content = re.sub(r"resultTitle:\s*\{\s*fontSize:\s*18,",
                         r"resultTitle: { fontSize: 22,", content)

        # Make the duration values and labels more visible/bolder
        content = re.sub(r"durationLabel:\s*\{\s*fontSize:\s*14,\s*color:\s*'#FFF',\s*marginBottom:\s*4\s*\}",
                         r"durationLabel: { fontSize: 16, color: '#FFF', marginBottom: 4, fontWeight: 'bold' }", content)
        content = re.sub(r"durationValue:\s*\{\s*fontSize:\s*24,",
                         r"durationValue: { fontSize: 28,", content)
                         
        # Make the statLabel bolder
        content = re.sub(r"statLabel:\s*\{\s*fontSize:\s*12,\s*color:\s*'#FFF',\s*marginBottom:\s*4\s*\}",
                         r"statLabel: { fontSize: 14, color: '#FFF', marginBottom: 4, fontWeight: 'bold' }", content)

    if content != original:
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Fixed margins/text in {filename}")
    else:
        print(f"No changes for {filename}")

print("Fix complete!")
