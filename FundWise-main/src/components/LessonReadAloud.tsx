import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Image,
  Animated,
  Dimensions,
  Platform,
  Alert,
} from 'react-native';
import * as Speech from 'expo-speech';
import type { WordToken, LessonSection } from '../lib/lessonReadAloudUtils';
import { useLessonReadAloud } from '../hooks/useLessonReadAloud';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type LessonReadAloudProps = {
  visible: boolean;
  onClose: () => void;
  sections: LessonSection[];
  accentColor: string;
  lessonTitle: string;
};

export default function LessonReadAloud({
  visible,
  onClose,
  sections,
  accentColor,
  lessonTitle,
}: LessonReadAloudProps) {
  const scrollRef = useRef<ScrollView>(null);
  const { state, currentWordIndex, words, toggle, stop, hasContent } = useLessonReadAloud(sections);

  // Debug: log sections when modal opens
  React.useEffect(() => {
    if (visible) {
      console.log('[LessonReadAloud] Sections:', JSON.stringify(sections, null, 2));
      console.log('[LessonReadAloud] Words count:', words.length);
      console.log('[LessonReadAloud] Has content:', hasContent);
    }
  }, [visible, sections, words.length, hasContent]);

  // Test TTS with a simple sentence
  const testTTS = () => {
    Speech.stop();
    Speech.speak('Hello! This is a test of the read aloud feature.', {
      language: 'en',
      rate: 0.92,
      onStart: () => {
        Alert.alert('TTS Test', 'Speech started! Check your device volume.');
      },
      onDone: () => {
        Alert.alert('TTS Test', 'Speech completed!');
      },
      onError: (error) => {
        Alert.alert('TTS Error', `Error: ${JSON.stringify(error)}`);
      },
    });
  };

  // Mascot "pointing" / reading animation: gentle pulse when speaking
  const pointAnim = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (state === 'speaking') {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pointAnim, { toValue: 1.06, duration: 600, useNativeDriver: true }),
          Animated.timing(pointAnim, { toValue: 0.98, duration: 600, useNativeDriver: true }),
        ])
      );
      loop.start();
      return () => loop.stop();
    }
    pointAnim.setValue(1);
  }, [state, pointAnim]);

  // Auto-scroll to keep current word in view (rough: ~10 words per row, ~28px per row)
  useEffect(() => {
    if (!visible || currentWordIndex <= 0 || !scrollRef.current) return;
    const rowHeight = 28;
    const wordsPerRow = Math.floor((SCREEN_WIDTH - 40) / 72);
    const targetY = Math.max(0, Math.floor(currentWordIndex / wordsPerRow) * rowHeight - 100);
    scrollRef.current.scrollTo({ y: targetY, animated: true });
  }, [currentWordIndex, visible]);

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: accentColor }]}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>← Close</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            🔊 Read aloud
          </Text>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>{lessonTitle}</Text>
          </View>
        </View>

        {/* Mascot + “pointing” area */}
        <View style={[styles.mascotRow, { backgroundColor: accentColor + '12' }]}>
          <Animated.View style={[styles.mascotWrap, { transform: [{ scale: pointAnim }] }]}>
            <Image
              source={require('../../photos/mascott poses/professor1.png')}
              style={styles.mascotImage}
              resizeMode="contain"
            />
          </Animated.View>
          <View style={styles.mascotTextWrap}>
            <Text style={[styles.mascotLabel, { color: accentColor }]}>
              {state === 'speaking' ? "Finny's reading..." : state === 'paused' ? 'Paused' : 'Tap Play to start'}
            </Text>
            <Text style={styles.mascotHint}>
              Words highlight as Finny reads. Use your device’s natural voice.
            </Text>
          </View>
        </View>

        {/* Word-by-word content */}
        <ScrollView
          ref={scrollRef}
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {!hasContent ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No lesson content to read aloud.</Text>
              <Text style={styles.emptySubtext}>
                Sections: {sections.length} | Words: {words.length}
              </Text>
            </View>
          ) : (
            <View style={styles.wordsRow}>
              {words.map((token: WordToken, index: number) => (
                <View key={`${index}-${token.word}`} style={styles.wordWrap}>
                  <Text
                    style={[
                      styles.word,
                      index === currentWordIndex && {
                        color: accentColor,
                        fontWeight: '700',
                        backgroundColor: accentColor + '22',
                        borderRadius: 4,
                        overflow: 'hidden',
                      },
                    ]}
                  >
                    {token.word}
                  </Text>
                  {token.hasSpaceAfter ? <Text style={styles.space}> </Text> : null}
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        {/* Controls */}
        <View style={[styles.controls, { borderTopColor: accentColor + '22' }]}>
          <TouchableOpacity
            style={[styles.mainBtn, { backgroundColor: accentColor }, !hasContent && { opacity: 0.5 }]}
            onPress={toggle}
            activeOpacity={0.85}
            disabled={!hasContent}
          >
            <Text style={styles.mainBtnText}>
              {state === 'speaking' ? '⏸ Pause' : state === 'paused' ? '▶ Resume' : '▶ Play'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.secondaryBtn, { borderColor: accentColor }]}
            onPress={stop}
            activeOpacity={0.85}
          >
            <Text style={[styles.secondaryBtnText, { color: accentColor }]}>Stop</Text>
          </TouchableOpacity>
        </View>
        
        {/* Test button for debugging */}
        {__DEV__ && (
          <View style={styles.testContainer}>
            <TouchableOpacity
              style={[styles.testBtn, { backgroundColor: accentColor + '22', borderColor: accentColor }]}
              onPress={testTTS}
              activeOpacity={0.85}
            >
              <Text style={[styles.testBtnText, { color: accentColor }]}>🔊 Test TTS</Text>
            </TouchableOpacity>
          </View>
        )}
        
        {/* Debug info - remove in production */}
        {__DEV__ && (
          <View style={styles.debugContainer}>
            <Text style={styles.debugText}>
              State: {state} | Word: {currentWordIndex}/{words.length} | HasContent: {hasContent ? 'Yes' : 'No'}
            </Text>
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: Platform.OS === 'android' ? 24 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  closeBtn: {
    paddingVertical: 8,
    paddingRight: 12,
  },
  closeBtnText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'center',
  },
  headerBadge: {
    maxWidth: 120,
  },
  headerBadgeText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
  },
  mascotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  mascotWrap: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  mascotImage: {
    width: 56,
    height: 56,
  },
  mascotTextWrap: {
    flex: 1,
  },
  mascotLabel: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  mascotHint: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
  },
  wordsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  wordWrap: {
    flexDirection: 'row',
  },
  word: {
    fontSize: 18,
    color: '#334155',
    lineHeight: 28,
    fontWeight: '500',
  },
  space: {
    fontSize: 18,
    lineHeight: 28,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 24,
  },
  emptyText: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 12,
    color: '#CBD5E1',
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderTopWidth: 1,
  },
  mainBtn: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 14,
    minWidth: 140,
    alignItems: 'center',
  },
  mainBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: 'center',
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
  debugContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F1F5F9',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  debugText: {
    fontSize: 11,
    color: '#64748B',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  testContainer: {
    paddingHorizontal: 24,
    paddingBottom: 12,
  },
  testBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  testBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
