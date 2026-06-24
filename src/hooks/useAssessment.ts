import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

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

interface UserAssessment {
  id: string;
  user_id: string;
  answers: any[];
  world_scores: any[];
  overall_score: number;
  recommended_world_id: string;
  completed_at: string;
}

export function useAssessment() {
  const queryClient = useQueryClient();

  // Fetch assessment questions
  const {
    data: questions,
    isLoading: loadingQuestions,
    error: questionsError,
  } = useQuery({
    queryKey: ['assessment-questions'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('assessment_questions')
        .select('*')
        .eq('is_active', true)
        .order('order_index', { ascending: true });

      if (error) throw error;
      return data as AssessmentQuestion[];
    },
  });

  // Fetch user's assessment history
  const {
    data: userAssessments,
    isLoading: loadingAssessments,
    error: assessmentsError,
  } = useQuery({
    queryKey: ['user-assessments'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from('user_assessments')
        .select('*')
        .eq('user_id', user.id)
        .order('completed_at', { ascending: false });

      if (error) throw error;
      return data as UserAssessment[];
    },
  });

  // Submit assessment
  const submitAssessment = useMutation({
    mutationFn: async (answers: any[]) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const response = await supabase.functions.invoke('assess-user-level', {
        body: { userId: user.id, answers },
      });

      if (response.error) throw response.error;
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-assessments'] });
      queryClient.invalidateQueries({ queryKey: ['user-world-progress'] });
      queryClient.invalidateQueries({ queryKey: ['user-level-progress'] });
    },
  });

  return {
    questions,
    loadingQuestions,
    questionsError,
    userAssessments,
    loadingAssessments,
    assessmentsError,
    submitAssessment: submitAssessment.mutate,
    isSubmitting: submitAssessment.isPending,
    submitError: submitAssessment.error,
  };
}
