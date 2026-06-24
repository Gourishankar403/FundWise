import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Animated,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { supabase } from '../lib/supabase';
import { useUserStore } from '../store/userStore';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'AssessmentQuiz'>;

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface AssessmentQuestion {
  id: string;
  world_id: string;
  question_type: string;
  question_text: string;
  question_subtext?: string;
  options: Array<{ id: string; text: string }>;
  correct_answer: string;
  explanation: string;
  difficulty: number;
  order_index: number;
}

type QuestionOption = { id: string; text: string };

interface QuizAnswer {
  worldId: string;
  questionId: string;
  isCorrect: boolean;
  timeTaken: number;
}

export default function AssessmentQuizScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useUserStore();
  
  const [questions, setQuestions] = useState<Array<AssessmentQuestion & { options: QuestionOption[] }>>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const latestAnswersRef = useRef<QuizAnswer[]>([]);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [showExplanation, setShowExplanation] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const { data, error } = await supabase
        .from('assessment_questions')
        .select('*')
        .eq('is_active', true)
        .order('order_index', { ascending: true });

      if (error) throw error;

      const normalizedQuestions = (data || [])
        .map((question): (AssessmentQuestion & { options: QuestionOption[] }) => {
          const rawOptions = Array.isArray(question.options) ? question.options : [];
          const normalizedOptions = rawOptions
            .map((option: any, index: number) => {
              if (typeof option === 'string') {
                return { id: String.fromCharCode(97 + index), text: option };
              }
              if (option && typeof option === 'object') {
                return {
                  id: String(option.id ?? String.fromCharCode(97 + index)),
                  text: String(option.text ?? option.label ?? option.value ?? ''),
                };
              }
              return null;
            })
            .filter((option: QuestionOption | null): option is QuestionOption => !!option && option.text.trim().length > 0);

          return {
            ...question,
            options: normalizedOptions,
          };
        })
        .filter((question) => question.question_text && question.options.length > 0);

      setQuestions(normalizedQuestions);
      setQuestionStartTime(Date.now());
    } catch (error) {
      console.error('Error loading questions:', error);
      Alert.alert('Error', 'Failed to load assessment questions');
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (optionId: string) => {
    if (showExplanation) return;
    setSelectedOption(optionId);
  };

  const handleNext = () => {
    if (!selectedOption) {
      Alert.alert('Select an Answer', 'Please select an option before continuing');
      return;
    }

    const currentQuestion = questions[currentIndex];
    const isCorrect = selectedOption === currentQuestion.correct_answer;
    const timeTaken = Date.now() - questionStartTime;

    const newAnswer: QuizAnswer = {
      worldId: currentQuestion.world_id,
      questionId: currentQuestion.id,
      isCorrect,
      timeTaken,
    };

    const updatedAnswers = [...answers, newAnswer];
    latestAnswersRef.current = updatedAnswers;
    setAnswers(updatedAnswers);
    setShowExplanation(true);
  };

  const handleContinue = () => {
    if (currentIndex < questions.length - 1) {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        setCurrentIndex(currentIndex + 1);
        setSelectedOption(null);
        setShowExplanation(false);
        setQuestionStartTime(Date.now());
        
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }).start();
      });
    } else {
      submitAssessment();
    }
  };

  const submitAssessment = async () => {
    if (!user) {
      Alert.alert('Error', 'Please sign in to save your assessment');
      return;
    }

    setSubmitting(true);

    try {
      const response = await supabase.functions.invoke('assess-user-level', {
        body: {
          userId: user.id,
          answers: latestAnswersRef.current.length > 0 ? latestAnswersRef.current : answers,
        },
      });

      if (response.error) throw response.error;

      const result = response.data;

      navigation.replace('AssessmentResult', {
        overallScore: result.overallScore,
        worldScores: result.worldScores,
        recommendedWorld: result.recommendedWorld,
        message: result.message,
      });
    } catch (error) {
      console.error('Error submitting assessment:', error);
      Alert.alert('Error', 'Failed to submit assessment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Image
            source={require('../../photos/mascott poses/thinker.png')}
            style={styles.loadingMascot}
            resizeMode="contain"
          />
          <ActivityIndicator size="large" color="#2E7D32" style={{ marginTop: 16 }} />
          <Text style={styles.loadingText}>Preparing your assessment...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (questions.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Image
            source={require('../../photos/mascott poses/Sad.png')}
            style={styles.loadingMascot}
            resizeMode="contain"
          />
          <Text style={styles.errorText}>No questions available right now</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={loadQuestions}
          >
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Knowledge Check</Text>
        <View style={styles.counterBadge}>
          <Text style={styles.questionCounter}>
            {currentIndex + 1}/{questions.length}
          </Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <Animated.View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>

      {/* Question Area — Scrollable to prevent overflow */}
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Animated.View style={[styles.questionCard, { opacity: fadeAnim }]}>
          <Image
            source={require('../../photos/mascott poses/professor1.png')}
            style={styles.mascotImage}
            resizeMode="contain"
          />

          <Text style={styles.questionText}>{currentQuestion.question_text}</Text>
          {currentQuestion.question_subtext && (
            <Text style={styles.questionSubtext}>{currentQuestion.question_subtext}</Text>
          )}

          {/* Options */}
          <View style={styles.optionsContainer}>
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === option.id;
              const isCorrect = option.id === currentQuestion.correct_answer;
              const showCorrect = showExplanation && isCorrect;
              const showWrong = showExplanation && isSelected && !isCorrect;
              const optionLabel = String.fromCharCode(65 + idx); // A, B, C, D

              return (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.optionButton,
                    isSelected && !showExplanation && styles.optionSelected,
                    showCorrect && styles.optionCorrect,
                    showWrong && styles.optionWrong,
                  ]}
                  onPress={() => handleOptionSelect(option.id)}
                  disabled={showExplanation}
                  activeOpacity={0.7}
                >
                  <View style={[
                    styles.optionLabel,
                    isSelected && !showExplanation && styles.optionLabelSelected,
                    showCorrect && styles.optionLabelCorrect,
                    showWrong && styles.optionLabelWrong,
                  ]}>
                    <Text style={[
                      styles.optionLabelText,
                      (isSelected || showCorrect || showWrong) && styles.optionLabelTextSelected,
                    ]}>
                      {showCorrect ? '✓' : showWrong ? '✗' : optionLabel}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.optionText,
                      (isSelected || showCorrect || showWrong) && styles.optionTextBold,
                    ]}
                    numberOfLines={3}
                  >
                    {option.text}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Explanation */}
          {showExplanation && (
            <View style={styles.explanationContainer}>
              <Text style={styles.explanationTitle}>
                {selectedOption === currentQuestion.correct_answer ? '🎉 Correct!' : '💡 Learn'}
              </Text>
              <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
            </View>
          )}
        </Animated.View>
      </ScrollView>

      {/* Footer Button */}
      <View style={styles.footer}>
        {!showExplanation ? (
          <TouchableOpacity
            style={[styles.actionButton, !selectedOption && styles.actionButtonDisabled]}
            onPress={handleNext}
            disabled={!selectedOption}
            activeOpacity={0.8}
          >
            <Text style={styles.actionButtonText}>Check Answer</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleContinue}
            disabled={submitting}
            activeOpacity={0.8}
          >
            {submitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.actionButtonText}>
                {currentIndex < questions.length - 1 ? 'Next Question →' : 'See My Results 🎯'}
              </Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9FF',
  },

  // ──── Header ────
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A202C',
  },
  counterBadge: {
    backgroundColor: '#E8F5E9',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  questionCounter: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '700',
  },

  // ──── Progress ────
  progressBarContainer: {
    height: 6,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 20,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#2E7D32',
    borderRadius: 3,
  },

  // ──── Scrollable Question Area ────
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
    paddingBottom: 16,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  mascotImage: {
    width: 64,
    height: 64,
    alignSelf: 'center',
    marginBottom: 12,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A202C',
    marginBottom: 6,
    lineHeight: 26,
  },
  questionSubtext: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 16,
    lineHeight: 20,
  },

  // ──── Options ────
  optionsContainer: {
    marginTop: 12,
    gap: 10,
  },
  optionButton: {
    backgroundColor: '#F7FAFC',
    borderRadius: 14,
    padding: 14,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionSelected: {
    borderColor: '#2E7D32',
    backgroundColor: '#E8F5E9',
  },
  optionCorrect: {
    borderColor: '#2E7D32',
    backgroundColor: '#C8E6C9',
  },
  optionWrong: {
    borderColor: '#E53E3E',
    backgroundColor: '#FED7D7',
  },
  optionLabel: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionLabelSelected: {
    backgroundColor: '#2E7D32',
  },
  optionLabelCorrect: {
    backgroundColor: '#2E7D32',
  },
  optionLabelWrong: {
    backgroundColor: '#E53E3E',
  },
  optionLabelText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4A5568',
  },
  optionLabelTextSelected: {
    color: '#FFFFFF',
  },
  optionText: {
    fontSize: 15,
    color: '#2D3748',
    flex: 1,
    lineHeight: 21,
  },
  optionTextBold: {
    fontWeight: '600',
  },

  // ──── Explanation ────
  explanationContainer: {
    marginTop: 16,
    padding: 14,
    backgroundColor: '#FFFDE7',
    borderRadius: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  explanationTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A202C',
    marginBottom: 6,
  },
  explanationText: {
    fontSize: 14,
    color: '#5D4037',
    lineHeight: 20,
  },

  // ──── Footer ────
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  actionButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  actionButtonDisabled: {
    backgroundColor: '#CBD5E0',
    shadowOpacity: 0,
  },
  actionButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // ──── Loading / Error ────
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  loadingMascot: {
    width: 120,
    height: 120,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#718096',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#E53E3E',
    textAlign: 'center',
    marginTop: 16,
  },
  retryButton: {
    marginTop: 16,
    backgroundColor: '#2E7D32',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 14,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
