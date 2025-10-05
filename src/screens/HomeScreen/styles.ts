import { SafeAreaView } from 'react-native-safe-area-context';
import styled from 'styled-components/native';

export const StyledSafeAreaView = styled(SafeAreaView)`
  flex: 1;
  background-color: #f0f2f5;
`;

export const ScrollContainer = styled.ScrollView.attrs({
  contentContainerStyle: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
})`
  width: 100%;
`;

export const Subtitle = styled.Text`
  font-size: 16px;
  color: #8e8e93;
  margin-bottom: 30px;
  text-align: center;
`;

export const InputContainer = styled.View`
  width: 100%;
  margin-bottom: 15px;
`;

export const Input = styled.TextInput`
  background-color: #ffffff;
  width: 100%;
  padding: 15px;
  border-radius: 10px;
  font-size: 16px;
  border: 1px solid #e0e0e0;
`;

export const TimeInputContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
`;

export const TimeInput = styled(InputContainer)`
  width: 48%;
`;

export const Label = styled.Text`
  font-size: 16px;
  color: #3c3c43;
  margin-bottom: 10px;
  align-self: flex-start;
`;

export const ButtonGroup = styled.View`
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 20px;
`;

export const ResultContainer = styled.View`
  width: 100%;
  background-color: #ffffff;
  border-radius: 10px;
  padding: 20px;
  margin-top: 20px;
  border: 1px solid #e8e8e8;
`;

export const ResultTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #007aff;
  margin-bottom: 10px;
`;

export const ResultText = styled.Text`
  font-size: 16px;
  line-height: 24px;
  color: #3c3c43;
`;

export const ErrorText = styled.Text`
  font-size: 14px;
  color: #ff3b30;
  margin-top: 15px;
`;

export const ValidationErrorText = styled.Text`
  font-size: 12px;
  color: #ff3b30;
  margin-top: 4px;
  margin-left: 4px;
`;

export const FeelingButtonContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
`;

export const FeelingButton = styled.TouchableOpacity<{ isSelected: boolean }>`
  flex: 1;
  padding: 12px;
  border-radius: 10px;
  align-items: center;
  margin: 0 5px;
  background-color: ${({ isSelected }: { isSelected: boolean }) => (isSelected ? '#007AFF' : '#FFFFFF')};
  border: 1px solid ${({ isSelected }: { isSelected: boolean }) => (isSelected ? '#007AFF' : '#E0E0E0')};
`;

export const FeelingButtonText = styled.Text<{ isSelected: boolean }>`
  font-size: 16px;
  font-weight: 600;
  color: ${({ isSelected }: { isSelected: boolean }) => (isSelected ? '#FFFFFF' : '#007AFF')};
`;