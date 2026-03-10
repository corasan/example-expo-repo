import { Stack } from "expo-router";
import ConvexClientProvider from "../providers/ConvexProvider";

export default function RootLayout() {
  return (
    <ConvexClientProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </ConvexClientProvider>
  );
}
