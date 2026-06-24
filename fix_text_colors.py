import re

path = "c:/FundWise/FundWise-main/src/screens/CalculatorHubScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

content = content.replace("color: COLORS.text", "color: '#1E293B'")
content = content.replace("color: COLORS.textLight", "color: '#64748B'")

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixed text colors!")
