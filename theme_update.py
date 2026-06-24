import os
import re

profile_path = r"C:\FundWise\FundWise-main\src\screens\ProfileScreen.tsx"
with open(profile_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Remove bgOrbBlue instances
content = re.sub(r"<View style=\{\[s\.bgOrbBlue.*?\]\} />", "", content)

# Update Status bar
content = re.sub(r'<StatusBar barStyle="light-content" backgroundColor=\{COLORS\.primary\} />', r'<StatusBar barStyle="dark-content" />', content)

# Remove header Orbs
content = re.sub(r"<View style=\{\[s\.headerOrb.*?\]\} />", "", content)

# Update padding at the bottom
content = content.replace("<View style={{ height: 40 }} />", "<View style={{ height: 120 }} />")

# Update settings button icon color
content = content.replace('color={COLORS.primaryDark}', 'color="#FFF"')

# Convert LinearGradients in StatCard and NavRow to View
content = re.sub(
    r"<LinearGradient\s*colors=\{GRADIENTS\.header\}\s*start=\{\{ x: 0, y: 0 \}\}\s*end=\{\{ x: 1, y: 1 \}\}\s*style=\{s\.statIconGradientWrap\}\s*>",
    r"<View style={s.statIconGradientWrap}>", content)
content = re.sub(r"</LinearGradient>\s*<Text style=\{s\.statValue\}>", r"</View>\n    <Text style={s.statValue}>", content)

content = re.sub(
    r"<LinearGradient\s*colors=\{GRADIENTS\.header\}\s*start=\{\{ x: 0, y: 0 \}\}\s*end=\{\{ x: 1, y: 1 \}\}\s*style=\{s\.navIconGradientWrap\}\s*>",
    r"<View style={s.navIconGradientWrap}>", content)
content = re.sub(r"</LinearGradient>\s*<View style=\{s\.navRowContent\}>", r"</View>\n    <View style={s.navRowContent}>", content)

# Update styles
content = re.sub(r"container: \{ flex: 1, backgroundColor: '#0B8B70'", r"container: { flex: 1, backgroundColor: '#F0F7F4'", content)

content = re.sub(
    r"settingsBtn: \{\s*width: 40, height: 40, borderRadius: 20,\s*backgroundColor: '#FFF',",
    r"settingsBtn: {\n    width: 40, height: 40, borderRadius: 20,\n    backgroundColor: 'rgba(255,255,255,0.2)',", content)

content = re.sub(
    r"statCard: \{\s*flex: 1,\s*backgroundColor: 'rgba\(255, 255, 255, 0\.15\)',\s*borderRadius: 24,\s*paddingVertical: 18,\s*paddingHorizontal: 12,\s*borderWidth: 1\.5,\s*borderColor: 'rgba\(255, 255, 255, 0\.4\)',\s*\}",
    r"statCard: {\n    flex: 1,\n    backgroundColor: '#0D9B6A',\n    borderRadius: 24,\n    paddingVertical: 18,\n    paddingHorizontal: 12,\n    ...SHADOWS.md,\n  }", content)

content = re.sub(
    r"statIconGradientWrap: \{\s*width: 48, height: 48, borderRadius: 24,\s*justifyContent: 'center', alignItems: 'center',\s*marginBottom: 12,\s*\}",
    r"statIconGradientWrap: {\n    width: 48, height: 48, borderRadius: 24,\n    backgroundColor: 'rgba(255, 255, 255, 0.2)',\n    justifyContent: 'center', alignItems: 'center',\n    marginBottom: 12,\n  }", content)

content = re.sub(
    r"transparentCard: \{\s*backgroundColor: 'rgba\(255, 255, 255, 0\.08\)',\s*borderRadius: RADIUS\.xxl,\s*padding: 24,\s*marginHorizontal: 16,\s*marginBottom: 24,\s*borderWidth: 1\.5,\s*borderColor: 'rgba\(255, 255, 255, 0\.2\)',\s*\}",
    r"transparentCard: {\n    marginHorizontal: 16,\n    marginBottom: 24,\n  }", content)

content = re.sub(r"sectionTitle: \{ fontSize: 26, \.\.\.FONTS\.displayBold, color: '#FFF'", r"sectionTitle: { fontSize: 26, ...FONTS.displayBold, color: '#1E293B'", content)

content = re.sub(
    r"navRowCard: \{\s*flexDirection: 'row',\s*alignItems: 'center',\s*backgroundColor: 'rgba\(255, 255, 255, 0\.15\)',\s*padding: 16,\s*borderRadius: RADIUS\.xl,\s*marginBottom: 12,\s*borderWidth: 1\.5,\s*borderColor: 'rgba\(255, 255, 255, 0\.4\)',\s*\}",
    r"navRowCard: {\n    flexDirection: 'row',\n    alignItems: 'center',\n    backgroundColor: '#0D9B6A',\n    padding: 16,\n    borderRadius: RADIUS.xl,\n    marginBottom: 12,\n    ...SHADOWS.md,\n  }", content)

content = re.sub(
    r"navIconGradientWrap: \{\s*width: 46, height: 46, borderRadius: 16,\s*justifyContent: 'center', alignItems: 'center',\s*marginRight: 16,\s*\}",
    r"navIconGradientWrap: {\n    width: 46, height: 46, borderRadius: 16,\n    backgroundColor: 'rgba(255, 255, 255, 0.2)',\n    justifyContent: 'center', alignItems: 'center',\n    marginRight: 16,\n  }", content)


with open(profile_path, 'w', encoding='utf-8') as f:
    f.write(content)


nav_path = r"C:\FundWise\FundWise-main\src\components\BottomNav.tsx"
with open(nav_path, 'r', encoding='utf-8') as f:
    nav_content = f.read()

nav_content = re.sub(
    r"container: \{\s*backgroundColor: 'transparent',\s*paddingBottom: 12,\s*paddingHorizontal: 16,\s*\}",
    r"container: {\n    position: 'absolute',\n    bottom: 0,\n    left: 0,\n    right: 0,\n    backgroundColor: 'transparent',\n    paddingBottom: 12,\n    paddingHorizontal: 16,\n  }", nav_content)

with open(nav_path, 'w', encoding='utf-8') as f:
    f.write(nav_content)

print("Update complete")
