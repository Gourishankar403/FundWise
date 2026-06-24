import re

path = "c:/FundWise/FundWise-main/src/screens/SettingsScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# Replace any lingering emojis by just doing generic string replacements based on the exact line structure.
# Since we know the labels: "Rate Us", "Clear App Cache", "Log Out", let's look for them.

for match in re.finditer(r'<SettingsItem[^>]*label="Rate Us"[^>]*>', content):
    print("Found Rate Us:", match.group(0))

for match in re.finditer(r'<SettingsItem[^>]*label="Clear App Cache"[^>]*>', content):
    print("Found Clear App Cache:", match.group(0))

for match in re.finditer(r'<SettingsItem[^>]*label="Log Out"[^>]*>', content):
    print("Found Log Out:", match.group(0))
