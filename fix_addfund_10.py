import re

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

topbar_search = """    topBar: {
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
topbar_replace = """    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 20,
        marginBottom: 16,
        marginTop: 10,
        marginHorizontal: 16,
        borderRadius: 30,
    },"""
content = content.replace(topbar_search, topbar_replace)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied.")
