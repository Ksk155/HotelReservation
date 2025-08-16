// app/statementsPage.jsx
import React from "react";
import { View, Text, SectionList, Pressable, StyleSheet } from "react-native";
import { useRouter, Stack } from "expo-router";

const BG = "#0f1014", CARD = "#1a1c22", BORDER = "#2b2f3b", TXT = "#E8F0E8", SUB = "#AAB3A5", ACC = "#25b5a6ff";

// ---- Grouped demo data (edit freely) ----
const SECTIONS = [
  {
    title: "2025-08-01",
    data: [
      { id: "s1",  description: "Hotel Booking – Bangkok",   points: -500 },
      { id: "s2",  description: "Reward Points Added",       points:  600 },
    ],
  },
  {
    title: "2025-07-25",
    data: [
      { id: "s3",  description: "Voucher Claim – 10% Hotel", points: -300 },
      { id: "s4",  description: "Golf Booking – Phuket",     points: -400 },
      { id: "s5",  description: "Transfer from Partner",     points:  800 },
    ],
  },
  {
    title: "2025-07-10",
    data: [
      { id: "s6",  description: "Hotel Booking – Chiang Mai", points: -450 },
      { id: "s7",  description: "Reward Points Added",        points: 1000 },
    ],
  },
  {
    title: "2025-06-30",
    data: [
      { id: "s8",  description: "Hotel Booking – Pattaya",   points: -520 },
      { id: "s9",  description: "Transfer from Friend",      points:  300 },
      { id: "s10", description: "Reward Points Adjust",      points:  150 },
      { id: "s11", description: "Hotel Booking – Hua Hin",   points: -390 },
    ],
  },
];

export default function StatementsPage() {
  const router = useRouter();

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.desc}>{item.description}</Text>
      <Text style={[styles.points, { color: item.points >= 0 ? ACC : "#ff5c5c" }]}>
        {item.points > 0 ? `+${item.points}` : item.points}
      </Text>
    </View>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={{ flex: 1, backgroundColor: BG, alignItems: "center" }}>
        <View style={{ width: "100%", maxWidth: 900 }}>
          {/* Title */}
          <View style={{ padding: 16, paddingBottom: 8 }}>
            <Text style={{ color: TXT, fontWeight: "800", fontSize: 18 }}>Statements</Text>
          </View>

          <SectionList
            sections={SECTIONS}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            renderSectionHeader={renderSectionHeader}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            SectionSeparatorComponent={() => <View style={{ height: 14 }} />}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}
            ListFooterComponent={
              <View style={{ alignItems: "center", paddingVertical: 20 }}>
                <Pressable
                  onPress={() => router.replace("/homepage")}
                  style={({ pressed }) => ({
                    backgroundColor: ACC,
                    paddingHorizontal: 20,
                    paddingVertical: 10,
                    borderRadius: 20,
                    opacity: pressed ? 0.9 : 1,
                  })}
                >
                  <Text style={{ color: "#000", fontWeight: "800" }}>Back to Home</Text>
                </Pressable>
              </View>
            }
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    backgroundColor: "#0f1218",
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  sectionTitle: { color: TXT, fontWeight: "800", fontSize: 12 },

  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: CARD,
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  desc: { color: TXT, fontWeight: "600", flex: 1, paddingRight: 10 },
  points: { fontWeight: "900", fontSize: 14 },
});
