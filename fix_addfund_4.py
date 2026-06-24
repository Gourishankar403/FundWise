import os

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Update popularSection and create transparentCard style
section_search = """    popularSection: {
        paddingHorizontal: 20,
    },"""
section_replace = """    transparentCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 30,
        padding: 24,
        marginHorizontal: 16,
        marginBottom: 24,
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    popularSection: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 30,
        padding: 24,
        marginHorizontal: 16,
        marginBottom: 24,
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },"""
content = content.replace(section_search, section_replace)

# Apply transparentCard style to search results
search_results_search = """<Animated.View entering={FadeIn}>"""
search_results_replace = """<Animated.View entering={FadeIn} style={styles.transparentCard}>"""
content = content.replace(search_results_search, search_results_replace)

# 2. Revert fundCard to match navRowCard
fund_card_search = """    fundCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1.5,
        borderColor: '#FFF',
        borderRadius: 14,
        padding: 14,"""
fund_card_replace = """    fundCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 24,
        padding: 16,"""
content = content.replace(fund_card_search, fund_card_replace)

# 3. Update icon circle to match navIconGradientWrap
icon_circle_search = """    fundIconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },"""
icon_circle_replace = """    fundIconCircle: {
        width: 46,
        height: 46,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },"""
content = content.replace(icon_circle_search, icon_circle_replace)

image_search = "style={{ width: 44, height: 44, resizeMode: 'cover' }}"
image_replace = "style={{ width: 46, height: 46, resizeMode: 'cover' }}"
content = content.replace(image_search, image_replace)

# 4. Remove section title margins/alignment to look centered like ProfileScreen
section_title_search = """    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#FFF',
        marginLeft: 8,
    },
    sectionSubtitle: {
        fontSize: 13,
        fontWeight: '500',
        color: '#FFF',
        marginBottom: 16,
        marginTop: 4,
    },"""
section_title_replace = """    sectionTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: '#FFF',
        marginBottom: 4,
        textAlign: 'center',
    },
    sectionSubtitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFF',
        marginBottom: 20,
        marginTop: 0,
        textAlign: 'center',
    },"""
content = content.replace(section_title_search, section_title_replace)

# Ensure header layout matches the centered look
header_search = """<View style={styles.sectionHeader}>
                            <MaterialCommunityIcons name="star-outline" size={18} color={COLORS.warning} />
                            <Text style={styles.sectionTitle}>Top Funds</Text>
                        </View>"""
header_replace = """<View style={{alignItems: 'center'}}>
                            <Text style={styles.sectionTitle}>Top Funds</Text>
                        </View>"""
content = content.replace(header_search, header_replace)


with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied.")
