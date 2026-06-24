/**
 * OfflineBanner — Shows a sleek animated banner when the device is offline.
 * Automatically appears/disappears with a smooth slide animation.
 * Also shows a "Back online!" toast briefly when connectivity is restored.
 */
import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { useNetworkStatus } from '../lib/networkManager';

export default function OfflineBanner() {
  const { isConnected } = useNetworkStatus();
  const [showBanner, setShowBanner] = useState(false);
  const [showReconnected, setShowReconnected] = useState(false);
  const wasOffline = useRef(false);
  const translateY = useSharedValue(-60);

  useEffect(() => {
    if (!isConnected) {
      wasOffline.current = true;
      setShowBanner(true);
      translateY.value = withTiming(0, { duration: 300, easing: Easing.out(Easing.cubic) });
    } else {
      translateY.value = withTiming(-60, { duration: 300, easing: Easing.in(Easing.cubic) });
      setTimeout(() => setShowBanner(false), 300);

      // Show "Back online" toast
      if (wasOffline.current) {
        wasOffline.current = false;
        setShowReconnected(true);
        setTimeout(() => setShowReconnected(false), 2500);
      }
    }
  }, [isConnected]);

  const bannerStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  if (!showBanner && !showReconnected) return null;

  return (
    <>
      {showBanner && (
        <Animated.View style={[styles.offlineBanner, bannerStyle]}>
          <Text style={styles.offlineIcon}>{'  '}📡</Text>
          <Text style={styles.offlineText}>You're offline — using cached data</Text>
        </Animated.View>
      )}

      {showReconnected && (
        <Animated.View style={[styles.reconnectedBanner]}>
          <Text style={styles.reconnectedText}>Back online! Syncing...</Text>
        </Animated.View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  offlineBanner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1a1a2e',
    paddingTop: 50, // safe area
    paddingBottom: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    elevation: 9999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  offlineIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  offlineText: {
    color: '#FF6B6B',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  reconnectedBanner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#00C853',
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    elevation: 9999,
  },
  reconnectedText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
