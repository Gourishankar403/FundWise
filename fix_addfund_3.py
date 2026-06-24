import os

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Make all boxes more transparent
content = content.replace("backgroundColor: 'rgba(255, 255, 255, 0.15)',", "backgroundColor: 'rgba(255, 255, 255, 0.05)',")

# Give pure white outline to all boxes
content = content.replace("borderColor: 'rgba(255, 255, 255, 0.4)',", "borderColor: '#FFF',")

# Ensure that gradients and other things aren't broken
# If any text is still low opacity, bump it up
content = content.replace("color: 'rgba(255, 255, 255, 0.6)'", "color: 'rgba(255, 255, 255, 0.8)'")
content = content.replace("color: 'rgba(255, 255, 255, 0.8)'", "color: '#FFF'")

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied globally.")
