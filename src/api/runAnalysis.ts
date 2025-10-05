import axios from 'axios';
import { AnalysisResponse, RunData } from '../types';

const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`;

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

// Prompt para buscar as instruções na IA
const buildPrompt = (data: RunData): string => {
  const { distance, minutes, seconds, feeling, weather } = data;
  const totalMinutes = parseInt(minutes, 10) + parseInt(seconds, 10) / 60;
  const pace = (totalMinutes / parseFloat(distance)).toFixed(2);

  return `
    Você é um treinador de corrida experiente, positivo e motivador.
    Analise o seguinte treino em até 80 palavras, como um parágrafo único para um diário ou post:
    - Distância: ${distance} km
    - Tempo: ${minutes} min e ${seconds} s
    - Pace: ${pace} min/km
    - Sensação: ${feeling}
    - Clima: ${weather}
    
    Instruções:
    1. Elogie o esforço, considerando a sensação e o clima.
    2. Comente positivamente sobre o desempenho.
    3. Dê uma dica curta para o próximo treino.
  `;
};

// Faz a requisição para buscar os dados e já faz o tratamento inicial
export const generateRunAnalysis = async (
  data: RunData
): Promise<AnalysisResponse> => {
  const prompt = buildPrompt(data);

  if (!API_KEY) {
    throw new Error('A chave de API do Gemini não está configurada. Reinicie o servidor do Metro.');
  }

  try {
    const response = await axios.post(
      GEMINI_API_URL,
      {
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': API_KEY,
        },
      }
    );

    const analysisText = response.data.candidates[0].content.parts[0].text;
    
    return { analise: analysisText };

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    if (axios.isAxiosError(error) && error.response) {
      console.error('API responded with:', error.response.data);
    }
    throw new Error('Falha ao se comunicar com a API do Gemini.');
  }
};

