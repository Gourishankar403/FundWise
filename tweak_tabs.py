import re

path = "c:/FundWise/FundWise-main/src/screens/CalculatorHubScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# Make the green tabs bigger and lighter green
old_tab_style = "headingTab: { backgroundColor: '#087A53', paddingVertical: 8, paddingHorizontal: 24, borderRadius: 24"
new_tab_style = "headingTab: { backgroundColor: '#0D9B6A', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 30"
content = content.replace(old_tab_style, new_tab_style)

# Make the text slightly larger so it balances with the bigger pill? 
# The user just said "the bar has to be a bit more big", so keeping text size 16 is fine, but bumping padding is key.
# I'll just change the tab background color and padding.

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated green tabs to be bigger and lighter!")
