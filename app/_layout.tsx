import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import React from 'react';

const queryClient = new QueryClient();

// Layout da aplicação, sendo passado o provider do react-query para dar acesso aos dados
// Também aplicado as screens do layout atual
export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerTitle: 'Corre.IA',
            headerLargeTitle: false,
            
          }}
        />
      </Stack>
    </QueryClientProvider>
  );
}