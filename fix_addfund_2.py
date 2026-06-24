import os

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Update fundCard background and border
fund_card_search = """    fundCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',"""
fund_card_replace = """    fundCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1.5,
        borderColor: '#FFF',"""
content = content.replace(fund_card_search, fund_card_replace)

# Update previewCard background and border
preview_card_search = """    previewCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',"""
preview_card_replace = """    previewCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1.5,
        borderColor: '#FFF',"""
content = content.replace(preview_card_search, preview_card_replace)

# 2. Update categoryChip
category_chip_search = """    categoryChip: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        marginTop: 4,"""
category_chip_replace = """    categoryChip: {
        alignSelf: 'flex-start',
        backgroundColor: 'transparent',
        paddingHorizontal: 0,
        paddingVertical: 2,
        borderRadius: 0,
        marginTop: 4,"""
content = content.replace(category_chip_search, category_chip_replace)

category_text_search = """    categoryChipText: {
        fontSize: 11,
        fontWeight: '500',
        color: 'rgba(255, 255, 255, 0.8)',
    },"""
category_text_replace = """    categoryChipText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#FFF',
    },"""
content = content.replace(category_text_search, category_text_replace)

# 3. Update selectedCategoryChip
selected_chip_search = """    selectedCategoryChip: {
        backgroundColor: COLORS.primary + '20',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },"""
selected_chip_replace = """    selectedCategoryChip: {
        backgroundColor: 'transparent',
        paddingHorizontal: 0,
        paddingVertical: 4,
        borderRadius: 0,
    },"""
content = content.replace(selected_chip_search, selected_chip_replace)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied.")
