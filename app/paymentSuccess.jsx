// app/paymentSuccess.jsx
import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

const BG = "#0f1014", TXT = "#E8F0E8", SUB = "#AAB3A5", ACC = "#9AD84B";

export default function PaymentSuccess() {
  const { total = "0", title = "Selected Package" } = useLocalSearchParams();
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        <View style={styles.greenCircle}>
          <Text style={styles.check}>✓</Text>
        </View>
        <Text style={styles.title}>Payment Successful</Text>
        <Text style={styles.sub}>
          {title} • Total Paid: ${total}
        </Text>

        <Pressable
          onPress={() => router.replace("/homepage")}
          style={({ pressed }) => [styles.btn, pressed && { opacity: 0.92 }]}
        >
          <Text style={{ fontWeight: "900" }}>Go to Home</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    gap: 10,
  },
  greenCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#17e36a33",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#18e36a88",
    marginBottom: 6,
  },
  check: { color: ACC, fontSize: 64, fontWeight: "900" },
  title: { color: TXT, fontWeight: "900", fontSize: 22 },
  sub: { color: SUB, marginBottom: 8 },
  btn: { backgroundColor: ACC, paddingHorizontal: 18, paddingVertical: 8, borderRadius: 999 },
});
