import re

with open("c:/FundWise/FundWise-main/src/screens/CalculatorScreen.tsx", "r", encoding="utf-8") as f: content = f.read()

content = re.sub(r"(?m)^\s*shadowRadius:\s*\d+,\s*\r?\n\s*\},?", "},", content)
content = re.sub(r"(?m)^\s*shadowOpacity:\s*[\d\.]+,\s*\r?\n\s*\},?", "},", content)

with open("c:/FundWise/FundWise-main/src/screens/CalculatorScreen.tsx", "w", encoding="utf-8") as f: f.write(content)
print("Done")
