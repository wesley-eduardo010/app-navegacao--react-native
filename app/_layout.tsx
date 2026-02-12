import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="Detalhes" options={{ title: 'Detalhes' }} />
      <Stack.Screen name="Sobre" options={{ title: 'Sobre' }} />
    </Stack>
  );
}


