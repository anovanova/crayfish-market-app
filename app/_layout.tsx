import { Stack } from "expo-router";

export const unstable_settings = {
  anchor: "(auth)",
};

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(auth)"
        options={{ headerShown: false, title: "Login" }}
      />
    </Stack>
  );
}
