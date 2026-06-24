import re

file_path = "c:/FundWise/FundWise-main/src/screens/ProfileScreen.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Update handleLogout
handle_logout_search = """  const handleLogout = async () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: async () => {
          haptics.success();
          await supabase.auth.signOut();
          await logout();
        }
      }
    ]);
  };"""
handle_logout_replace = """  const handleLogout = () => {
    setLogoutModalVisible(true);
  };"""
content = content.replace(handle_logout_search, handle_logout_replace)

# 2. Update menuCard
menu_card_search = """    menuCard: {
        backgroundColor: '#08756D', borderTopLeftRadius: 24, borderTopRightRadius: 24,
        padding: 24, alignItems: 'center', paddingBottom: 40, borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.3)'
      },"""
menu_card_replace = """    menuCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)', borderTopLeftRadius: 30, borderTopRightRadius: 30,
        padding: 24, alignItems: 'center', paddingBottom: 40, borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.3)'
      },"""
content = content.replace(menu_card_search, menu_card_replace)

# 3. Update Yes button background
yes_btn_search = """                  style={[s.menuOptionCancel, { backgroundColor: '#F0FAF5', borderColor: '#F0FAF5' }]}"""
yes_btn_replace = """                  style={[s.menuOptionCancel, { backgroundColor: '#FFF', borderColor: '#FFF' }]}"""
content = content.replace(yes_btn_search, yes_btn_replace)

# 4. Update Yes button text
yes_txt_search = """<Text style={{ fontSize: 16, fontWeight: 'bold', color: '#0F172A' }}>Yes, Log Out</Text>"""
yes_txt_replace = """<Text style={{ fontSize: 16, fontWeight: 'bold', color: '#08756D' }}>Yes, Log Out</Text>"""
content = content.replace(yes_txt_search, yes_txt_replace)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("ProfileScreen modal fixed.")
