import re

file_path = "c:/FundWise/FundWise-main/src/screens/TrophyRoomScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Header gradient and style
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
        color: '#5B9BD5',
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

# 2. Locked badges transparency
badge_locked_search = """    badgeLocked: {
        opacity: 1,
    },"""
badge_locked_replace = """    badgeLocked: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
    },"""
content = content.replace(badge_locked_search, badge_locked_replace)

text_locked_search = """    textLocked: {
        color: '#7D7D7D',
    },"""
text_locked_replace = """    textLocked: {
        color: '#FFF',
    },"""
content = content.replace(text_locked_search, text_locked_replace)

# Replace `#E0E0E0` with `'rgba(255, 255, 255, 0.1)'` in badgeIconContainer etc
content = content.replace("'#E0E0E0'", "'rgba(255, 255, 255, 0.1)'")

# 3. Certificate text color and duplicate fox
cert_desc_search = """    certificateDescription: {
        fontSize: 13,
        color: '#0F172A',
        textAlign: 'center',
    },"""
cert_desc_replace = """    certificateDescription: {
        fontSize: 13,
        color: '#FFF',
        textAlign: 'center',
    },"""
content = content.replace(cert_desc_search, cert_desc_replace)

content = content.replace("<Text style={styles.logoIcon}>🦊</Text>", "")

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied.")
