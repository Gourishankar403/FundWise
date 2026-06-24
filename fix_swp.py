import re

path = "c:/FundWise/FundWise-main/src/screens/SWPCalculatorScreen.tsx"

with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# Add Ionicons
content = content.replace(
    '<Text style={styles.cardIcon}></Text><Text style={styles.cardTitle}>Monthly Withdrawal</Text>',
    '<Text style={styles.cardIcon}><Ionicons name="card-outline" size={18} color="#FFF" /></Text><Text style={styles.cardTitle}>Monthly Withdrawal</Text>'
)

content = content.replace(
    '<Text style={styles.perpetualIcon}></Text>',
    '<Text style={styles.perpetualIcon}><Ionicons name="infinite-outline" size={48} color="#FFF" /></Text>'
)

# Make slider labels larger
content = content.replace(
    "sliderLabel: { fontSize: 12, color: '#FFF' }",
    "sliderLabel: { fontSize: 15, color: '#FFF', fontWeight: 'bold' }"
)

# Ensure no duplicate Ionicons import just in case
if "import { Ionicons } from '@expo/vector-icons'" not in content and "import Ionicons from" not in content:
    content = content.replace("import {", "import { Ionicons } from '@expo/vector-icons';\nimport {", 1)

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("SWPCalculatorScreen polished!")
