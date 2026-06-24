import re

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1 & 2 & 3. Typography and Layout (Top Funds title, subtitle, transparentCard padding)
content = content.replace("fontSize: 16,\n        fontWeight: '700',\n        color: '#FFF',", "fontSize: 22,\n        fontWeight: '800',\n        color: '#FFF',\n        marginBottom: 4,")
content = content.replace("    sectionSubtitle: {\n        fontSize: 13,\n        color: '#FFF',\n        marginBottom: 14,\n    },", "    sectionSubtitle: {\n        fontSize: 14,\n        fontWeight: '500',\n        color: '#FFF',\n        opacity: 0.9,\n        marginBottom: 16,\n    },")

content = content.replace("    transparentCard: {\n        backgroundColor: 'rgba(255, 255, 255, 0.08)',\n        borderRadius: 30,\n        padding: 24,", "    transparentCard: {\n        backgroundColor: 'rgba(255, 255, 255, 0.08)',\n        borderRadius: 30,\n        paddingHorizontal: 20,\n        paddingBottom: 24,\n        paddingTop: 16,")
content = content.replace("    popularSection: {\n        backgroundColor: 'rgba(255, 255, 255, 0.08)',\n        borderRadius: 30,\n        padding: 24,", "    popularSection: {\n        backgroundColor: 'rgba(255, 255, 255, 0.08)',\n        borderRadius: 30,\n        paddingHorizontal: 20,\n        paddingBottom: 24,\n        paddingTop: 16,")

# 4. Filters transparent like funds
content = content.replace("    categoryFilterChipActive: {\n        backgroundColor: COLORS.primary,\n        borderColor: COLORS.primary,\n    },", "    categoryFilterChipActive: {\n        backgroundColor: 'rgba(255, 255, 255, 0.25)',\n        borderColor: '#FFF',\n    },")

# 5. Header in a Top Bar Gradient
header_search = """            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <MaterialCommunityIcons name="arrow-left" size={22} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    {step === 'search' ? 'Add Fund' : 'Invest'}
                </Text>
                <View style={styles.headerSpacer} />
            </View>"""
header_replace = """            {/* Header */}
            <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.topBar}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <MaterialCommunityIcons name="arrow-left" size={22} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    {step === 'search' ? 'Add Fund' : 'Invest'}
                </Text>
                <View style={styles.headerSpacer} />
            </LinearGradient>"""
content = content.replace(header_search, header_replace)

# Add topBar style (replace existing header style)
style_search = """    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 12,
        paddingHorizontal: 20,
    },"""
style_replace = """    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 12,
        paddingHorizontal: 20,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 16,
        paddingHorizontal: 20,
        marginBottom: 16,
    },"""
content = content.replace(style_search, style_replace)

# 6. Decrease Search bar height
content = content.replace("paddingVertical: 12,\n        marginBottom: 12,", "paddingVertical: 8,\n        marginBottom: 12,")

# 7. Increase Search Bar Placeholder/Icon Opacity
content = content.replace('<MaterialCommunityIcons name="magnify" size={22} color={COLORS.textMuted} />', '<MaterialCommunityIcons name="magnify" size={22} color="rgba(255, 255, 255, 0.85)" />')
content = content.replace('placeholderTextColor={COLORS.textMuted}', 'placeholderTextColor="rgba(255, 255, 255, 0.85)"')
content = content.replace('color: COLORS.textMuted', 'color: "rgba(255, 255, 255, 0.85)"')

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied.")
