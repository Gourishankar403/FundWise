import re

path = "c:/FundWise/FundWise-main/src/screens/SettingsScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Change red to white
content = content.replace("color: '#FF6B6B'", "color: '#FFFFFF'")
content = content.replace('color="#FF6B6B"', 'color="#FFFFFF"')
content = content.replace("borderColor: 'rgba(255, 107, 107, 0.4)'", "borderColor: 'rgba(255, 255, 255, 0.3)'")
content = content.replace('color="#E53935"', 'color="#FFFFFF"')

# 2. Header Box: Floating pill
old_header = """    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 15,
        paddingHorizontal: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.2)',
        marginBottom: 10,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },"""

new_header = """    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 15,
        paddingHorizontal: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        marginTop: 10,
        marginBottom: 20,
        marginHorizontal: 16,
        borderRadius: 24,
    },"""

if old_header in content:
    content = content.replace(old_header, new_header)
else:
    print("WARNING: Could not find exact header to replace. Let's do it with regex.")
    header_regex = r"header:\s*\{(?:[^{}]*|)*?\},"
    match = re.search(header_regex, content)
    if match:
        content = content.replace(match.group(0), new_header)

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updates applied successfully!")
