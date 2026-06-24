import re

path = "c:/FundWise/FundWise-main/src/screens/SettingsScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

match = re.search(r"const styles = StyleSheet\.create\(\{.*\}\);", content, re.DOTALL)
if match:
    with open("c:/FundWise/FundWise-main/scratch_styles.txt", "w", encoding="utf-8") as f:
        f.write(match.group(0))
    print("Extracted!")
else:
    print("Not found!")
