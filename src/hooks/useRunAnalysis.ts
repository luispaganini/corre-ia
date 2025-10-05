import { useMutation } from '@tanstack/react-query';
import { generateRunAnalysis } from '../api/runAnalysis';

// Hook para fazer as requisições e ter todo o controle de requests com o react-query
export const useRunAnalysis = () => {
  return useMutation({
    mutationFn: generateRunAnalysis,
  });
};