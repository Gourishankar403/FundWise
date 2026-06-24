import re

path = "c:/FundWise/FundWise-main/src/screens/SettingsScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

replacements = [
    (r'icon="ℹ️"', 'icon="information-circle-outline"'),
    (r'icon="📤"', 'icon="share-outline"'),
    (r'icon="🗑️"', 'icon="trash-outline"'),
    (r'<Text style=\{styles.logoutIcon\}>🚪</Text>', '<Ionicons name="log-out-outline" size={20} color="#E53935" style={{ marginRight: 8, marginTop: 2 }} />')
]

for old, new in replacements:
    content = re.sub(old, new, content)

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Replaced the last few emojis!")
