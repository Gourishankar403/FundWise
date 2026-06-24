import re

path = "c:/FundWise/FundWise-main/src/screens/SettingsScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Add Ionicons import if not there
if "import { Ionicons }" not in content:
    content = content.replace("import AsyncStorage from '@react-native-async-storage/async-storage';", "import AsyncStorage from '@react-native-async-storage/async-storage';\nimport { Ionicons } from '@expo/vector-icons';")

# 2. Section Header opacity
content = content.replace("color: 'rgba(255, 255, 255, 0.7)'", "color: '#FFFFFF'")

# 3. Replace SettingsItem rendering
content = content.replace("<Text style={styles.settingsIcon}>{icon}</Text>", "<Ionicons name={icon as any} size={22} color=\"#FFF\" style={styles.settingsIcon} />")

# 4. Icon mappings
icon_map = {
    '👤': 'person-outline',
    '🔒': 'lock-closed-outline',
    '📧': 'mail-outline',
    '🔔': 'notifications-outline',
    '📫': 'mail-unread-outline',
    '🌐': 'globe-outline',
    '🎯': 'flame-outline',
    '❓': 'help-circle-outline',
    '🛡️': 'shield-checkmark-outline',
    '📜': 'document-text-outline',
    '⭐': 'star-outline',
    '🧹': 'trash-outline',
    '🚪': 'log-out-outline',
    '⚠️': 'warning-outline'
}

for emoji, ionicon in icon_map.items():
    content = content.replace(f'icon="{emoji}"', f'icon="{ionicon}"')

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Icons replaced successfully!")
