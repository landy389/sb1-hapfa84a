import { Stack } from 'expo-router';

export default function MerchantLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="dashboard" />
      <Stack.Screen name="services" />
      <Stack.Screen name="add-service" />
      <Stack.Screen name="team" />
      <Stack.Screen name="settings" />
    </Stack>
  );
}