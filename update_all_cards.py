import os
import re
import glob

# 1. Update ProfileScreen
profile_path = r"C:\FundWise\FundWise-main\src\screens\ProfileScreen.tsx"
with open(profile_path, 'r', encoding='utf-8') as f:
    p_content = f.read()

# Replace sectionTitles
explore_jsx = """<View style={{ alignItems: 'center', marginBottom: 16 }}>
            <View style={s.headingTab}>
              <Text style={s.headingTabText}>Explore</Text>
            </View>
          </View>"""

account_jsx = """<View style={{ alignItems: 'center', marginBottom: 16 }}>
            <View style={s.headingTab}>
              <Text style={s.headingTabText}>Account</Text>
            </View>
          </View>"""

p_content = re.sub(r"<Text style=\{s\.sectionTitle\}>Explore</Text>", explore_jsx, p_content)
p_content = re.sub(r"<Text style=\{s\.sectionTitle\}>Account</Text>", account_jsx, p_content)

# Add headingTab styles
style_to_add = r"""
  headingTab: { backgroundColor: '#0D9B6A', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 30, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  headingTabText: { fontSize: 16, fontFamily: 'Inter-Bold', fontWeight: 'bold', color: '#FFF', textTransform: 'uppercase', letterSpacing: 0.5 },
"""
# If sectionTitle style is still there, replace it, otherwise append to navRowCard
p_content = re.sub(r"sectionTitle:\s*\{.*?\},", style_to_add, p_content)
if "headingTab" not in p_content:
    p_content = p_content.replace("navRowCard: {", style_to_add + "\n  navRowCard: {")

# Update backgroundColor #0D9B6A to rgba(13, 155, 106, 0.85) and add silver border
# For statCard and navRowCard in ProfileScreen
p_content = p_content.replace("backgroundColor: '#0D9B6A'", "backgroundColor: 'rgba(13, 155, 106, 0.85)', borderWidth: 1.5, borderColor: '#C0C0C0'")

with open(profile_path, 'w', encoding='utf-8') as f:
    f.write(p_content)


# 2. Update Calculator Screens
calc_files = glob.glob(r"C:\FundWise\FundWise-main\src\screens\*Calculator*.tsx")
calc_files.append(r"C:\FundWise\FundWise-main\src\screens\GoalPlannerScreen.tsx")

for path in calc_files:
    if not os.path.exists(path): continue
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # We want to replace backgroundColor: '#0D9B6A' in card, halfCard, resultsCard etc.
    # But ONLY in the style definitions
    content = content.replace("backgroundColor: '#0D9B6A'", "backgroundColor: 'rgba(13, 155, 106, 0.85)', borderWidth: 1.5, borderColor: '#C0C0C0'")
    
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

print("All screens updated!")
