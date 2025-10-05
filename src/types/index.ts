export type RunData = {
  distance: string;
  minutes: string;
  seconds: string;
  feeling: 'Fácil' | 'Moderado' | 'Difícil' | '';
  weather: string;
};

export type AnalysisResponse = {
  analise: string;
};