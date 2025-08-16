// app/hotelBooking.jsx
import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  FlatList,
  Image,
  Platform,
} from "react-native";
import { Stack, useRouter } from "expo-router";

const BG = "#0f1014";
const CARD = "#1a1c22";
const BORDER = "#2b2f3b";
const TXT = "#E8F0E8";
const SUB = "#AAB3A5";
const ACC = "#00fff7";

// ---- LOCAL IMAGES (must exist in /assets/images) ----
const IMGS = {
  grand: require("../assets/images/grand_united.png"),
  aquatic: require("../assets/images/aquatic_hotel.png"),
  vegas: require("../assets/images/vegas_hotel.png"),
  bangkok: require("../assets/images/golf-packages-a.png"),
  chiangmai: require("../assets/images/golf-packages-b.png"),
  phuket: require("../assets/images/golf-packages-c.png"),
};

// ---- DATA (all local images) ----
const HOTELS = [
  {
    id: "h1",
    title: "Grand United",
    city: "Bangkok",
    pricePerNight: 120,
    img: IMGS.grand,
    imgKey: "grand",
  },
  {
    id: "h2",
    title: "Aquatic Hotel",
    city: "Phuket",
    pricePerNight: 160,
    img: IMGS.aquatic,
    imgKey: "aquatic",
  },
  {
    id: "h3",
    title: "Vegas Hotel",
    city: "Pattaya",
    pricePerNight: 200,
    img: IMGS.vegas, // your file is vegas_hotel.png
    imgKey: "vegas",
  },
];

// Reuse local images for Golf packages too (keeps everything local).
const GOLF = [
  { id: "g1", title: "Package A", city: "Bangkok", pricePerNight: 250, img: IMGS.bangkok, imgKey: "bangkok" },
  { id: "g2", title: "Package B", city: "Chiang Mai", pricePerNight: 180, img: IMGS.chiangmai, imgKey: "chiangmai" },
  { id: "g3", title: "Package C", city: "Phuket", pricePerNight: 160, img: IMGS.phuket, imgKey: "phuket" },
];

export default function HotelBooking() {
  const router = useRouter();
  const [tab, setTab] = useState("hotels"); // "hotels" | "golf"
  const data = tab === "hotels" ? HOTELS : GOLF;

  const goDetail = (item) =>
    router.push({
      pathname: "/hotelBookingDetail",
      params: {
        id: item.id,
        title: item.title,
        city: item.city,
        price: String(item.pricePerNight),
        type: tab,
        imgKey: item.imgKey, // <-- tell the detail page which local image to show
      },
    });

  const Tile = ({ item }) => (
    <Pressable
      onPress={() => goDetail(item)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.96 }]}
      accessibilityRole="button"
    >
      {/* IMPORTANT: for local images use source={item.img}, not { uri: ... } */}
      <Image source={item.img} style={styles.image} />
      <View style={styles.cardBody}>
        <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">
          {item.title}
        </Text>
        <Text style={styles.sub} numberOfLines={1} ellipsizeMode="tail">
          {item.city}
        </Text>
        <Text style={styles.price}>${item.pricePerNight}/night</Text>
      </View>
    </Pressable>
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.screen}>
        <View style={styles.container}>
          {/* Member card (same style as your homepage) */}
          <View style={styles.memberBox}>
            <Text style={styles.memberTitle}>Member ID</Text>
            <Text style={styles.memberPoints}>5000 Points</Text>
          </View>

          {/* Tabs */}
          <View style={styles.tabRow}>
            <Pressable
              onPress={() => setTab("hotels")}
              style={[styles.tabBtn, tab === "hotels" && styles.tabActive]}
            >
              <Text style={[styles.tabText, tab === "hotels" && styles.tabTextActive]}>
                Hotels
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setTab("golf")}
              style={[styles.tabBtn, tab === "golf" && styles.tabActive]}
            >
              <Text style={[styles.tabText, tab === "golf" && styles.tabTextActive]}>
                Golf
              </Text>
            </Pressable>
          </View>

          {/* List */}
          <FlatList
            data={data}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => <Tile item={item} />}
            contentContainerStyle={{ paddingBottom: 100 }}
            ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
          />
        </View>

        {/* Footer Back -> homepage */}
        <Pressable
          onPress={() => router.replace("/homepage")}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.9 }]}
        >
          <Text style={{ color: "#000", fontWeight: "900" }}>Back</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BG },
  container: {
    flex: 1,
    alignSelf: "center",
    width: "92%",
    maxWidth: 960,
    paddingTop: 24,
  },

  memberBox: {
    backgroundColor: CARD,
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginTop: 20,
  },
  memberTitle: { color: TXT, fontWeight: "800" },
  memberPoints: { color: TXT, marginTop: 10 },

  tabRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
    marginTop: 16,
  },
  tabBtn: {
    flex: 1,
    backgroundColor: "#1c212b",
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    ...(Platform.OS === "web" ? { cursor: "pointer" } : null),
  },
  tabActive: { backgroundColor: "#232a38", borderColor: "#3a4356" },
  tabText: { color: SUB, fontWeight: "800" },
  tabTextActive: { color: ACC },

  card: {
    backgroundColor: CARD,
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 16,
    padding: 40,
    minHeight: 96,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  image: {
    width: "30%",
    height: "190%",
    borderRadius: 10,
    backgroundColor: "#0b0c0f",
    resizeMode: "cover",
  },
  cardBody: { flex: 1, minWidth: 0 },
  name: { color: TXT, fontWeight: "900", fontSize: 18 },
  sub: { color: SUB, marginTop: 2 },
  price: { color: ACC, fontWeight: "900", marginTop: 8, fontSize: 15 },

  backBtn: {
    position: "relative",
    marginBottom: 400,
    alignSelf: "center",
    backgroundColor: ACC,
    borderRadius: 18,
    paddingHorizontal: 40,
    paddingVertical: 20,
    ...(Platform.OS === "web" ? { cursor: "pointer" } : null),
  },
});
