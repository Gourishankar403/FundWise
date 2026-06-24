import os

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Replace AMC_LOGOS array
logo_snippet = """const AMC_LOGOS: Record<string, any> = {
    'SBI': require('../../photos/amc_logos/sbi.png'),
    'Axis': require('../../photos/amc_logos/axis.png'),
    'HDFC': require('../../photos/amc_logos/hdfc.png'),
    'ICICI': require('../../photos/amc_logos/icici.png'),
    'Nippon India': require('../../photos/amc_logos/nippon.png'),
    'Aditya Birla': require('../../photos/amc_logos/abs1.png'),
    'Mirae Asset': require('../../photos/amc_logos/mirae.png'),
    'Tata': require('../../photos/amc_logos/tata.png'),
};"""

if "const AMC_LOGOS" not in content:
    content = content.replace("const getCategoryIcon = (category?: string): string => {", f"{logo_snippet}\n\nconst getCategoryIcon = (category?: string): string => {{")

# Replace FundIconCircle in FundCard
fund_card_icon_search = """<View style={[styles.fundIconCircle, { backgroundColor: hasNavData ? COLORS.accentGreen : '#F3F4F6' }]}>
                        <Text style={{ fontSize: 13, fontWeight: '800', color: hasNavData ? COLORS.primary : COLORS.textMuted }}>
                            {getAmcAbbreviation(fund.schemeName)}
                        </Text>
                    </View>"""
fund_card_icon_replace = """<View style={[styles.fundIconCircle, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
                        {AMC_LOGOS[getAmcName(fund.schemeName)] ? (
                            <Image source={AMC_LOGOS[getAmcName(fund.schemeName)]} style={{ width: 28, height: 28, resizeMode: 'contain' }} />
                        ) : (
                            <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFF' }}>
                                {getAmcAbbreviation(fund.schemeName)}
                            </Text>
                        )}
                    </View>"""
content = content.replace(fund_card_icon_search, fund_card_icon_replace)

# Replace FundIconCircle in selectedFundCard
selected_fund_icon_search = """<View style={styles.selectedFundIconCircle}>
                          <Text style={{ fontSize: 18, fontWeight: '800', color: COLORS.primary }}>
                              {getAmcAbbreviation(selectedFund?.schemeName)}
                          </Text>
                      </View>"""
selected_fund_icon_replace = """<View style={[styles.selectedFundIconCircle, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
                          {AMC_LOGOS[getAmcName(selectedFund?.schemeName)] ? (
                              <Image source={AMC_LOGOS[getAmcName(selectedFund?.schemeName)]} style={{ width: 36, height: 36, resizeMode: 'contain' }} />
                          ) : (
                              <Text style={{ fontSize: 18, fontWeight: '800', color: '#FFF' }}>
                                  {getAmcAbbreviation(selectedFund?.schemeName)}
                              </Text>
                          )}
                      </View>"""
content = content.replace(selected_fund_icon_search, selected_fund_icon_replace)

# Replace Header and Container Background
header_search = """<SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <MaterialCommunityIcons name="arrow-left" size={22} color={COLORS.dark} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    {step === 'search' ? 'Add Fund' : 'Invest'}
                </Text>
                <View style={styles.headerSpacer} />
            </View>"""

header_replace = """<SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#0B8B70" />

            {/* Glowing Orbs */}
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
            }} />

            {/* Header */}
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
content = content.replace(header_search, header_replace)

# Update StyleSheet colors to glassmorphism
replacements = [
    ("backgroundColor: COLORS.background,", "backgroundColor: '#0B8B70',"),
    ("color: COLORS.primary", "color: '#FFF'"),
    ("color: COLORS.textMuted", "color: 'rgba(255, 255, 255, 0.6)'"),
    ("color: COLORS.textPrimary", "color: '#FFF'"),
    ("color: COLORS.textSecondary", "color: 'rgba(255, 255, 255, 0.8)'"),
    ("color: COLORS.dark", "color: '#FFF'"),
    ("backgroundColor: '#F3F4F6'", "backgroundColor: 'rgba(255, 255, 255, 0.15)'"),
    ("backgroundColor: COLORS.card,", "backgroundColor: 'rgba(255, 255, 255, 0.15)',\n        borderWidth: 1.5,\n        borderColor: 'rgba(255, 255, 255, 0.4)',"),
    ("backgroundColor: '#FFFFFF',", "backgroundColor: 'rgba(255, 255, 255, 0.15)',\n        borderWidth: 1.5,\n        borderColor: 'rgba(255, 255, 255, 0.4)',"),
]

for src, dst in replacements:
    content = content.replace(src, dst)

# Make backButton translucent
content = content.replace("backgroundColor: '#F3F4F6', // fallback", "backgroundColor: 'rgba(255, 255, 255, 0.2)', // fallback")

if "import { Image" not in content:
    content = content.replace("import { View,", "import { View, Image,")

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Done updating theme!")