import re

path = "c:/FundWise/FundWise-main/src/screens/CalculatorHubScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# Change COLORS.bgScreen to a slightly more greenish mint color
content = content.replace("backgroundColor: COLORS.bgScreen", "backgroundColor: '#E0F2E9'")

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated background color!")
