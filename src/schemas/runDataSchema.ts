import { z } from 'zod';

// Schema de validação dos inputs
export const runDataSchema = z.object({
  distance: z
    .string()
    .min(1, { message: "Distância é obrigatória" })
    .regex(/^[0-9]+$/, { message: "Apenas números" }),
  minutes: z
    .string()
    .min(1, { message: "Minutos são obrigatórios" })
    .regex(/^[0-9]+$/, { message: "Apenas números" })
    .refine((val) => parseInt(val, 10) < 60, { message: "Valor inválido" }),
  seconds: z
    .string()
    .min(1, { message: "Segundos são obrigatórios" })
    .regex(/^[0-9]+$/, { message: "Apenas números" })
    .refine((val) => parseInt(val, 10) < 60, { message: "Valor inválido" }),
  feeling: z
    .enum(['Fácil', 'Moderado', 'Difícil'], {
      errorMap: () => ({ message: "Selecione uma sensação" }),
    }),
  weather: z
    .string()
    .min(3, { message: "Clima deve ter no mínimo 3 caracteres" }),
});

export type RunData = z.infer<typeof runDataSchema>;

export type AnalysisResponse = {
  analise: string;
};

