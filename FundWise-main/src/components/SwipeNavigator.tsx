import React, { useRef } from 'react';
import { PanResponder, View, StyleSheet, Animated, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { haptics } from '../lib/haptics';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Ordered list of main tab screens (same order as BottomNav)
const TAB_ORDER: (keyof RootStackParamList)[] = [
  'Home',
  'LearningMap',
  'CalculatorHub',
  'VirtualPortfolio',
  'NewsList',
  'Profile',
];

const SWIPE_THRESHOLD = 80; // minimum px to trigger navigation
const SWIPE_VELOCITY = 0.3; // minimum velocity to trigger
const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SwipeNavigatorProps {
  currentTab: keyof RootStackParamList;
  children: React.ReactNode;
}

/**
 * Wraps a tab screen's content and detects horizontal swipes
 * to navigate to the previous / next tab in the BottomNav order.
 *
 * Usage:
 *   <SwipeNavigator currentTab="Home">
 *     <ScrollView>…</ScrollView>
 *   </SwipeNavigator>
 */
export default function SwipeNavigator({ currentTab, children }: SwipeNavigatorProps) {
  const navigation = useNavigation<NavigationProp>();
  const translateX = useRef(new Animated.Value(0)).current;
  const isNavigating = useRef(false);

  const currentIndex = TAB_ORDER.indexOf(currentTab);

  const panResponder = useRef(
    PanResponder.create({
      // Only claim the gesture when horizontal movement dominates vertical
      onMoveShouldSetPanResponder: (_evt, gestureState) => {
        const { dx, dy } = gestureState;
        // Must be moving mostly horizontally and at least 10px
        return Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10;
      },
      onMoveShouldSetPanResponderCapture: (_evt, gestureState) => {
        // Capture only for clearly horizontal gestures (avoids blocking scrolls)
        return Math.abs(gestureState.dx) > Math.abs(gestureState.dy) * 2 && Math.abs(gestureState.dx) > 20;
      },
      onPanResponderGrant: () => {
        // Reset flag
        isNavigating.current = false;
      },
      onPanResponderMove: (_evt, gestureState) => {
        // Constrain movement: don't slide if at first/last tab
        const atStart = currentIndex === 0 && gestureState.dx > 0;
        const atEnd = currentIndex === TAB_ORDER.length - 1 && gestureState.dx < 0;

        if (atStart || atEnd) {
          // Rubber-band effect: move at 30% speed when at edge
          translateX.setValue(gestureState.dx * 0.3);
        } else {
          // Follow finger at 60% to hint the transition without full-screen slide
          translateX.setValue(gestureState.dx * 0.6);
        }
      },
      onPanResponderRelease: (_evt, gestureState) => {
        const { dx, vx } = gestureState;
        const triggeredByDistance = Math.abs(dx) > SWIPE_THRESHOLD;
        const triggeredByVelocity = Math.abs(vx) > SWIPE_VELOCITY;

        if ((triggeredByDistance || triggeredByVelocity) && !isNavigating.current) {
          if (dx < 0 && currentIndex < TAB_ORDER.length - 1) {
            // Swipe LEFT → next tab
            isNavigating.current = true;
            haptics.selection();
            Animated.timing(translateX, {
              toValue: -SCREEN_WIDTH * 0.3,
              duration: 150,
              useNativeDriver: true,
            }).start(() => {
              translateX.setValue(0);
              navigation.navigate(TAB_ORDER[currentIndex + 1] as never);
            });
            return;
          } else if (dx > 0 && currentIndex > 0) {
            // Swipe RIGHT → previous tab
            isNavigating.current = true;
            haptics.selection();
            Animated.timing(translateX, {
              toValue: SCREEN_WIDTH * 0.3,
              duration: 150,
              useNativeDriver: true,
            }).start(() => {
              translateX.setValue(0);
              navigation.navigate(TAB_ORDER[currentIndex - 1] as never);
            });
            return;
          }
        }

        // Snap back
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
          tension: 120,
          friction: 8,
        }).start();
      },
      onPanResponderTerminate: () => {
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
          tension: 120,
          friction: 8,
        }).start();
      },
    })
  ).current;

  return (
    <Animated.View
      style={[styles.container, { transform: [{ translateX }] }]}
      {...panResponder.panHandlers}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
