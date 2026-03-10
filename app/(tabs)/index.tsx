import { useQuery } from "convex/react";
import { StyleSheet, Text, View } from "react-native";
import { api } from "../../convex/_generated/api";

export default function HomeScreen() {
  const greeting = useQuery(api.sample.getGreeting);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.greeting}>{greeting ?? "Loading..."}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  greeting: {
    fontSize: 16,
    color: "#666",
  },
});
