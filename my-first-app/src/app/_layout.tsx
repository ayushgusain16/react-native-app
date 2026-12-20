import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'My Tasks',
          headerTransparent: false,
        }}
      />
      <Stack.Screen name="details" options={{ title: 'Task Details' }} />
    </Stack>
  );
}
