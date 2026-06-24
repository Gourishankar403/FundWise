import re

file_path = "c:/FundWise/FundWise-main/src/screens/CertificateVaultScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. certificateCard
cert_card_search = """    certificateCard: {
        width: (width - 52) / 2,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
    },"""
cert_card_replace = """    certificateCard: {
        width: (width - 52) / 2,
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.6)',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
    },"""
content = content.replace(cert_card_search, cert_card_replace)

# 2. cardLocked
card_locked_search = """    cardLocked: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        opacity: 0.8,
    },"""
card_locked_replace = """    cardLocked: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        opacity: 0.9,
    },"""
content = content.replace(card_locked_search, card_locked_replace)

# 3. certLogoText
cert_logo_search = """    certLogoText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#FFF',
    },"""
cert_logo_replace = """    certLogoText: {
        fontSize: 14,
        fontWeight: '900',
        color: '#FFF',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },"""
content = content.replace(cert_logo_search, cert_logo_replace)

# 4. certTitle
cert_title_search = """    certTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#FFF',
        textAlign: 'center',
        marginBottom: 6,
        lineHeight: 16,
    },"""
cert_title_replace = """    certTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFF',
        textAlign: 'center',
        marginBottom: 8,
        lineHeight: 20,
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },"""
content = content.replace(cert_title_search, cert_title_replace)

# 5. certDate
cert_date_search = """    certDate: {
        fontSize: 10,
        color: '#E0E0E0',
        marginBottom: 12,
    },"""
cert_date_replace = """    certDate: {
        fontSize: 11,
        fontWeight: '600',
        color: '#FFF',
        marginBottom: 12,
        opacity: 0.9,
    },"""
content = content.replace(cert_date_search, cert_date_replace)

# 6. viewButton
view_button_search = """    viewButton: {
        backgroundColor: '#0B8B70',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    viewButtonText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#FFFFFF',
    },"""
view_button_replace = """    viewButton: {
        backgroundColor: '#FFF',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 4,
    },
    viewButtonText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#08756D',
    },"""
content = content.replace(view_button_search, view_button_replace)

# 7. lockedBadge
locked_badge_search = """    lockedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },"""
locked_badge_replace = """    lockedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },"""
content = content.replace(locked_badge_search, locked_badge_replace)

# 8. lockedText shadow
locked_text_search = """    lockedText: {
        fontSize: 10,
        color: '#FFF',
    },"""
locked_text_replace = """    lockedText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#FFF',
    },"""
content = content.replace(locked_text_search, locked_text_replace)


with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Readability fixes applied.")
