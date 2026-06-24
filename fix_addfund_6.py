import os

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Make fundIconCircle and selectedFundIconCircle transparent instead of a white rectangle
content = content.replace("backgroundColor: '#FFF', overflow: 'hidden'", "backgroundColor: 'transparent', overflow: 'visible'")

# Also, just to be sure there are no other white boxes, remove any hardcoded white backgrounds in the circles
icon_circle_search = """    fundIconCircle: {
        width: 46,
        height: 46,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },"""
icon_circle_replace = """    fundIconCircle: {
        width: 46,
        height: 46,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },"""
content = content.replace(icon_circle_search, icon_circle_replace)

selected_circle_search = """    selectedFundIconCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },"""
selected_circle_replace = """    selectedFundIconCircle: {
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },"""
content = content.replace(selected_circle_search, selected_circle_replace)

# Change image resizeMode back to contain so logos with transparent backgrounds fit perfectly without being cut off
content = content.replace("resizeMode: 'cover'", "resizeMode: 'contain'")

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied.")
