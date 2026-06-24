import os
import re

path = "c:/FundWise/FundWise-main/src/screens/SettingsScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. JSX Injections
# Status Bar
content = content.replace('<StatusBar barStyle="dark-content" />', '<StatusBar barStyle="light-content" />')

# Orbs
if "Glowing Orbs" not in content:
    orbs_jsx = """<StatusBar barStyle="light-content" />
            {/* Glowing Orbs */}
            <View style={{ position: 'absolute', top: -50, right: -100, width: 250, height: 250, borderRadius: 125, backgroundColor: '#3B82F6', opacity: 0.5, transform: [{ scaleX: 1.5 }] }} />
            <View style={{ position: 'absolute', top: '40%', left: -100, width: 250, height: 250, borderRadius: 125, backgroundColor: '#3B82F6', opacity: 0.4 }} />
"""
    content = content.replace('<StatusBar barStyle="light-content" />', orbs_jsx)

# Chevron color
content = content.replace('color="#C4C4C4"', 'color="rgba(255, 255, 255, 0.5)"')
content = content.replace("color: '#5B9BD5'", "color: '#FFF'")

# 2. Stylesheet replacements
# Backgrounds
content = re.sub(r"backgroundColor:\s*'#F0F7FF'", "backgroundColor: '#08756D'", content)

# Cards
content = re.sub(r"backgroundColor:\s*'#FFFFFF'(.*?)(shadowColor.*?elevation:\s*\d+,?)?", r"backgroundColor: 'rgba(255, 255, 255, 0.15)', borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.3)'", content, flags=re.DOTALL)
# The above regex might be too aggressive, let's revert and do specific replacements

# Re-read to start clean on styles
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

content = content.replace('<StatusBar barStyle="dark-content" />', '<StatusBar barStyle="light-content" />')
if "Glowing Orbs" not in content:
    orbs_jsx = """<StatusBar barStyle="light-content" />
            {/* Glowing Orbs */}
            <View style={{ position: 'absolute', top: -50, right: -100, width: 250, height: 250, borderRadius: 125, backgroundColor: '#3B82F6', opacity: 0.5, transform: [{ scaleX: 1.5 }] }} />
            <View style={{ position: 'absolute', top: '40%', left: -100, width: 250, height: 250, borderRadius: 125, backgroundColor: '#3B82F6', opacity: 0.4 }} />
"""
    content = content.replace('<StatusBar barStyle="light-content" />', orbs_jsx)

# Exact style string replacements
replacements = [
    ("backgroundColor: '#F0F7FF'", "backgroundColor: '#08756D'"),
    ("backgroundColor: '#FFFFFF'", "backgroundColor: 'rgba(255, 255, 255, 0.15)'"),
    ("color: '#1A1A1A'", "color: '#FFFFFF'"),
    ("color: '#7D7D7D'", "color: 'rgba(255, 255, 255, 0.7)'"),
    ("color: '#5B9BD5'", "color: '#FFFFFF'"),
    ("backgroundColor: '#F0F0F0'", "backgroundColor: 'rgba(255, 255, 255, 0.2)'"),
    ("backgroundColor: '#F8F9FA'", "backgroundColor: 'rgba(255, 255, 255, 0.1)'"),
    ("borderColor: '#E0E0E0'", "borderColor: 'rgba(255, 255, 255, 0.3)'"),
    ("color: '#C4C4C4'", "color: 'rgba(255, 255, 255, 0.5)'"),
    ("shadowColor: '#000'", "/* shadowColor: '#000' */"),
    ("shadowOffset: { width: 0, height: 2 }", "/* shadowOffset */"),
    ("shadowOpacity: 0.1", "/* shadowOpacity */"),
    ("shadowOpacity: 0.05", "/* shadowOpacity */"),
    ("shadowRadius: 4", "/* shadowRadius */"),
    ("shadowRadius: 8", "/* shadowRadius */"),
    ("elevation: 3", "/* elevation */"),
    ("elevation: 2", "/* elevation */"),
    ("elevation: 5", "/* elevation */"),
    ("backgroundColor: 'rgba(0,0,0,0.5)'", "backgroundColor: 'rgba(0,0,0,0.7)'"),
]

# For the modal content, we want it to be dark solid, not 0.15 transparent because it overlays.
# We will fix modalContent specifically.
for old, new in replacements:
    content = content.replace(old, new)

# Fix modalContent
content = content.replace("modalContent: {\n        backgroundColor: 'rgba(255, 255, 255, 0.15)',", "modalContent: {\n        backgroundColor: '#0A6B7A',\n        borderWidth: 1.5,\n        borderColor: 'rgba(255, 255, 255, 0.3)',")
# Add border to settingsGroup
content = content.replace("settingsGroup: {\n        backgroundColor: 'rgba(255, 255, 255, 0.15)',", "settingsGroup: {\n        backgroundColor: 'rgba(255, 255, 255, 0.15)',\n        borderWidth: 1,\n        borderColor: 'rgba(255, 255, 255, 0.2)',")

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Theme applied successfully!")
