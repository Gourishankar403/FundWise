import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { haptics } from '../../lib/haptics';
import { LevelQuestion, MCQOption } from '../../types';

const { width } = Dimensions.get('window');

interface StoryQuestionProps {
  question: LevelQuestion;
  onAnswer: (answer: string) => void;
  selectedAnswer: string | null;
  showFeedback: boolean;
  isCorrect: boolean;
  themeColor: string;
}

export default function StoryQuestion({
  question,
  onAnswer,
  selectedAnswer,
  showFeedback,
  isCorrect,
  themeColor,
}: StoryQuestionProps) {
  const [showFullStory, setShowFullStory] = useState(false);
  const options = question.options || [];
  const storyContent = question.story_content || {
    title: 'Story Challenge',
    narrative: question.question_subtext || '',
    scenario: question.question_text,
  };

  const getOptionStyle = (option: MCQOption) => {
    const isSelected = selectedAnswer === option.id;
    const isCorrectOption = option.id === question.correct_answer;

    if (!showFeedback) {
      return isSelected 
        ? [styles.option, styles.optionSelected, { borderColor: themeColor, backgroundColor: themeColor + '12' }] 
        : styles.option;
    }

    if (isCorrectOption) {
      return [styles.option, styles.optionCorrect];
    }
    if (isSelected && !isCorrectOption) {
      return [styles.option, styles.optionWrong];
    }
    return [styles.option, styles.optionFaded];
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Story Header */}
      <View style={[styles.storyHeader, { backgroundColor: themeColor + '15' }]}>
        <View style={styles.storyBadge}>
          <View style={[styles.storyIcon, { backgroundColor: themeColor }]}>
            <Text style={styles.storyIconText}>S</Text>
          </View>
          <Text style={[styles.storyBadgeText, { color: themeColor }]}>STORY MODE</Text>
        </View>
        <Text style={styles.storyTitle}>{storyContent.title}</Text>
      </View>

      {/* Narrative Card */}
      <View style={styles.narrativeCard}>
        <View style={styles.narrativeHeader}>
          <View style={styles.characterBubble}>
            <Text style={styles.characterText}>
              {storyContent.character || 'Narrator'}
            </Text>
          </View>
        </View>
        
        <Text 
          style={styles.narrativeText}
          numberOfLines={showFullStory ? undefined : 4}
        >
          {storyContent.narrative}
        </Text>
        
        {storyContent.narrative && storyContent.narrative.length > 200 && !showFullStory && (
          <TouchableOpacity 
            style={styles.readMoreButton}
            onPress={() => setShowFullStory(true)}
          >
            <Text style={[styles.readMoreText, { color: themeColor }]}>Read more</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Scenario/Question */}
      <View style={styles.scenarioCard}>
        <View style={styles.scenarioDecoration}>
          <View style={[styles.scenarioLine, { backgroundColor: themeColor }]} />
        </View>
        <Text style={styles.scenarioText}>{storyContent.scenario}</Text>
      </View>

      {/* Decision Prompt */}
      <View style={styles.decisionPrompt}>
        <Text style={styles.decisionText}>What would you do?</Text>
      </View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={option.id}
            style={getOptionStyle(option)}
            onPress={() => {
            if (!showFeedback) { haptics.selection(); onAnswer(option.id); }
          }}
            disabled={showFeedback}
            activeOpacity={0.7}
          >
            <View style={[styles.optionBadge, { backgroundColor: themeColor + '18' }]}>
              <Text style={[styles.optionBadgeText, { color: themeColor }]}>
                {String.fromCharCode(65 + index)}
              </Text>
            </View>
            
            <Text style={styles.optionText}>{option.text}</Text>
            
            {showFeedback && option.id === question.correct_answer && (
              <View style={styles.correctIndicator}>
                <Text style={styles.indicatorText}>✓</Text>
              </View>
            )}
            {showFeedback && selectedAnswer === option.id && option.id !== question.correct_answer && (
              <View style={styles.wrongIndicator}>
                <Text style={styles.indicatorText}>✗</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Outcome/Explanation */}
      {showFeedback && question.explanation && (
        <View style={[styles.outcomeCard, { borderColor: isCorrect ? '#22C55E' : '#EF4444' }]}>
          <View style={[styles.outcomeHeader, { backgroundColor: isCorrect ? '#22C55E' : '#EF4444' }]}>
            <Text style={styles.outcomeHeaderText}>
              {isCorrect ? 'Great Decision!' : 'Lesson Learned'}
            </Text>
          </View>
          <Text style={styles.outcomeText}>{question.explanation}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  storyHeader: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  storyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  storyIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyIconText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  storyBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  storyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A2E',
    lineHeight: 30,
  },
  narrativeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  narrativeHeader: {
    marginBottom: 14,
  },
  characterBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
  },
  characterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  narrativeText: {
    fontSize: 15,
    color: '#334155',
    lineHeight: 24,
    fontStyle: 'italic',
  },
  readMoreButton: {
    marginTop: 10,
    paddingVertical: 6,
  },
  readMoreText: {
    fontSize: 14,
    fontWeight: '600',
  },
  scenarioCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  scenarioDecoration: {
    marginRight: 14,
    paddingTop: 4,
  },
  scenarioLine: {
    width: 4,
    height: '100%',
    borderRadius: 2,
    minHeight: 40,
  },
  scenarioText: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    color: '#1A1A2E',
    lineHeight: 26,
  },
  decisionPrompt: {
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 10,
  },
  decisionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    letterSpacing: 0.5,
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  optionSelected: {
    borderWidth: 2,
    shadowOpacity: 0.08,
    elevation: 3,
  },
  optionCorrect: {
    backgroundColor: '#DCFCE7',
    borderColor: '#22C55E',
  },
  optionWrong: {
    backgroundColor: '#FEE2E2',
    borderColor: '#EF4444',
  },
  optionFaded: {
    opacity: 0.5,
  },
  optionBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  optionBadgeText: {
    fontSize: 15,
    fontWeight: '700',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A2E',
    lineHeight: 22,
    fontWeight: '500',
  },
  correctIndicator: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  wrongIndicator: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  indicatorText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  outcomeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 24,
    borderWidth: 2,
  },
  outcomeHeader: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  outcomeHeaderText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  outcomeText: {
    fontSize: 14,
    color: '#1A1A2E',
    lineHeight: 22,
    padding: 18,
  },
});
