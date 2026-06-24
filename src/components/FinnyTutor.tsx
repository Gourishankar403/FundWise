import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Image,
  Keyboard,
  PanResponder,
  Platform,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { askFinny } from '../services/finnyService';

type LessonSection = {
  type?: string;
  heading?: string;
  content?: string;
  items?: string[];
};

type FinnyTutorProps = {
  mode: 'lesson' | 'news';
  accentColor?: string;
  lessonTitle?: string;
  lessonDescription?: string;
  sections?: LessonSection[];
  articleTitle?: string;
  summary?: string;
  content?: string;
};

type FinnyUiError = {
  title: string;
  message: string;
  hint?: string;
};

const MAX_TIPS = 3;
const MAX_SENTENCE_LEN = 160;
const FAB_SIZE = 56;
const FAB_AURA_SIZE = FAB_SIZE + 10;
const FAB_IMAGE_SIZE = 40;
const CARD_WIDTH = 292;
const EDGE_PAD = 12;
const FAB_SPAWN_LIFT = 38;

const toSentence = (text?: string) => {
  if (!text) return '';
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';
  const match = cleaned.match(/(.+?[.!?])(\s|$)/);
  const sentence = match ? match[1] : cleaned;
  return sentence.length > MAX_SENTENCE_LEN ? `${sentence.slice(0, MAX_SENTENCE_LEN - 3)}...` : sentence;
};

const buildLessonTips = (props: FinnyTutorProps) => {
  const tips: string[] = [];
  if (props.lessonDescription) {
    tips.push(toSentence(props.lessonDescription));
  } else if (props.lessonTitle) {
    tips.push(`This lesson focuses on ${props.lessonTitle.toLowerCase()}.`);
  }

  (props.sections || []).some((section) => {
    if (tips.length >= MAX_TIPS) return true;
    if (section.type === 'bullet_points' && section.items && section.items.length > 0) {
      tips.push(toSentence(section.items[0]));
      return tips.length >= MAX_TIPS;
    }
    if (section.content) {
      tips.push(toSentence(section.content));
    }
    return tips.length >= MAX_TIPS;
  });

  return tips.filter(Boolean).slice(0, MAX_TIPS);
};

const buildNewsTips = (props: FinnyTutorProps) => {
  const tips: string[] = [];
  if (props.summary) tips.push(toSentence(props.summary));
  if (tips.length < MAX_TIPS && props.content) tips.push(toSentence(props.content));
  if (tips.length < MAX_TIPS && props.articleTitle) {
    tips.push(`In short: ${toSentence(props.articleTitle)}`);
  }
  return tips.filter(Boolean).slice(0, MAX_TIPS);
};

const mapErrorToUi = (rawError: string): FinnyUiError => {
  const normalized = rawError.toLowerCase();

  if (normalized.includes('openai_api_key') || normalized.includes('missing openai')) {
    return {
      title: 'Finny is not configured',
      message: 'The assistant backend is missing its AI key.',
      hint: 'Set OPENAI_API_KEY in Supabase Edge Function secrets.',
    };
  }

  if (normalized.includes('match_level_chunks') || normalized.includes('function') || normalized.includes('rpc')) {
    return {
      title: 'Knowledge search is unavailable',
      message: 'Finny could not run vector similarity search.',
      hint: 'Run supabase/finny_rag.sql in your Supabase SQL editor.',
    };
  }

  if (normalized.includes('non-2xx') || normalized.includes('failed to fetch') || normalized.includes('network')) {
    return {
      title: 'Connection issue',
      message: 'Finny could not reach the backend right now.',
      hint: 'Check internet connection and confirm the finny-rag function is deployed.',
    };
  }

  if (normalized.includes('stream')) {
    return {
      title: 'Response stream issue',
      message: 'Finny started responding but the stream did not complete correctly.',
      hint: 'Try again. If this keeps happening, redeploy the finny-rag function.',
    };
  }

  if (normalized.includes('question is required') || normalized.includes('empty')) {
    return {
      title: 'Enter a question',
      message: 'Please type a question before asking Finny.',
    };
  }

  return {
    title: 'Could not get an answer',
    message: rawError || 'Something went wrong while getting Finny response.',
    hint: 'Try again in a few seconds.',
  };
};

export default function FinnyTutor(props: FinnyTutorProps) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [isAsking, setIsAsking] = useState(false);
  const [errorState, setErrorState] = useState<FinnyUiError | null>(null);
  const bob = useRef(new Animated.Value(0)).current;
  const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const dragOffset = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const [anchorPos, setAnchorPos] = useState({ x: 0, y: 0 });
  const [fabLayout, setFabLayout] = useState({ width: FAB_SIZE, height: FAB_SIZE });
  const [cardLayout, setCardLayout] = useState({ width: CARD_WIDTH, height: 180 });
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const accent = props.accentColor || '#5B9BD5';

  const tips = useMemo(
    () => (props.mode === 'news' ? buildNewsTips(props) : buildLessonTips(props)),
    [props.mode, props.lessonTitle, props.lessonDescription, props.sections, props.articleTitle, props.summary, props.content],
  );

  useEffect(() => {
    const { width, height } = Dimensions.get('window');
    const startX = Math.max(EDGE_PAD, width - fabLayout.width - EDGE_PAD);
    const reservedBottom = (Platform.OS === 'android' ? 110 : 120) + FAB_SPAWN_LIFT;
    const startY = Math.max(EDGE_PAD, height - fabLayout.height - reservedBottom);
    pan.setValue({ x: startX, y: startY });
    setAnchorPos({ x: startX, y: startY });
  }, [fabLayout.width, fabLayout.height, pan]);

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const showSub = Keyboard.addListener(showEvent, (event) => {
      setKeyboardHeight(event.endCoordinates?.height || 0);
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  useEffect(() => {
    const { width, height } = Dimensions.get('window');
    const maxX = Math.max(EDGE_PAD, width - fabLayout.width - EDGE_PAD);
    const maxY = Math.max(EDGE_PAD, height - keyboardHeight - fabLayout.height - EDGE_PAD);
    const current = (pan as any).__getValue?.() || { x: EDGE_PAD, y: EDGE_PAD };
    const nextX = Math.min(Math.max(current.x, EDGE_PAD), maxX);
    const nextY = Math.min(Math.max(current.y, EDGE_PAD), maxY);

    if (nextX !== current.x || nextY !== current.y) {
      pan.setValue({ x: nextX, y: nextY });
      setAnchorPos({ x: nextX, y: nextY });
    }
  }, [keyboardHeight, fabLayout.width, fabLayout.height, pan]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: -6, duration: 1500, useNativeDriver: true }),
        Animated.timing(bob, { toValue: 0, duration: 1500, useNativeDriver: true }),
      ])
    ).start();
  }, [bob]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 2 || Math.abs(gesture.dy) > 2,
      onPanResponderGrant: (_, gesture) => {
        isDragging.current = false;
        const current = (pan as any).__getValue?.() || { x: 0, y: 0 };
        dragOffset.current = { x: gesture.x0 - current.x, y: gesture.y0 - current.y };
      },
      onPanResponderMove: (_, gesture) => {
        isDragging.current = true;
        const { width, height } = Dimensions.get('window');
        const maxX = Math.max(EDGE_PAD, width - fabLayout.width - EDGE_PAD);
        const maxY = Math.max(EDGE_PAD, height - keyboardHeight - fabLayout.height - EDGE_PAD);
        const nextX = Math.min(Math.max(gesture.moveX - dragOffset.current.x, EDGE_PAD), maxX);
        const nextY = Math.min(Math.max(gesture.moveY - dragOffset.current.y, EDGE_PAD), maxY);
        pan.setValue({ x: nextX, y: nextY });
        setAnchorPos({ x: nextX, y: nextY });
      },
      onPanResponderRelease: () => {
        isDragging.current = false;
      },
    })
  ).current;

  const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
  const usableHeight = screenHeight - keyboardHeight;
  const preferredCardX = anchorPos.x + fabLayout.width - cardLayout.width;
  const clampedCardX = Math.min(
    Math.max(preferredCardX, EDGE_PAD),
    Math.max(EDGE_PAD, screenWidth - cardLayout.width - EDGE_PAD),
  );
  const cardLeft = clampedCardX - anchorPos.x;
  const spaceAbove = anchorPos.y - EDGE_PAD;
  const spaceBelow = usableHeight - (anchorPos.y + fabLayout.height) - EDGE_PAD;
  const placeAbove = spaceAbove >= cardLayout.height || spaceAbove >= spaceBelow;

  const handleAskFinny = async () => {
    const trimmed = question.trim();
    if (!trimmed || isAsking) {
      return;
    }

    try {
      setIsAsking(true);
      setErrorState(null);
      setAnswer('');
      const response = await askFinny(trimmed, props.mode, 5, {
        onToken: (token) => {
          setAnswer((prev) => `${prev ?? ''}${token}`);
        },
      });
      setAnswer(response.answer);
    } catch (error) {
      const rawMessage = error instanceof Error ? error.message : 'Failed to get answer';
      setErrorState(mapErrorToUi(rawMessage));
    } finally {
      setIsAsking(false);
    }
  };

  const handleClose = () => {
    setOpen(false);
    setQuestion('');
    setAnswer(null);
    setErrorState(null);
  };

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[
        styles.root,
        {
          width: fabLayout.width,
          height: fabLayout.height,
          transform: [{ translateX: pan.x }, { translateY: pan.y }],
        },
      ]}
    >
      {open && (
        <View
          onLayout={(e) => setCardLayout(e.nativeEvent.layout)}
          style={[
            styles.card,
            {
              borderColor: accent + '33',
              left: cardLeft,
            },
            placeAbove
              ? { bottom: fabLayout.height + 10 }
              : { top: fabLayout.height + 10 },
          ]}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.cardBadge, { backgroundColor: accent + '22' }]}>
              <Text style={[styles.cardBadgeText, { color: accent }]}>Finny</Text>
            </View>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.cardTitle}>
            {props.mode === 'news' ? 'Simple breakdown' : 'Lesson helper'}
          </Text>
          {tips.length > 0 ? (
            tips.map((tip, index) => (
              <View key={`${index}-${tip}`} style={styles.tipRow}>
                <View style={[styles.tipDot, { backgroundColor: accent }]} />
                <Text style={styles.tipText}>{tip}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.tipText}>Ask me anything about this topic.</Text>
          )}

          <View style={styles.divider} />

          <Text style={styles.askLabel}>Ask Finny</Text>
          <TextInput
            value={question}
            onChangeText={setQuestion}
            placeholder="Type your question..."
            placeholderTextColor="#94A3B8"
            multiline
            style={styles.input}
          />
          <TouchableOpacity
            onPress={handleAskFinny}
            disabled={isAsking || question.trim().length === 0}
            style={[
              styles.askButton,
              { backgroundColor: accent },
              (isAsking || question.trim().length === 0) && styles.askButtonDisabled,
            ]}
          >
            {isAsking ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.askButtonText}>Get answer</Text>
            )}
          </TouchableOpacity>

          {errorState ? (
            <View style={styles.errorCard}>
              <Text style={styles.errorTitle}>{errorState.title}</Text>
              <Text style={styles.errorText}>{errorState.message}</Text>
              {errorState.hint ? <Text style={styles.errorHint}>{errorState.hint}</Text> : null}
            </View>
          ) : null}
          {answer ? <Text style={styles.answerText}>{answer}</Text> : null}
        </View>
      )}

      <Animated.View
        style={[styles.fabWrap, { transform: [{ translateY: bob }] }]}
        onLayout={(e) => setFabLayout(e.nativeEvent.layout)}
        {...panResponder.panHandlers}
      >
        <View style={[styles.fabAura, { backgroundColor: accent + '1F' }]} />
        <TouchableOpacity
          style={[styles.fab, { borderColor: accent + '55' }]}
          onPress={() => {
            if (!isDragging.current) {
              if (open) {
                handleClose();
              } else {
                setOpen(true);
              }
            }
          }}
          activeOpacity={0.85}
        >
          <View style={[styles.fabInnerRing, { borderColor: accent + '3D' }]} />
          <View style={styles.fabShine} />
          <Image
            source={require('../../photos/mascott poses/finny image.png')}
            style={styles.fabImage}
            resizeMode="contain"
          />
          <View style={[styles.fabDot, { backgroundColor: accent }]} />
        </TouchableOpacity>
        <View style={styles.fabTag}>
          <Text style={styles.fabTagText}>Finny</Text>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    alignItems: 'flex-end',
  },
  card: {
    position: 'absolute',
    width: CARD_WIDTH,
    backgroundColor: '#0B1220',
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: '#1E293B',
    shadowColor: '#020617',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cardBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  cardBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  closeButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: '#1E293B',
  },
  closeButtonText: {
    fontSize: 11.5,
    color: '#E2E8F0',
    fontWeight: '600',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#F8FAFC',
    marginBottom: 12,
    letterSpacing: 0.2,
  },
  divider: {
    height: 1,
    backgroundColor: '#334155',
    marginTop: 4,
    marginBottom: 10,
  },
  askLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#CBD5E1',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#475569',
    backgroundColor: '#111827',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 13,
    color: '#F8FAFC',
    minHeight: 64,
    textAlignVertical: 'top',
  },
  askButton: {
    marginTop: 10,
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#020617',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  askButtonDisabled: {
    opacity: 0.55,
  },
  askButtonText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  errorCard: {
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  errorTitle: {
    color: '#991B1B',
    fontSize: 12.5,
    fontWeight: '800',
    marginBottom: 3,
  },
  errorText: {
    color: '#B91C1C',
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '600',
  },
  errorHint: {
    marginTop: 5,
    color: '#7F1D1D',
    fontSize: 11.5,
    lineHeight: 16,
    fontWeight: '500',
  },
  answerText: {
    marginTop: 10,
    color: '#F1F5F9',
    fontSize: 12.5,
    lineHeight: 19,
    fontWeight: '500',
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 9,
  },
  tipDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
    marginRight: 8,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: '#CBD5E1',
    lineHeight: 20,
    fontWeight: '500',
  },
  fabWrap: {
    width: FAB_SIZE,
    height: FAB_SIZE,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabAura: {
    position: 'absolute',
    width: FAB_AURA_SIZE,
    height: FAB_AURA_SIZE,
    borderRadius: FAB_AURA_SIZE / 2,
    opacity: 0.9,
  },
  fab: {
    width: FAB_SIZE,
    height: FAB_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: FAB_SIZE / 2,
    borderWidth: 1,
    backgroundColor: '#0F172A',
    shadowColor: '#020617',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    overflow: 'hidden',
  },
  fabInnerRing: {
    position: 'absolute',
    width: FAB_SIZE - 8,
    height: FAB_SIZE - 8,
    borderRadius: (FAB_SIZE - 8) / 2,
    borderWidth: 1.2,
  },
  fabShine: {
    position: 'absolute',
    top: 8,
    width: 24,
    height: 12,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.65)',
  },
  fabImage: {
    width: FAB_IMAGE_SIZE,
    height: FAB_IMAGE_SIZE,
  },
  fabDot: {
    position: 'absolute',
    right: 7,
    bottom: 7,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  fabTag: {
    position: 'absolute',
    top: FAB_SIZE + 6,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 999,
    borderWidth: 1,
    backgroundColor: '#0F172A',
    borderColor: '#334155',
  },
  fabTagText: {
    fontSize: 10.5,
    color: '#E2E8F0',
    fontWeight: '700',
  },
});
