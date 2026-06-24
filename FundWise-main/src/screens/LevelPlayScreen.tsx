import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
  Animated,
  Image,
  Modal,
  Platform,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useLevelPlay } from '../hooks/useLearning';
import { haptics } from '../lib/haptics';
import * as learningService from '../services/learningService';
import { cacheService } from '../services/cacheService';
import { LevelQuestion, Level } from '../types';

// Question Type Components
import MCQQuestion from '../components/questions/MCQQuestion';
import TrueFalseQuestion from '../components/questions/TrueFalseQuestion';
import MatchingQuestion from '../components/questions/MatchingQuestion';
import FillBlankQuestion from '../components/questions/FillBlankQuestion';
import OrderingQuestion from '../components/questions/OrderingQuestion';
import SwipeQuestion from '../components/questions/SwipeQuestion';
import ThisOrThatQuestion from '../components/questions/ThisOrThatQuestion';
import SelectWrongQuestion from '../components/questions/SelectWrongQuestion';
import StoryQuestion from '../components/questions/StoryQuestion';
import TimeAttackQuestion from '../components/questions/TimeAttackQuestion';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'LevelPlay'>;
type RouteType = RouteProp<RootStackParamList, 'LevelPlay'>;

const { width, height } = Dimensions.get('window');

export default function LevelPlayScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteType>();
  const { levelId, levelName, worldId, worldColor } = route.params;

  const [level, setLevel] = useState<Level | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<any>(null);
  const [feedbackQuestion, setFeedbackQuestion] = useState<LevelQuestion | null>(null);
  const [showExitModal, setShowExitModal] = useState(false);
  const [isTimeAttackLevel, setIsTimeAttackLevel] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const progressAnim = useState(new Animated.Value(0))[0];
  const feedbackAnim = useState(new Animated.Value(0))[0];
  const resultAnim = useState(new Animated.Value(0))[0];

  // Fetch level details from cache
  useEffect(() => {
    const fetchLevel = async () => {
      const levelData = await cacheService.getLevel(levelId);
      setLevel(levelData);
      if (levelData?.time_limit_seconds && levelData.time_limit_seconds <= 60) {
        setIsTimeAttackLevel(true);
      }
    };
    fetchLevel();
  }, [levelId]);

  const {
    currentQuestion,
    totalQuestions,
    progress,
    hearts,
    score,
    loading,
    error,
    isComplete,
    result,
    submitAnswer,
    restartLevel,
    currentQuestionIndex,
    advanceQuestion,
  } = useLevelPlay(level);

  // Animate progress bar
  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  // Results animation
  useEffect(() => {
    if (isComplete && result) {
      setShowResults(true);
      Animated.spring(resultAnim, {
        toValue: 1,
        tension: 50,
        friction: 10,
        useNativeDriver: true,
      }).start();
    }
  }, [isComplete, result]);

  const handleAnswer = useCallback(async (answer: any) => {
    setSelectedAnswer(answer);
    setFeedbackQuestion(currentQuestion);
    const isCorrect = await submitAnswer(answer);
    setLastAnswerCorrect(isCorrect || false);
    setShowFeedback(true);
    if (isCorrect) haptics.success();
    else haptics.error();

    Animated.sequence([
      Animated.timing(feedbackAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();
  }, [submitAnswer, currentQuestion]);

  const handleTimeUp = useCallback(() => {
    haptics.warning();
    handleAnswer('__timeout__');
  }, [handleAnswer]);

  const handleContinue = useCallback(() => {
    haptics.light();
    setShowFeedback(false);
    setSelectedAnswer(null);
    setFeedbackQuestion(null);
    feedbackAnim.setValue(0);
    advanceQuestion();
  }, [advanceQuestion, feedbackAnim]);

  const handleExit = () => {
    haptics.light();
    setShowExitModal(true);
  };

  const confirmExit = () => {
    haptics.light();
    setShowExitModal(false);
    navigation.goBack();
  };

  const handleRetry = useCallback(() => {
    haptics.medium();
    setShowFeedback(false);
    setSelectedAnswer(null);
    setFeedbackQuestion(null);
    setLastAnswerCorrect(false);
    setShowResults(false);
    feedbackAnim.setValue(0);
    resultAnim.setValue(0);
    restartLevel();
  }, [feedbackAnim, resultAnim, restartLevel]);

  // Render hearts
  const renderHearts = () => (
    <View style={styles.heartsContainer}>
      {[...Array(3)].map((_, i) => (
        <Text key={i} style={[styles.heartIcon, i >= hearts && styles.heartEmpty]}>
          ♥
        </Text>
      ))}
    </View>
  );

  const displayedQuestion = showFeedback ? (feedbackQuestion || currentQuestion) : currentQuestion;

  // Render question based on type
  const renderQuestion = () => {
    if (!displayedQuestion) return null;

    const commonProps = {
      question: displayedQuestion,
      onAnswer: handleAnswer,
      selectedAnswer,
      showFeedback,
      isCorrect: lastAnswerCorrect,
      themeColor: worldColor,
    };

    if (isTimeAttackLevel && displayedQuestion.question_type === 'mcq') {
      const timePerQuestion = level?.time_limit_seconds
        ? Math.floor(level.time_limit_seconds / (level.total_questions || 5))
        : 5;
      return (
        <TimeAttackQuestion
          {...commonProps}
          timeLimit={timePerQuestion}
          onTimeUp={handleTimeUp}
        />
      );
    }

    switch (displayedQuestion.question_type) {
      case 'mcq':
      case 'image_mcq':
        return <MCQQuestion {...commonProps} />;
      case 'select_wrong':
        return <SelectWrongQuestion {...commonProps} />;
      case 'true_false':
      case 'myth_fact':
        return <TrueFalseQuestion {...commonProps} />;
      case 'matching':
        return <MatchingQuestion {...commonProps} />;
      case 'fill_blank':
        return <FillBlankQuestion {...commonProps} />;
      case 'ordering':
        return <OrderingQuestion {...commonProps} />;
      case 'swipe_yes_no':
        return <SwipeQuestion {...commonProps} />;
      case 'this_or_that':
        return <ThisOrThatQuestion {...commonProps} />;
      case 'story':
        return <StoryQuestion {...commonProps} />;
      case 'time_attack':
        return (
          <TimeAttackQuestion
            {...commonProps}
            timeLimit={5}
            onTimeUp={handleTimeUp}
          />
        );
      default:
        return <MCQQuestion {...commonProps} />;
    }
  };

  // ── Loading state ──
  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: worldColor + '06' }]}>
        <View style={styles.loadingContainer}>
          <View style={styles.loadingCard}>
            <View style={[styles.loadingSpinner, { borderColor: worldColor + '20', borderTopColor: worldColor }]} />
            <Text style={styles.loadingText}>Preparing your lesson...</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // ── Level complete — show results ──
  if (isComplete && result) {
    if (!showResults) {
      return (
        <SafeAreaView style={[styles.container, { backgroundColor: worldColor + '06' }]}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={worldColor} />
          </View>
        </SafeAreaView>
      );
    }

    return (
      <SafeAreaView style={[styles.container, { backgroundColor: result.passed ? '#F0FDF4' : '#FEF2F2' }]}>
        <StatusBar barStyle="dark-content" />

        {/* ── Background blobs ── */}
        <View style={[styles.resultBlob1, { backgroundColor: result.passed ? '#22C55E10' : '#EF444410' }]} />
        <View style={[styles.resultBlob2, { backgroundColor: result.passed ? '#22C55E08' : '#EF444408' }]} />

        <Animated.View style={[
          styles.resultContainer,
          {
            opacity: resultAnim,
            transform: [{ translateY: resultAnim.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }],
          },
        ]}>
          {/* Mascot */}
          <View style={styles.resultMascotWrap}>
            <View style={[styles.resultMascotGlow, {
              backgroundColor: result.passed ? '#22C55E12' : '#EF444412',
            }]} />
            <Image
              source={result.passed
                ? require('../../photos/mascott poses/cheerleader.png')
                : require('../../photos/mascott poses/oopsie.png')
              }
              style={styles.resultMascot}
              resizeMode="contain"
            />
          </View>

          {/* Title */}
          <Text style={[styles.resultTitle, { color: result.passed ? '#16A34A' : '#DC2626' }]}>
            {result.passed ? 'Level Complete!' : 'Keep Trying!'}
          </Text>

          {/* Stars */}
          {result.passed && (
            <View style={styles.starsRow}>
              {[1, 2, 3].map((star) => (
                <View key={star} style={[styles.starContainer, star <= result.stars && styles.starActive]}>
                  <Text style={styles.starIcon}>★</Text>
                </View>
              ))}
            </View>
          )}

          {/* Stats grid */}
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{result.score}%</Text>
              <Text style={styles.statLabel}>Score</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{result.questions_correct}/{result.total_questions}</Text>
              <Text style={styles.statLabel}>Correct</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[styles.statValue, { color: '#16A34A' }]}>+{result.xp_earned}</Text>
              <Text style={styles.statLabel}>XP</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[styles.statValue, { color: '#CA8A04' }]}>+{result.coins_earned}</Text>
              <Text style={styles.statLabel}>Coins</Text>
            </View>
          </View>

          {/* Badges */}
          {result.is_perfect && (
            <View style={styles.perfectBadge}>
              <Text style={styles.perfectBadgeIcon}>🏆</Text>
              <Text style={styles.perfectBadgeText}>Perfect Score!</Text>
            </View>
          )}
          {result.is_new_best && !result.is_perfect && (
            <View style={styles.newBestBadge}>
              <Text style={styles.newBestBadgeIcon}>🎯</Text>
              <Text style={styles.newBestBadgeText}>New Personal Best!</Text>
            </View>
          )}

          {/* Buttons */}
          <View style={styles.resultButtons}>
            {!result.passed && (
              <TouchableOpacity
                style={[styles.resultButton, styles.retryButton]}
                onPress={handleRetry}
              >
                <Text style={styles.retryButtonText}>Try Again</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.resultButton, styles.continueButton, { backgroundColor: worldColor }]}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.continueButtonText}>
                {result.passed ? 'Continue' : 'Back to Levels'}
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </SafeAreaView>
    );
  }

  // ── Main gameplay UI ──
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: '#FAFBFF' }]}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.exitButton} onPress={handleExit}>
          <Text style={styles.exitIcon}>×</Text>
        </TouchableOpacity>

        <View style={styles.progressBarContainer}>
          <Animated.View
            style={[
              styles.progressBarFill,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 100],
                  outputRange: ['0%', '100%'],
                }),
                backgroundColor: worldColor,
              }
            ]}
          />
        </View>

        {renderHearts()}
      </View>

      {/* Question counter */}
      <View style={styles.questionCounter}>
        <View style={styles.questionCounterLeft}>
          <Text style={styles.questionCounterText}>
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </Text>
        </View>
        <View style={[styles.scoreBadge, { backgroundColor: worldColor + '12' }]}>
          <Text style={[styles.scoreIcon, { color: worldColor }]}>⚡</Text>
          <Text style={[styles.scoreText, { color: worldColor }]}>{score}</Text>
        </View>
      </View>

      {/* Question */}
      <View style={styles.questionContainer}>
        {renderQuestion()}
      </View>

      {/* Feedback overlay */}
      {showFeedback && (
        <Animated.View
          style={[
            styles.feedbackOverlay,
            {
              opacity: feedbackAnim,
              backgroundColor: lastAnswerCorrect ? '#F0FDF4EE' : '#FEF2F2EE',
            }
          ]}
        >
          <View style={styles.feedbackContent}>
            <View style={[styles.feedbackIconCircle, { backgroundColor: lastAnswerCorrect ? '#22C55E' : '#EF4444' }]}>
              <Text style={styles.feedbackIconText}>
                {lastAnswerCorrect ? '✓' : '✗'}
              </Text>
            </View>
            <Text style={[styles.feedbackTitle, { color: lastAnswerCorrect ? '#16A34A' : '#DC2626' }]}>
              {lastAnswerCorrect ? 'Correct!' : 'Not quite!'}
            </Text>
            {feedbackQuestion?.explanation && (
              <Text style={styles.feedbackExplanation}>
                {feedbackQuestion.explanation}
              </Text>
            )}
            <TouchableOpacity
              style={[styles.feedbackButton, { backgroundColor: lastAnswerCorrect ? '#22C55E' : '#EF4444' }]}
              onPress={handleContinue}
            >
              <Text style={styles.feedbackButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}

      {/* Exit confirmation modal */}
      <Modal
        visible={showExitModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowExitModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalMascotWrap}>
              <Image
                source={require('../../photos/mascott poses/thinker.png')}
                style={styles.modalMascot}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.modalTitle}>Leave Lesson?</Text>
            <Text style={styles.modalText}>
              Your progress in this lesson won't be saved.
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalButtonCancel}
                onPress={() => setShowExitModal(false)}
              >
                <Text style={styles.modalButtonCancelText}>Stay</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButtonConfirm, { backgroundColor: worldColor }]}
                onPress={confirmExit}
              >
                <Text style={styles.modalButtonConfirmText}>Leave</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 10 : 8,
  },
  // ── Loading ──
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
    paddingHorizontal: 40,
  },
  loadingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 40,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  loadingSpinner: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 4,
    marginBottom: 8,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#64748B',
    fontWeight: '600',
  },
  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    paddingTop: Platform.OS === 'android' ? 14 : 10,
    marginTop: 8,
  },
  exitButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  exitIcon: {
    fontSize: 22,
    color: '#64748B',
    fontWeight: '600',
  },
  progressBarContainer: {
    flex: 1,
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 5,
  },
  heartsContainer: {
    flexDirection: 'row',
    marginLeft: 16,
    gap: 3,
  },
  heartIcon: {
    fontSize: 20,
    color: '#EF4444',
  },
  heartEmpty: {
    opacity: 0.25,
  },
  // ── Question counter ──
  questionCounter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
    marginTop: 8,
  },
  questionCounterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  questionCounterText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
    gap: 4,
  },
  scoreIcon: {
    fontSize: 14,
  },
  scoreText: {
    fontSize: 15,
    fontWeight: '800',
  },
  // ── Question ──
  questionContainer: {
    flex: 1,
    paddingHorizontal: 18,
    paddingBottom: 20,
    marginTop: 4,
  },
  // ── Feedback overlay ──
  feedbackOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    paddingBottom: 0,
  },
  feedbackContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 28,
    paddingBottom: Platform.OS === 'android' ? 32 : 40,
    paddingTop: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 12,
    minHeight: 280,
  },
  feedbackIconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  feedbackIconText: {
    fontSize: 34,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  feedbackTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  feedbackExplanation: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 26,
    lineHeight: 23,
    paddingHorizontal: 10,
    fontWeight: '500',
  },
  feedbackButton: {
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 16,
    minWidth: 200,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  feedbackButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  // ── Result screen ──
  resultBlob1: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    top: -50,
    right: -60,
  },
  resultBlob2: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    bottom: 100,
    left: -50,
  },
  resultContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    paddingTop: 30,
    paddingBottom: Platform.OS === 'android' ? 24 : 36,
  },
  resultMascotWrap: {
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  resultMascotGlow: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    top: -20,
  },
  resultMascot: {
    width: 150,
    height: 150,
  },
  resultTitle: {
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 24,
    letterSpacing: -0.3,
  },
  starsRow: {
    flexDirection: 'row',
    marginBottom: 28,
    gap: 14,
  },
  starContainer: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  starActive: {
    backgroundColor: '#FACC15',
    shadowColor: '#FACC15',
    shadowOpacity: 0.3,
  },
  starIcon: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 12,
  },
  statBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    minWidth: 90,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A2E',
    letterSpacing: -0.3,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
    fontWeight: '600',
  },
  perfectBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  perfectBadgeIcon: {
    fontSize: 18,
  },
  perfectBadgeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#92400E',
  },
  newBestBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#22C55E',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  newBestBadgeIcon: {
    fontSize: 18,
  },
  newBestBadgeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#166534',
  },
  resultButtons: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 16,
  },
  resultButton: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    minWidth: 140,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  retryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#EF4444',
  },
  retryButtonText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '700',
  },
  continueButton: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  // ── Exit modal ──
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 32,
    width: width * 0.85,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  modalMascotWrap: {
    marginBottom: 16,
  },
  modalMascot: {
    width: 100,
    height: 100,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A2E',
    marginBottom: 10,
    letterSpacing: -0.3,
  },
  modalText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 28,
    lineHeight: 22,
    fontWeight: '500',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  modalButtonCancel: {
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  modalButtonCancelText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748B',
  },
  modalButtonConfirm: {
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  modalButtonConfirmText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
