import re
import os

path = r"C:\FundWise\FundWise-main\src\screens\ProfileScreen.tsx"

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Replace section titles with headingTab
explore_title_match = r"<Text style=\{s\.sectionTitle\}>Explore</Text>"
account_title_match = r"<Text style=\{s\.sectionTitle\}>Account</Text>"

heading_tab_jsx = r"""<View style={{ alignItems: 'center', marginBottom: 16 }}>
            <View style={s.headingTab}>
              <Text style={s.headingTabText}>{0}</Text>
            </View>
          </View>"""

content = re.sub(explore_title_match, heading_tab_jsx.format("Explore"), content)
content = re.sub(account_title_match, heading_tab_jsx.format("Account"), content)

# 2. Update statCard styles: reduce opacity and add silver lining
# Currently: backgroundColor: '#0D9B6A', ...SHADOWS.md,
# New: backgroundColor: 'rgba(13, 155, 106, 0.85)', borderWidth: 1.5, borderColor: '#C0C0C0',
content = re.sub(
    r"backgroundColor:\s*'#0D9B6A'",
    r"backgroundColor: 'rgba(13, 155, 106, 0.85)', borderWidth: 1.5, borderColor: '#C0C0C0'",
    content
)

# 3. Add headingTab styles
style_to_add = r"""
  headingTab: { backgroundColor: '#0D9B6A', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 30, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  headingTabText: { fontSize: 16, fontFamily: 'Inter-Bold', fontWeight: 'bold', color: '#FFF', textTransform: 'uppercase', letterSpacing: 0.5 },
"""
content = re.sub(r"sectionTitle:\s*\{.*?\},", style_to_add, content)

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Profile screen updated!")
