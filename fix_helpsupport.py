import re

file_path = "c:/FundWise/FundWise-main/src/screens/HelpSupportScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Update chevron-forward icon colors
content = content.replace(
    '<Ionicons name="chevron-forward" size={20} color="#0F172A" />',
    '<Ionicons name="chevron-forward" size={20} color="#FFF" />'
)

# 2. Update chatbubbles and mail icon colors
content = content.replace(
    '<Ionicons name="chatbubbles" size={22} color="#0B8B70" />',
    '<Ionicons name="chatbubbles" size={22} color="#FFF" />'
)
content = content.replace(
    '<Ionicons name="mail" size={22} color="#0B8B70" />',
    '<Ionicons name="mail" size={22} color="#FFF" />'
)

# 3. Update glassCard style
glass_card_search = """    glassCard: {
        backgroundColor: '#F0FAF5',
        borderRadius: 16,
        padding: 16,
    },"""
glass_card_replace = """    glassCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 16,
        padding: 16,
    },"""
content = content.replace(glass_card_search, glass_card_replace)

# 4. Update contactIcon background
contact_icon_search = """    contactIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(11, 139, 112, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },"""
contact_icon_replace = """    contactIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },"""
content = content.replace(contact_icon_search, contact_icon_replace)

# 5. Update contactTitle and contactDesc
contact_title_search = """    contactTitle: {
        fontSize: 16,
        ...FONTS.bodyBold,
        color: '#0F172A',
        marginBottom: 4,
    },"""
contact_title_replace = """    contactTitle: {
        fontSize: 16,
        ...FONTS.bodyBold,
        color: '#FFF',
        marginBottom: 4,
    },"""
content = content.replace(contact_title_search, contact_title_replace)

contact_desc_search = """    contactDesc: {
        fontSize: 13,
        color: '#0F172A',
    },"""
contact_desc_replace = """    contactDesc: {
        fontSize: 13,
        color: '#E0E0E0',
    },"""
content = content.replace(contact_desc_search, contact_desc_replace)

# 6. Update faqCard
faq_card_search = """    faqCard: {
        backgroundColor: '#F0FAF5',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
    },"""
faq_card_replace = """    faqCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
    },"""
content = content.replace(faq_card_search, faq_card_replace)

# 7. Update faqQuestion and faqAnswer
faq_question_search = """    faqQuestion: {
        fontSize: 15,
        ...FONTS.bodyBold,
        color: '#0F172A',
        marginBottom: 8,
    },"""
faq_question_replace = """    faqQuestion: {
        fontSize: 15,
        ...FONTS.bodyBold,
        color: '#FFF',
        marginBottom: 8,
    },"""
content = content.replace(faq_question_search, faq_question_replace)

faq_answer_search = """    faqAnswer: {
        fontSize: 14,
        color: '#0F172A',
        lineHeight: 20,
    }"""
faq_answer_replace = """    faqAnswer: {
        fontSize: 14,
        color: '#E0E0E0',
        lineHeight: 20,
    }"""
content = content.replace(faq_answer_search, faq_answer_replace)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("HelpSupport fixes applied.")
