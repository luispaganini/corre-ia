import { runDataSchema } from '@/src/schemas/runDataSchema';
import React, { useState } from 'react';
import { ActivityIndicator, Button, Keyboard, View } from 'react-native';
import { useRunAnalysis } from '../../hooks/useRunAnalysis';
import { RunData } from '../../types';
import * as S from './styles';

type FormErrors = Partial<Record<keyof RunData, string>>;

export const HomeScreen = () => {
  //Dados do formulário
  const [formData, setFormData] = useState<Partial<RunData>>({
    distance: '',
    minutes: '',
    seconds: '',
    feeling: undefined,
    weather: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  // Dados das requisições feitas pelo react-query
  const { mutate, data, isPending, isError } = useRunAnalysis();

  const handleInputChange = (field: keyof RunData, value: string) => {
    if (field === 'distance' || field === 'minutes' || field === 'seconds') {
      setFormData((prev) => ({ ...prev, [field]: value.replace(/[^0-9]/g, '') }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleSelectSensation = (value: RunData['feeling']) => {
    setFormData((prev) => ({ ...prev, feeling: value }));
  };

  // Fazendo validação do formulário e criando a requisição para a API generativa(IA)
  const handleSubmit = () => {
    Keyboard.dismiss();
    setErrors({});

    const validationResult = runDataSchema.safeParse(formData);

    if (!validationResult.success) {
      const formattedErrors: FormErrors = {};
      validationResult.error.errors.forEach((err) => {
        formattedErrors[err.path[0] as keyof RunData] = err.message;
      });
      setErrors(formattedErrors);
      return;
    }

    mutate(validationResult.data);
  };

  return (
    <S.StyledSafeAreaView>
      <S.ScrollContainer keyboardShouldPersistTaps="handled">

        <S.Subtitle>A sua análise de corrida inteligente</S.Subtitle>

        <S.InputContainer>
          <S.Input
            placeholder="Distância (em km)"
            keyboardType="numeric"
            value={formData.distance}
            onChangeText={(text: string) => handleInputChange('distance', text)}
          />
          {errors.distance && <S.ValidationErrorText>{errors.distance}</S.ValidationErrorText>}
        </S.InputContainer>

        <S.TimeInputContainer>
          <S.TimeInput>
            <S.Input
              placeholder="Minutos"
              keyboardType="numeric"
              value={formData.minutes}
              onChangeText={(text: string) => handleInputChange('minutes', text)}
            />
            {errors.minutes && <S.ValidationErrorText>{errors.minutes}</S.ValidationErrorText>}
          </S.TimeInput>
          <S.TimeInput>
            <S.Input
              placeholder="Segundos"
              keyboardType="numeric"
              value={formData.seconds}
              onChangeText={(text: string) => handleInputChange('seconds', text)}
            />
            {errors.seconds && <S.ValidationErrorText>{errors.seconds}</S.ValidationErrorText>}
          </S.TimeInput>
        </S.TimeInputContainer>

        <View style={{ width: '100%', marginBottom: 15 }}>
          <S.Label>Como foi sua sensação no treino?</S.Label>
          <S.FeelingButtonContainer>
            <S.FeelingButton isSelected={formData.feeling === 'Fácil'} onPress={() => handleSelectSensation('Fácil')}>
              <S.FeelingButtonText isSelected={formData.feeling === 'Fácil'}>Fácil</S.FeelingButtonText>
            </S.FeelingButton>
            <S.FeelingButton isSelected={formData.feeling === 'Moderado'} onPress={() => handleSelectSensation('Moderado')}>
              <S.FeelingButtonText isSelected={formData.feeling === 'Moderado'}>Moderado</S.FeelingButtonText>
            </S.FeelingButton>
            <S.FeelingButton isSelected={formData.feeling === 'Difícil'} onPress={() => handleSelectSensation('Difícil')}>
              <S.FeelingButtonText isSelected={formData.feeling === 'Difícil'}>Difícil</S.FeelingButtonText>
            </S.FeelingButton>
          </S.FeelingButtonContainer>
          {errors.feeling && <S.ValidationErrorText>{errors.feeling}</S.ValidationErrorText>}
        </View>

        <S.InputContainer>
          <S.Input
            placeholder="Condições do clima (ex: ensolarado)"
            value={formData.weather}
            onChangeText={(text: string) => handleInputChange('weather', text)}
            returnKeyType="done"
          />
          {errors.weather && <S.ValidationErrorText>{errors.weather}</S.ValidationErrorText>}
        </S.InputContainer>

        <Button title={isPending ? "Gerando..." : "Gerar Análise"} onPress={handleSubmit} disabled={isPending} />

        {isPending && <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />}

        {isError && <S.ErrorText>Ocorreu um erro ao gerar a análise. Tente novamente.</S.ErrorText>}

        {data && !isPending && (
          <S.ResultContainer>
            <S.ResultTitle>Análise do seu Treino:</S.ResultTitle>
            <S.ResultText>{data.analise}</S.ResultText>
          </S.ResultContainer>
        )}
      </S.ScrollContainer>
    </S.StyledSafeAreaView>
  );
}