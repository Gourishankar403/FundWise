import re

path = "c:/FundWise/FundWise-main/src/screens/CalculatorHubScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Replace "Most Popular" heading
old_most_popular = """     <View style={{ alignItems: 'center', marginBottom: 12 }}>
      <Text style={[st.sectionTitle, { marginBottom: 0 }]}>Most Popular</Text>
     </View>"""
new_most_popular = """     <View style={{ alignItems: 'center', marginBottom: 16 }}>
      <View style={st.headingTab}>
       <Text style={st.headingTabText}>Most Popular</Text>
      </View>
     </View>"""
content = content.replace(old_most_popular, new_most_popular)

# 2. Replace "All Calculators" heading
old_all_calculators = """     <Text style={st.allCalcTitle}>All Calculators</Text>"""
new_all_calculators = """     <View style={{ alignItems: 'center', marginBottom: 16 }}>
      <View style={st.headingTab}>
       <Text style={st.headingTabText}>All Calculators</Text>
      </View>
     </View>"""
content = content.replace(old_all_calculators, new_all_calculators)

# 3. Add styles for headingTab and headingTabText
styles_to_add = """ headingTab: { backgroundColor: '#087A53', paddingVertical: 8, paddingHorizontal: 24, borderRadius: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
 headingTabText: { fontSize: 16, fontFamily: 'Inter-Bold', fontWeight: 'bold', color: '#FFF', textTransform: 'uppercase', letterSpacing: 0.5 },
"""
content = content.replace("sectionTitle: {", styles_to_add + " sectionTitle: {")

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Applied green tab headings!")
