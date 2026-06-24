import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { haptics } from '../../lib/haptics';
import { LevelQuestion } from '../../types';

const { width } = Dimensions.get('window');

interface OrderingQuestionProps {
  question: LevelQuestion;
  onAnswer: (answer: number[]) => void;
  selectedAnswer: number[] | null;
  showFeedback: boolean;
  isCorrect: boolean;
  themeColor: string;
}

export default function OrderingQuestion({
  question,
  onAnswer,
  selectedAnswer,
  showFeedback,
  isCorrect,
  themeColor,
}: OrderingQuestionProps) {
  const items = question.ordering_items || [];
  const correctOrder = question.ordering_correct || [];
  const [orderedItems, setOrderedItems] = useState<number[]>([]);
  const [availableItems, setAvailableItems] = useState<number[]>([]);

  // Initialize shuffled items
  useEffect(() => {
    const indices = items.map((_, i) => i);
    // Shuffle
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    setAvailableItems(indices);
    setOrderedItems([]);
  }, [items.length]);

  const handleSelectItem = (index: number) => {
    if (showFeedback) return;
    haptics.selection();
    // Move from available to ordered
    const newAvailable = availableItems.filter(i => i !== index);
    const newOrdered = [...orderedItems, index];
    
    setAvailableItems(newAvailable);
    setOrderedItems(newOrdered);
    
    // Auto submit when all items ordered
    if (newOrdered.length === items.length) {
      onAnswer(newOrdered);
    }
  };

  const handleRemoveItem = (index: number) => {
    if (showFeedback) return;
    haptics.selection();
    // Move from ordered back to available
    const newOrdered = orderedItems.filter(i => i !== index);
    const newAvailable = [...availableItems, index];
    
    setOrderedItems(newOrdered);
    setAvailableItems(newAvailable);
  };

  const handleReset = () => {
    haptics.light();
    const indices = items.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    setAvailableItems(indices);
    setOrderedItems([]);
  };

  const isPositionCorrect = (position: number) => {
    if (!showFeedback || orderedItems.length <= position) return null;
    return orderedItems[position] === correctOrder[position];
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Question Card */}
      <View style={styles.questionCard}>
        <View style={[styles.typeTag, { backgroundColor: themeColor + '18' }]}>
          <Text style={[styles.typeTagText, { color: themeColor }]}>Put in Order</Text>
        </View>
        <Text style={styles.questionText}>{question.question_text}</Text>
        {question.question_subtext && (
          <Text style={styles.questionSubtext}>{question.question_subtext}</Text>
        )}
      </View>
      
      {/* Ordered items area */}
      <View style={styles.orderedSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Order</Text>
          {orderedItems.length > 0 && !showFeedback && (
            <TouchableOpacity style={styles.resetLink} onPress={handleReset}>
              <Text style={[styles.resetLinkText, { color: themeColor }]}>Reset</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={[styles.orderedContainer, orderedItems.length === 0 && styles.orderedContainerEmpty]}>
          {orderedItems.length === 0 ? (
            <View style={styles.placeholderContainer}>
              <View style={styles.placeholderIcon}>
                <Text style={styles.placeholderIconText}>1</Text>
                <Text style={styles.placeholderIconText}>2</Text>
                <Text style={styles.placeholderIconText}>3</Text>
              </View>
              <Text style={styles.placeholderText}>
                Tap items below to add them in order
              </Text>
            </View>
          ) : (
            orderedItems.map((itemIndex, position) => {
              const posCorrect = isPositionCorrect(position);
              return (
                <TouchableOpacity
                  key={`ordered-${position}`}
                  style={[
                    styles.orderedItem,
                    { borderColor: themeColor + '60' },
                    showFeedback && posCorrect === true && styles.orderedItemCorrect,
                    showFeedback && posCorrect === false && styles.orderedItemWrong,
                  ]}
                  onPress={() => handleRemoveItem(itemIndex)}
                  disabled={showFeedback}
                  activeOpacity={0.8}
                >
                  <View style={[styles.orderNumber, { backgroundColor: showFeedback ? (posCorrect ? '#22C55E' : '#EF4444') : themeColor }]}>
                    <Text style={styles.orderNumberText}>{position + 1}</Text>
                  </View>
                  <Text style={styles.orderedItemText}>{items[itemIndex]}</Text>
                  {showFeedback && (
                    <Text style={[styles.feedbackIcon, { color: posCorrect ? '#22C55E' : '#EF4444' }]}>
                      {posCorrect ? '✓' : '✗'}
                    </Text>
                  )}
                  {!showFeedback && (
                    <View style={styles.removeButton}>
                      <Text style={styles.removeIcon}>✕</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })
          )}
        </View>
      </View>
      
      {/* Available items */}
      {availableItems.length > 0 && !showFeedback && (
        <View style={styles.availableSection}>
          <Text style={styles.sectionTitle}>Available Items</Text>
          <View style={styles.availableContainer}>
            {availableItems.map((itemIndex) => (
              <TouchableOpacity
                key={`available-${itemIndex}`}
                style={[styles.availableItem, { borderColor: themeColor + '30' }]}
                onPress={() => handleSelectItem(itemIndex)}
                activeOpacity={0.7}
              >
                <Text style={styles.availableItemText}>{items[itemIndex]}</Text>
                <View style={[styles.addButton, { backgroundColor: themeColor }]}>
                  <Text style={styles.addButtonText}>+</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
      
      {/* Show correct order when wrong */}
      {showFeedback && !isCorrect && (
        <View style={styles.correctOrderSection}>
          <Text style={styles.correctOrderTitle}>Correct Order:</Text>
          {correctOrder.map((itemIndex, position) => (
            <View key={`correct-${position}`} style={styles.correctOrderItem}>
              <View style={styles.correctOrderNumber}>
                <Text style={styles.correctOrderNumberText}>{position + 1}</Text>
              </View>
              <Text style={styles.correctOrderItemText}>{items[itemIndex]}</Text>
            </View>
          ))}
        </View>
      )}
      
      {/* Progress indicator */}
      <View style={styles.progressSection}>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { 
                width: `${(orderedItems.length / items.length) * 100}%`,
                backgroundColor: themeColor 
              }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>
          {orderedItems.length} of {items.length} placed
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  typeTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: 10,
  },
  typeTagText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  questionText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1A1A2E',
    lineHeight: 25,
  },
  questionSubtext: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 6,
  },
  orderedSection: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  resetLink: {
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  resetLinkText: {
    fontSize: 13,
    fontWeight: '600',
  },
  orderedContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    minHeight: 100,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  orderedContainerEmpty: {
    borderStyle: 'dashed',
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  placeholderIcon: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  placeholderIconText: {
    fontSize: 18,
    color: '#CBD5E1',
    fontWeight: '700',
  },
  placeholderText: {
    fontSize: 14,
    color: '#94A3B8',
    fontStyle: 'italic',
  },
  orderedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 2,
  },
  orderedItemCorrect: {
    backgroundColor: '#DCFCE7',
    borderColor: '#22C55E',
  },
  orderedItemWrong: {
    backgroundColor: '#FEE2E2',
    borderColor: '#EF4444',
  },
  orderNumber: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  orderNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  orderedItemText: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A2E',
    fontWeight: '500',
  },
  feedbackIcon: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  removeButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeIcon: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },
  availableSection: {
    marginBottom: 20,
  },
  availableContainer: {
    gap: 10,
    marginTop: 10,
  },
  availableItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  availableItemText: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A2E',
    fontWeight: '500',
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  correctOrderSection: {
    backgroundColor: '#DCFCE7',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  correctOrderTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#166534',
    marginBottom: 14,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  correctOrderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#BBF7D0',
  },
  correctOrderNumber: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  correctOrderNumberText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  correctOrderItemText: {
    fontSize: 14,
    color: '#166534',
    flex: 1,
    fontWeight: '500',
  },
  progressSection: {
    alignItems: 'center',
    marginTop: 8,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
});
