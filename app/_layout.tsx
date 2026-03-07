import { ConvexProvider } from "convex/react";
import { Slot } from "expo-router";
import { convex } from "../lib/convex";

export default function RootLayout() {
  return (
    <ConvexProvider client={convex}>
      <Slot />
    </ConvexProvider>
  );
}
