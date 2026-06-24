import re

file_path = "c:/FundWise/FundWise-main/src/screens/CertificateVaultScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Fix topBar margin
topbar_search = """    topBar: {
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
topbar_replace = """    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 20,
        marginBottom: 16,
        marginTop: 50,
        marginHorizontal: 16,
        borderRadius: 30,
    },"""
content = content.replace(topbar_search, topbar_replace)

# 2. Make all certificate cards transparent
cert_card_search = """    certificateCard: {
        width: (width - 52) / 2,
        backgroundColor: '#F0FAF5',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
    },"""
cert_card_replace = """    certificateCard: {
        width: (width - 52) / 2,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
    },"""
content = content.replace(cert_card_search, cert_card_replace)

# 3. Update locked card style
card_locked_search = """    cardLocked: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
    },"""
card_locked_replace = """    cardLocked: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        opacity: 0.8,
    },"""
content = content.replace(card_locked_search, card_locked_replace)

# 4. Text colors to white
logo_text_search = """    certLogoText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#0F172A',
    },"""
logo_text_replace = """    certLogoText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#FFF',
    },"""
content = content.replace(logo_text_search, logo_text_replace)

title_search = """    certTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#0F172A',
        textAlign: 'center',
        marginBottom: 6,
        lineHeight: 16,
    },"""
title_replace = """    certTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#FFF',
        textAlign: 'center',
        marginBottom: 6,
        lineHeight: 16,
    },"""
content = content.replace(title_search, title_replace)

date_search = """    certDate: {
        fontSize: 10,
        color: '#7D7D7D',
        marginBottom: 12,
    },"""
date_replace = """    certDate: {
        fontSize: 10,
        color: '#E0E0E0',
        marginBottom: 12,
    },"""
content = content.replace(date_search, date_replace)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixes applied.")
