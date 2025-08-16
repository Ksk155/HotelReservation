// app/homepage.jsx
import React from "react";
import { View, Text, StyleSheet, Pressable, Platform } from "react-native";
import { Stack, useRouter } from "expo-router";
import { useAuth } from "./_layout"; // reads the signed-in user

const BG = "#0e1014";
const CARD = "#171a20";
const TILE = "#1e222b";
const BORDER = "#2c3340";
const TXT = "#e8f0e8";
const SUB = "#a8b0b8";
const ACC = "#9AD84B";

export default function HomePage() {
  const router = useRouter();
  const { current } = useAuth(); // ← updates automatically after signUp / edit

  // Safe fallbacks in case any field is missing
  const name = current?.fullName || "Member Name";
  const tier = current?.tier || "Member";
  const memberId = current?.memberId || "ID000000";
  const clientId = current?.clientId || "C000000";
  const points = typeof current?.points === "number" ? current.points : 0;
  const since = current?.since || "09/28";

  const go = (path) => () => router.push(path);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.screen}>
        {/* Membership Card — shows live data from current */}
        <View style={styles.memberCard}>
          <Text style={styles.memberTitle}>Cimso Membership</Text>

          <View style={styles.memberRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.memberName}>{name}</Text>
              <Text style={styles.memberTier}>{tier}</Text>
              <Text style={styles.memberDate}>{since}</Text>
            </View>

            <View style={styles.memberRight}>
              <Text style={styles.memberCode}>{memberId}</Text>
              <Text style={styles.memberClient}>{clientId}</Text>
              <Text style={styles.memberPoints}>{points} Points</Text>
            </View>
          </View>
        </View>

        {/* 4 categories */}
        <View style={styles.grid}>
          <Tile label="Hotel Booking" onPress={go("/hotelBooking")} />
          <Tile label="Reservations" onPress={go("/reservationPage")} />
          <Tile label="Statements" onPress={go("/statementsPage")} />
          <Tile label="Vouchers" onPress={go("/vouchers")} />
        </View>

        {/* Back to Profile */}
        <Pressable onPress={() => router.push("/profile")} style={styles.backBtn}>
          <Text style={styles.backTxt}>Back</Text>
        </Pressable>
      </View>
    </>
  );
}

function Tile({ label, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        pressed && { transform: [{ scale: 0.98 }], opacity: 0.95 },
      ]}
    >
      <Text style={styles.tileText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
    paddingHorizontal: 18,
    paddingTop: 18,
    alignItems: "center",
  },

  memberCard: {
    width: "100%",
    maxWidth: 950,
    backgroundColor: CARD,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 16,
    marginBottom: 18,
  },
  memberTitle: { color: TXT, fontWeight: "900", fontSize: 18, marginBottom: 8 },
  memberRow: { flexDirection: "row", alignItems: "flex-end" },

  memberName: { color: TXT, fontWeight: "800", fontSize: 18 },
  memberTier: { color: SUB, marginTop: 2 },
  memberDate: { color: SUB, marginTop: 2 },

  memberRight: { alignItems: "flex-end" },
  memberCode: { color: TXT, fontWeight: "900" },
  memberClient: { color: SUB, marginTop: 2 },
  memberPoints: { color: ACC, fontWeight: "900", marginTop: 6 },

  grid: {
    width: "100%",
    maxWidth: 950,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 18,
  },
  tile: {
    width: "48%",
    height: 110,
    borderRadius: 16,
    backgroundColor: TILE,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    ...(Platform.OS === "web" ? { cursor: "pointer" } : null),
  },
  tileText: {
    color: "#7EF1E7",
    fontWeight: "900",
    letterSpacing: 0.3,
  },

  backBtn: {
    marginTop: 22,
    backgroundColor: "#1d3436",
    borderColor: "#1e6e6a",
    borderWidth: 1,
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 999,
    shadowColor: "#00e7d4",
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
  },
  backTxt: { color: "#9bf6ef", fontWeight: "900" },
});
