import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Interfaz 1' }} />
      <Stack.Screen name="interfaz2" options={{ title: 'Interfaz 2' }} />
      <Stack.Screen name="interfaz3" options={{ title: 'Interfaz 3' }} />
      <Stack.Screen name="interfaz4" options={{ title: 'Interfaz 4' }} />
      <Stack.Screen name="interfaz5" options={{ title: 'Interfaz 5' }} />
    </Stack>
  );
}