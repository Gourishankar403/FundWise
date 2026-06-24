import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/types';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/authService';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ConfirmEmail'>;
type ConfirmEmailRouteProp = RouteProp<RootStackParamList, 'ConfirmEmail'>;

export default function ConfirmEmailScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ConfirmEmailRouteProp>();
  const { signIn } = useAuth();
  const { email, password } = route.params;

  const [checking, setChecking] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const checkConfirmationAndSignIn = async (showAlertOnPending = true) => {
    setChecking(true);
    const result = await signIn(email, password);
    setChecking(false);

    if (result.success && result.user) {
      // Check onboarding status — new users should see onboarding, not Home
      if (result.user.onboarding_completed) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        });
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Onboarding' }],
        });
      }
      return;
    }

    const message = result.error || '';
    const isPendingConfirmation =
      message.toLowerCase().includes('email not confirmed') ||
      message.toLowerCase().includes('email_not_confirmed');

    if (isPendingConfirmation) {
      if (showAlertOnPending) {
        Alert.alert('Still Pending', 'Please verify your email, then tap refresh again.');
      }
      return;
    }

    Alert.alert('Sign In Failed', message || 'Could not sign you in');
  };

  const handleResend = async () => {
    if (resendCooldown > 0) {
      Alert.alert('Please Wait', `Try again in ${resendCooldown}s.`);
      return;
    }

    setResending(true);
    const result = await authService.resendSignupConfirmation(email);
    setResending(false);

    if (result.success) {
      setResendCooldown(60);
      Alert.alert('Email Sent', 'We sent you a fresh confirmation link.');
    } else {
      Alert.alert('Failed', result.error || 'Could not resend confirmation email');
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      checkConfirmationAndSignIn(false);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Confirm Your Email</Text>
        <Text style={styles.subtitle}>
          We sent a verification link to:
        </Text>
        <Text style={styles.email}>{email}</Text>
        <Text style={styles.helper}>
          Open your inbox, click the link, then tap refresh below.
        </Text>

        <TouchableOpacity
          style={[styles.primaryButton, checking && styles.disabledButton]}
          onPress={() => checkConfirmationAndSignIn(true)}
          disabled={checking}
        >
          {checking ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryButtonText}>Refresh & Continue</Text>}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryButton, resending && styles.disabledButton]}
          onPress={handleResend}
          disabled={resending || resendCooldown > 0}
        >
          {resending ? (
            <ActivityIndicator color="#2C5F2D" />
          ) : (
            <Text style={styles.secondaryButtonText}>
              {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Email'}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9FF',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#1A1A1A',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#5B6470',
    textAlign: 'center',
  },
  email: {
    fontSize: 16,
    color: '#2C5F2D',
    textAlign: 'center',
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 12,
  },
  helper: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  primaryButton: {
    backgroundColor: '#2C5F2D',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#E8F5E9',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#2C5F2D',
    fontSize: 16,
    fontWeight: '700',
  },
  disabledButton: {
    opacity: 0.7,
  },
});
