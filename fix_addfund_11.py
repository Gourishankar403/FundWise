import re

file_path = "c:/FundWise/FundWise-main/src/screens/AddFundScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. selectedFundGradient colors
content = content.replace("colors={['#ECFDF5', '#F0FBF4', '#FFFFFF']}", "colors={['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)']}")

# 2. selectedFundCard styles
sfc_search = """    selectedFundCard: {
        borderRadius: 20,
        marginBottom: 20,
        overflow: 'hidden',
    },"""
sfc_replace = """    selectedFundCard: {
        borderRadius: 20,
        marginBottom: 20,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
    },"""
content = content.replace(sfc_search, sfc_replace)

# 3. amountInputContainer styles
aic_search = """    amountInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.primary,
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 8,
    },"""
aic_replace = """    amountInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 8,
    },"""
content = content.replace(aic_search, aic_replace)

# 4. presetButton and presetButtonDisabled
pb_search = """    presetButton: {
        backgroundColor: COLORS.accentGreen,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 20,
    },
    presetButtonDisabled: {
        backgroundColor: '#F5F5F5',
    },
    presetButtonText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#FFF',
    },
    presetButtonTextDisabled: {
        color: '#FFF',
    },"""
pb_replace = """    presetButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 20,
    },
    presetButtonDisabled: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    presetButtonText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#FFF',
    },
    presetButtonTextDisabled: {
        color: 'rgba(255, 255, 255, 0.4)',
    },"""
content = content.replace(pb_search, pb_replace)

# 5. cashAvailable style
ca_search = """    cashAvailable: {
        fontSize: 13,
        color: COLORS.success,
        fontWeight: '500',
    },"""
ca_replace = """    cashAvailable: {
        fontSize: 13,
        color: '#FFF',
        opacity: 0.8,
        fontWeight: '500',
    },"""
content = content.replace(ca_search, ca_replace)

# 6. Icons colors
content = content.replace('name="cash-multiple" size={20} color={COLORS.primary}', 'name="cash-multiple" size={20} color="#FFF"')
content = content.replace('name="wallet-outline" size={14} color={COLORS.success}', 'name="wallet-outline" size={14} color="#FFF"')

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied.")
