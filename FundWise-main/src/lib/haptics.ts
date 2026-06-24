/**
 * Haptic feedback for accessibility and game-like feel.
 * Use: selection (picks, tabs), light (buttons), success/error (correct/wrong answers).
 */
import * as Haptics from 'expo-haptics';

export const haptics = {
  /** Light tap – option selected, tab changed, list item selected */
  selection() {
    Haptics.selectionAsync().catch(() => {});
  },

  /** Soft impact – generic button press */
  light() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  },

  /** Medium impact – important action (submit, continue) */
  medium() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
  },

  /** Correct answer / success */
  success() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  },

  /** Wrong answer / error */
  error() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
  },

  /** Warning – e.g. time running out, lose a heart */
  warning() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
  },
};
