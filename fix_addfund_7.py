import re

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# We want to remove all lines containing: shadowColor, shadowOffset, shadowOpacity, shadowRadius, elevation
# from AddFundScreen.tsx because they ruin the translucent glassmorphism on Android by casting a shadow INSIDE the component.

lines = content.split('\n')
new_lines = []

for line in lines:
    if "shadowColor" in line or "shadowOffset" in line or "shadowOpacity" in line or "shadowRadius" in line or "elevation:" in line:
        # Just skip these lines
        continue
    new_lines.append(line)

with open(file_path, "w", encoding="utf-8") as f:
    f.write('\n'.join(new_lines))

print("Fixes applied.")
