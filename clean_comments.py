import re

path = "c:/FundWise/FundWise-main/src/screens/SettingsScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# Remove the broken commented lines
lines = content.split('\n')
new_lines = []
for line in lines:
    if "/* shadowColor:" in line or "/* shadowOffset" in line or "/* shadowOpacity" in line or "/* shadowRadius" in line or "/* elevation" in line:
        continue
    new_lines.append(line)

content = '\n'.join(new_lines)

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixed stray commas from block comments!")
