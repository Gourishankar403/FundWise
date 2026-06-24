import os

path = "c:/FundWise/FundWise-main/src/screens/CalculatorHubScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. White icons for Most Popular
content = content.replace("<View style={st.featuredIconWrap}>{renderIcon(calc, 32)}</View>", "<View style={st.featuredIconWrap}>{renderIcon(calc, 32, '#FFF')}</View>")

# 2. Remove flame emoji and center the title
flame_code = """<View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
      <View style={[st.flameBadge, { backgroundColor: COLORS.accentSoft }]}><Ionicons name="flame" size={16} color={COLORS.accent} /></View>
      <Text style={[st.sectionTitle, { marginBottom: 0 }]}>Most Popular</Text>
     </View>"""
replacement_code = """<View style={{ alignItems: 'center', marginBottom: 12 }}>
      <Text style={[st.sectionTitle, { marginBottom: 0 }]}>Most Popular</Text>
     </View>"""
content = content.replace(flame_code, replacement_code)
# In case spacing was slightly different
content = content.replace('<View style={[st.flameBadge, { backgroundColor: COLORS.accentSoft }]}><Ionicons name="flame" size={16} color={COLORS.accent} /></View>\n', '')
content = content.replace('<View style={{ flexDirection: \'row\', alignItems: \'center\', marginBottom: 12 }}>', '<View style={{ alignItems: \'center\', marginBottom: 12 }}>')
content = content.replace('<View style={[st.flameBadge', '<!-- removed flame --><View style={[st.flameBadge') # safe fallback if regex fails

# 3. Replace image of finny
content = content.replace("require('../../photos/mascott poses/thinker.png')", "require('../../photos/calculator_icon.png')")

# 4. Increase transparency of top bar
content = content.replace("colors={['#0A6B7A', '#08756D']}", "colors={['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)']}")

# 5. Remove the bar-chart-outline symbol
content = content.replace('<Ionicons name="bar-chart-outline" size={14} color={COLORS.goldLight} />\n', '')
content = content.replace('<Ionicons name="bar-chart-outline" size={14} color={COLORS.goldLight} />', '')

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Applied UI fixes to CalculatorHubScreen.tsx!")
