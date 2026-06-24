import re

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Round bottom corners of topBar
topbar_search = """    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 16,
        paddingHorizontal: 20,
        marginBottom: 16,
    },"""
topbar_replace = """    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 16,
        paddingHorizontal: 20,
        marginBottom: 16,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },"""
content = content.replace(topbar_search, topbar_replace)

# 2. Center align sectionSubtitle
subtitle_search = """    sectionSubtitle: {
        fontSize: 14,
        fontWeight: '500',
        color: '#FFF',
        opacity: 0.9,
        marginBottom: 16,
    },"""
subtitle_replace = """    sectionSubtitle: {
        fontSize: 14,
        fontWeight: '500',
        color: '#FFF',
        opacity: 0.9,
        marginBottom: 16,
        textAlign: 'center',
    },"""
content = content.replace(subtitle_search, subtitle_replace)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied.")
