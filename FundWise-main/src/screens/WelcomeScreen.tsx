import React from 'react';
import { View, Text, TouchableOpacity, StatusBar, SafeAreaView, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>FundLingo</Text>
          <Text style={styles.subtitle}>Learn before you invest.</Text>
        </View>
        
        <View style={styles.mascotContainer}>
          <Image 
            source={require('../../photos/mascott poses/login final.png')}
            style={styles.mascotImage}
            resizeMode="contain"
          />
        </View>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.googleButton} activeOpacity={0.7}>
            <View style={styles.googleIconContainer}>
              <Text style={styles.googleIcon}>G</Text>
            </View>
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.emailButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Onboarding')}
          >
            <Text style={styles.emailButtonText}>Continue with Email/Phone</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => navigation.navigate('Home')} activeOpacity={0.7}>
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account?</Text>
              <Text style={styles.loginLink}> Log in</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 40,
  },
  headerSection: {
    alignItems: 'center',
  },
  title: {
    fontSize: 40,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: '#7D7D7D',
  },
  mascotContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  mascotImage: {
    width: 300,
    height: 300,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  googleButton: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 18,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  googleIconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#C8ECD0',
  },
  googleIcon: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#C8ECD0',
  },
  googleButtonText: {
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '600',
  },
  emailButton: {
    backgroundColor: '#C8ECD0',
    paddingVertical: 18,
    borderRadius: 24,
    alignItems: 'center',
    shadowColor: '#C8ECD0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  emailButtonText: {
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  loginText: {
    fontSize: 14,
    color: '#7D7D7D',
  },
  loginLink: {
    fontSize: 14,
    color: '#C8ECD0',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
