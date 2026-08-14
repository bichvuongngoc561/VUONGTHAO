import { QuizHistoryItem, QuizResult } from '../types';
import { getGradeClassification } from '../components/CertificateOfAchievement';

const STORAGE_KEY = 'gash_chem10_quiz_history';

/**
 * Get all history items from localStorage
 */
export function getQuizHistory(): QuizHistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (err) {
    console.error('Failed to load quiz history from localStorage:', err);
  }
  return [];
}

/**
 * Save a new quiz result to history
 */
export function saveQuizResultToHistory(result: QuizResult): QuizHistoryItem {
  const history = getQuizHistory();
  const gradeMeta = getGradeClassification(result.score10);

  const newId = result.id || `VT-${Date.now().toString().slice(-6)}`;
  const newItem: QuizHistoryItem = {
    ...result,
    id: newId,
    rank: gradeMeta.rank
  };

  // Prepend so latest is first
  const updated = [newItem, ...history];
  
  // Cap at 100 entries to maintain performance
  const capped = updated.slice(0, 100);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(capped));
  } catch (err) {
    console.error('Failed to save quiz history:', err);
  }

  return newItem;
}

/**
 * Delete a specific record by ID
 */
export function deleteHistoryItem(id: string): QuizHistoryItem[] {
  const history = getQuizHistory();
  const updated = history.filter(item => item.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to update history after delete:', err);
  }
  return updated;
}

/**
 * Clear all quiz history
 */
export function clearAllQuizHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear quiz history:', err);
  }
}
