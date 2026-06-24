import re

file_path = "c:/FundWise/FundWise-main/src/screens/CertificateVaultScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Header gradient and topBar style
h_search = """            {/* Header */}
            <LinearGradient colors={['#0A6B7A', '#08756D']} style={styles.header}>"""
h_replace = """            {/* Header */}
            <LinearGradient colors={['#0D6F9A', '#0B8B70']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.topBar}>"""
content = content.replace(h_search, h_replace)

styles_header_search = """    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 15,
        paddingHorizontal: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F0FAF5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        fontSize: 28,
        color: '#0F172A',
        fontWeight: 'bold',
        marginTop: -2,
    },"""
styles_header_replace = """    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 15,
        paddingHorizontal: 20,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 20,
        marginBottom: 16,
        marginTop: 10,
        marginHorizontal: 16,
        borderRadius: 30,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        fontSize: 28,
        color: '#FFF',
        marginTop: -4,
    },"""
content = content.replace(styles_header_search, styles_header_replace)

# 2. Locked Cards transparency
card_locked_search = """    cardLocked: {
        opacity: 1,
    },"""
card_locked_replace = """    cardLocked: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
    },"""
content = content.replace(card_locked_search, card_locked_replace)

text_locked_search = """    textLocked: {
        color: '#9E9E9E',
    },"""
text_locked_replace = """    textLocked: {
        color: '#FFF',
    },"""
content = content.replace(text_locked_search, text_locked_replace)

locked_text_search = """    lockedText: {
        fontSize: 10,
        color: '#9E9E9E',
    },"""
locked_text_replace = """    lockedText: {
        fontSize: 10,
        color: '#FFF',
    },"""
content = content.replace(locked_text_search, locked_text_replace)

locked_badge_search = """    lockedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },"""
locked_badge_replace = """    lockedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },"""
content = content.replace(locked_badge_search, locked_badge_replace)

# 3. Apply textLocked to certLogoText dynamically
logo_text_search = """<Text style={styles.certLogoText}>FundWise</Text>"""
logo_text_replace = """<Text style={[styles.certLogoText, locked && styles.textLocked]}>FundWise</Text>"""
content = content.replace(logo_text_search, logo_text_replace)

# 4. Remove duplicate fox
content = content.replace("<Text style={styles.certLogoIcon}>🦊</Text>\n                ", "")

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied.")
