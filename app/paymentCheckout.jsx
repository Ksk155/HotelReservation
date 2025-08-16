// app/paymentCheckout.jsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Image,
  Platform,
  ScrollView,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

const BG = "#0f1014",
  CARD = "#1a1c22",
  BORDER = "#2b2f3b",
  TXT = "#E8F0E8",
  SUB = "#AAB3A5",
  ACC = "#9AD84B",
  TEAL = "#25b5a6";

// LOCAL image
const LOCAL = {
  methods: require("../assets/images/payment-methods.png"),
};

export default function PaymentCheckout() {
  const router = useRouter();
  const {
    title = "Your Booking",
    city = "",
    total = "0",
    nights = "1",
    guests = "2",
    bed = "double",
    breakfast = "yes",
    checkIn = "",
    checkOut = "",
  } = useLocalSearchParams();

  const [method, setMethod] = useState("card");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const pay = () => {
    router.replace({
      pathname: "/paymentSuccess",
      params: { title, total, method },
    });
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView style={styles.page} contentContainerStyle={styles.pageContent}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={[styles.backBtn, Platform.OS === "web" ? { cursor: "pointer" } : null]}
          >
            <Text style={{ color: TXT, fontWeight: "900" }}>← Back</Text>
          </Pressable>
          <Text style={styles.headerText}>Checkout</Text>
        </View>

        {/* Summary */}
        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>{title}</Text>
          <Text style={styles.summaryLine}>
            {city ? `${city} • ` : ""}
            {nights} night{Number(nights) > 1 ? "s" : ""} • {guests} guest
            {Number(guests) > 1 ? "s" : ""}
          </Text>
          <Text style={styles.summaryLine}>
            Bed: {bed === "double" ? "Double" : "Twin"} • Breakfast:{" "}
            {breakfast === "yes" ? "Included" : "No"}
          </Text>
          {(checkIn || checkOut) && (
            <Text style={styles.summaryLine}>
              {checkIn ? `Check-in: ${checkIn}` : ""} {checkOut ? ` ·  Check-out: ${checkOut}` : ""}
            </Text>
          )}
          <View style={styles.totalRow}>
            <Text style={{ color: TXT, fontWeight: "900" }}>TOTAL</Text>
            <Text style={{ color: ACC, fontWeight: "900", fontSize: 18 }}>${total}</Text>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.card}>
          <Text style={styles.blockTitle}>Payment Method</Text>

          <View style={styles.methodRow}>
            <Radio label="Card" active={method === "card"} onPress={() => setMethod("card")} />
            <Radio label="Bank Transfer" active={method === "bank"} onPress={() => setMethod("bank")} />
          </View>

          {method === "card" && (
            <View>
              {/* SCROLLABLE LOGO PANEL */}
              <View style={styles.logoScrollBox}>
                <ScrollView
                  style={{ flex: 1 }}
                  contentContainerStyle={{ paddingVertical: 8 }}
                  showsVerticalScrollIndicator
                  nestedScrollEnabled
                >
                  {/* Give the image a tall height so the user can scroll to view it */}
                  <Image source={LOCAL.methods} style={styles.logoTall} />
                </ScrollView>
              </View>

              <Text style={styles.label}>Name on card</Text>
              <TextInput
                value={cardName}
                onChangeText={setCardName}
                placeholder="Jane Appleseed"
                placeholderTextColor="#6f7787"
                style={styles.input}
              />

              <Text style={styles.label}>Card number</Text>
              <TextInput
                value={cardNumber}
                onChangeText={setCardNumber}
                placeholder="1234 5678 9012 3456"
                keyboardType="numeric"
                placeholderTextColor="#6f7787"
                style={styles.input}
              />

              <View style={{ flexDirection: "row", gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>Expiry (MM/YY)</Text>
                  <TextInput
                    value={cardExp}
                    onChangeText={setCardExp}
                    placeholder="09/28"
                    placeholderTextColor="#6f7787"
                    style={styles.input}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>CVV</Text>
                  <TextInput
                    value={cardCvv}
                    onChangeText={setCardCvv}
                    placeholder="123"
                    keyboardType="numeric"
                    placeholderTextColor="#6f7787"
                    style={styles.input}
                  />
                </View>
              </View>
            </View>
          )}

          {method === "bank" && (
            <View>
              {/* Reuse same scrollable box if you want to show the bank logos too */}
              <View style={styles.logoScrollBox}>
                <ScrollView
                  style={{ flex: 1 }}
                  contentContainerStyle={{ paddingVertical: 8 }}
                  showsVerticalScrollIndicator
                  nestedScrollEnabled
                >
                  <Image source={LOCAL.methods} style={styles.logoTall} />
                </ScrollView>
              </View>

              <Text style={[styles.label, { marginTop: 8 }]}>
                Transfer to a bank shown above and tap “Confirm Payment”.
              </Text>
              <View style={styles.bankDetails}>
                <Row label="Account name" value="CIMSO Co., Ltd." />
                <Row label="Account number" value="123-4-56789-0" />
                <Row label="Amount" value={`$${total}`} />
                <Row label="Reference" value={`BOOK-${Date.now().toString().slice(-6)}`} />
              </View>
            </View>
          )}
        </View>

        <Pressable onPress={pay} style={({ pressed }) => [styles.payBtn, pressed && { opacity: 0.95 }]}>
          <Text style={{ color: "#0b0c0f", fontWeight: "900" }}>
            {method === "card" ? "Pay Now" : "Confirm Payment"}
          </Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

function Radio({ label, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.radio, pressed && { opacity: 0.9 }]}>
      <View style={[styles.radioOuter, active && { borderColor: ACC }]}>
        {active ? <View style={styles.radioDot} /> : null}
      </View>
      <Text style={{ color: active ? ACC : SUB, fontWeight: "800" }}>{label}</Text>
    </Pressable>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={{ color: SUB }}>{label}</Text>
      <Text style={{ color: TXT, fontWeight: "800" }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: BG,
    ...(Platform.OS === "web" ? { width: "100vw", minHeight: "100vh" } : {}),
  },
  pageContent: {
    flexGrow: 1,
    alignItems: "stretch",
    padding: 0,
  },
  header: {
    backgroundColor: "#1b8e2f30",
    borderRadius: 0,
    padding: 10,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  backBtn: {
    backgroundColor: "#1b2130",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  headerText: { color: "#c6ff9b", fontWeight: "800", fontSize: 16 },
  summary: {
    backgroundColor: CARD,
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 0,
    padding: 14,
    marginBottom: 12,
  },
  summaryTitle: { color: TXT, fontWeight: "900", fontSize: 18 },
  summaryLine: { color: SUB, marginTop: 4 },
  totalRow: {
    marginTop: 10,
    borderTopColor: BORDER,
    borderTopWidth: 1,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: CARD,
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 0,
    padding: 14,
  },
  blockTitle: { color: TXT, fontWeight: "900", marginBottom: 8 },
  methodRow: {
    flexDirection: "row",
    gap: 18,
    marginBottom: 12,
  },
  radio: { flexDirection: "row", alignItems: "center", gap: 8 },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#5a6273",
    alignItems: "center",
    justifyContent: "center",
  },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: ACC },

  /* NEW: scrollable logo area */
  logoScrollBox: {
    height: 220,           // visible window; adjust if you want more/less
    backgroundColor: "#121620",
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
  },
  logoTall: {
    width: "100%",
    height: 700,           // make it tall so the user can scroll to see all logos
    resizeMode: "contain",
  },

  label: { color: SUB, fontWeight: "700", marginTop: 6 },
  input: {
    backgroundColor: "#141821",
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 10,
    color: TXT,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginTop: 6,
  },
  bankDetails: {
    backgroundColor: "#141821",
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    gap: 8,
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  payBtn: {
    backgroundColor: TEAL,
    borderRadius: 0,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 14,
  },
});
