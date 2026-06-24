import re

path = "c:/FundWise/FundWise-main/src/screens/SettingsScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. header bar
old_header = """    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 15,
        paddingHorizontal: 20,
    },"""
new_header = """    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 15,
        paddingHorizontal: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.2)',
        marginBottom: 10,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },"""
content = content.replace(old_header, new_header)

# 2. sectionHeader
old_sectionHeader = """    sectionHeader: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
        marginBottom: 12,
        marginTop: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },"""
new_sectionHeader = """    sectionHeader: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 16,
        marginTop: 20,
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        textAlign: 'center',
    },"""
content = content.replace(old_sectionHeader, new_sectionHeader)

# 3. danger text
content = content.replace("color: '#E53935'", "color: '#FF6B6B'")
content = content.replace('color="#E53935"', 'color="#FF6B6B"')
content = content.replace("borderColor: '#FFCDD2'", "borderColor: 'rgba(255, 107, 107, 0.4)'")

# 4. version / copyright text
old_version = """    versionText: {
        fontSize: 12,
        color: '#9E9E9E',
        textAlign: 'center',
    },
    copyrightText: {
        fontSize: 11,
        color: '#BDBDBD',
        textAlign: 'center',
        marginTop: 4,
    },"""
new_version = """    versionText: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.7)',
        textAlign: 'center',
    },
    copyrightText: {
        fontSize: 11,
        color: 'rgba(255, 255, 255, 0.5)',
        textAlign: 'center',
        marginTop: 4,
    },"""
content = content.replace(old_version, new_version)

# 5. For the SectionHeader, we don't have a component named SectionHeader? 
# Wait, let's check how SectionHeader is implemented in SettingsScreen.tsx
# In line 675 it is <SectionHeader title="Support" /> 
# But wait, where is SectionHeader defined? 
# I will check if there's a const SectionHeader.

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Theme tweaks applied!")
