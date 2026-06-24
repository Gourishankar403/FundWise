import os

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Remove blue orbs
orbs_code = """            {/* Glowing Orbs */}
            <View style={{
                position: 'absolute',
                top: -50,
                right: -100,
                width: 250,
                height: 250,
                borderRadius: 125,
                backgroundColor: '#3B82F6',
                opacity: 0.5,
                transform: [{ scaleX: 1.5 }],
            }} />
            <View style={{
                position: 'absolute',
                top: '40%',
                left: -100,
                width: 250,
                height: 250,
                borderRadius: 125,
                backgroundColor: '#3B82F6',
                opacity: 0.4,
            }} />"""
content = content.replace(orbs_code, "")

# 2. Increase image size and set circle background to white
icon_circle_search = "backgroundColor: 'rgba(255, 255, 255, 0.2)'"
content = content.replace(icon_circle_search, "backgroundColor: '#FFF', overflow: 'hidden'")

image_search_1 = "width: 28, height: 28, resizeMode: 'contain'"
content = content.replace(image_search_1, "width: 44, height: 44, resizeMode: 'cover'")

image_search_2 = "width: 36, height: 36, resizeMode: 'contain'"
content = content.replace(image_search_2, "width: 60, height: 60, resizeMode: 'cover'")

# 3. Change arrow icon
arrow_search = """<MaterialCommunityIcons name="chevron-right" size={22} color="rgba(255, 255, 255, 0.6)" />"""
arrow_replace = """<Ionicons name="chevron-forward" size={20} color="#FFF" />"""
content = content.replace(arrow_search, arrow_replace)

arrow_search_fallback = """<MaterialCommunityIcons name="chevron-right" size={22} color={COLORS.textMuted} />"""
content = content.replace(arrow_search_fallback, arrow_replace)

# Make writings more visible
font_weight_search = """fontSize: 14,
        fontWeight: '600',
        color: '#FFF',"""
font_weight_replace = """fontSize: 15,
        fontWeight: '700',
        color: '#FFF',"""
content = content.replace(font_weight_search, font_weight_replace)

# Ensure Ionicons is imported
if "import { Ionicons }" not in content:
    content = content.replace("import { MaterialCommunityIcons } from '@expo/vector-icons';", "import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';")

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)
print("Fixes applied.")
