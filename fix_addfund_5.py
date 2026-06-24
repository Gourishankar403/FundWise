import os

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Revert extreme transparent backgrounds & pure white borders back to proper glassmorphism theme
# Replace 0.05 backgrounds with 0.15 (except transparentCard which is 0.08)
content = content.replace("backgroundColor: 'rgba(255, 255, 255, 0.05)',", "backgroundColor: 'rgba(255, 255, 255, 0.15)',")

# Put transparentCard back to 0.08 if it was changed
transparent_card_search = """    transparentCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderRadius: 30,
        padding: 24,"""
transparent_card_replace = """    transparentCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 30,
        padding: 24,"""
content = content.replace(transparent_card_search, transparent_card_replace)

# Same for popularSection which we aliased to transparentCard earlier
popular_section_search = """    popularSection: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderRadius: 30,
        padding: 24,"""
popular_section_replace = """    popularSection: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 30,
        padding: 24,"""
content = content.replace(popular_section_search, popular_section_replace)

# Revert borders back to 0.4 from pure #FFF
content = content.replace("borderColor: '#FFF',", "borderColor: 'rgba(255, 255, 255, 0.4)',")

# 2. Fix Search bar to match the heavily rounded pill theme
search_container_search = """    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        marginHorizontal: 20,
        borderRadius: 14,"""
search_container_replace = """    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        marginHorizontal: 20,
        borderRadius: 24,"""
content = content.replace(search_container_search, search_container_replace)

# 3. Remove the big gradient rectangle from the Header
header_search = """            {/* Header */}
            <View style={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15 }}>
                <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 20,
                    borderRadius: 24,
                    borderWidth: 1.5,
                    borderColor: 'rgba(255, 255, 255, 0.4)',
                }}>
                    <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                        <MaterialCommunityIcons name="arrow-left" size={22} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={[styles.headerTitle, { color: '#FFF' }]}>
                        {step === 'search' ? 'Add Fund' : 'Invest'}
                    </Text>
                    <View style={styles.headerSpacer} />
                </LinearGradient>
            </View>"""
header_replace = """            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <MaterialCommunityIcons name="arrow-left" size={22} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    {step === 'search' ? 'Add Fund' : 'Invest'}
                </Text>
                <View style={styles.headerSpacer} />
            </View>"""
content = content.replace(header_search, header_replace)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied.")
