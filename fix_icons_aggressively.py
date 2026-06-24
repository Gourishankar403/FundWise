import re

path = "c:/FundWise/FundWise-main/src/screens/SettingsScreen.tsx"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# Replace any lingering emojis by matching the label
replacements = [
    (r'icon="[^"]*"\s*label="Change Password"', 'icon="lock-closed-outline"\n                            label="Change Password"'),
    (r'icon="[^"]*"\s*label="Email Notifications"', 'icon="mail-unread-outline"\n                            label="Email Notifications"'),
    (r'icon="[^"]*"\s*label="Privacy Policy"', 'icon="shield-checkmark-outline"\n                        label="Privacy Policy"'),
    (r'icon="[^"]*"\s*label="Terms of Service"', 'icon="document-text-outline"\n                        label="Terms of Service"'),
    (r'icon="[^"]*"\s*label="Rate Us"', 'icon="star-outline"\n                        label="Rate Us"'),
    (r'icon="[^"]*"\s*label="Clear App Cache"', 'icon="trash-outline"\n                        label="Clear App Cache"'),
    (r'icon="[^"]*"\s*label="Log Out"', 'icon="log-out-outline"\n                        label="Log Out"'),
]

for old_regex, new_val in replacements:
    content = re.sub(old_regex, new_val, content)

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Icons aggressively replaced by label mapping!")
