// app/hotelBookingDetail.jsx
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Image,
  Switch,
  Platform,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

const BG = "#0f1014",
  CARD = "#1a1c22",
  BORDER = "#2b2f3b",
  TXT = "#E8F0E8",
  SUB = "#AAB3A5",
  ACC = "#9AD84B";

const IMGS = {
  grand: require("../assets/images/grand_united.png"),
  aquatic: require("../assets/images/aquatic_hotel.png"),
  vegas: require("../assets/images/vegas_hotel.png"),
  bangkok: require("../assets/images/golf-packages-a.png"),
  chiangmai: require("../assets/images/golf-packages-b.png"),
  phuket: require("../assets/images/golf-packages-c.png"),
};

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6];

const BED_UPCHARGE = {
  double: 15,
  twin: 0,
};
const EXTRA_GUEST_FEE = 20;
const BREAKFAST_FEE = 10;

export default function HotelBookingDetail() {
  const {
    title = "Ocean View Resort",
    city = "Phuket",
    price = "120",
    imgKey = "grand",
  } = useLocalSearchParams();

  const heroImg = IMGS[imgKey] || IMGS.grand;
  const base = Number(price) || 0;

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [days, setDays] = useState(2);
  const [guests, setGuests] = useState(2);
  const [guestOpen, setGuestOpen] = useState(false);
  const [bed, setBed] = useState("double");
  const [breakfast, setBreakfast] = useState(true);

  const router = useRouter();

  const breakdown = useMemo(() => {
    const bedUp = BED_UPCHARGE[bed] || 0;
    const extraGuests = Math.max(0, guests - 2);
    const extraGuestsUp = extraGuests * EXTRA_GUEST_FEE;
    const breakfastUp = breakfast ? BREAKFAST_FEE : 0;
    const nightly = base + bedUp + extraGuestsUp + breakfastUp;
    const total = Math.max(1, days) * nightly;
    return { bedUp, extraGuests, extraGuestsUp, breakfastUp, nightly, total };
  }, [base, bed, guests, breakfast, days]);

  const proceed = () => {
    router.push({
      pathname: "/paymentCheckout",
      params: {
        title,
        city,
        total: String(breakdown.total),
        nights: String(days),
        guests: String(guests),
        bed,
        breakfast: breakfast ? "yes" : "no",
        checkIn,
        checkOut,
      },
    });
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={{ flex: 1, backgroundColor: BG }}>
        
        {/* Back Button */}
        <Pressable
          onPress={() => router.push("/hotelBooking")}
          style={styles.backBtn}
        >
          <Text style={styles.backTxt}>← Back</Text>
        </Pressable>

        <View style={styles.headerBar}>
          <Text style={styles.headerText}>{title}</Text>
        </View>

        <View style={styles.container}>
          <Image source={heroImg} style={styles.hero} />
          <Text style={styles.hotelName}>{title}</Text>

          {/* Check in/out */}
          <View style={styles.inline}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Check-in</Text>
              <TextInput
                value={checkIn}
                onChangeText={setCheckIn}
                placeholder="YYYY-MM-DD"
                placeholderTextColor="#6f7787"
                style={styles.input}
              />
            </View>
            <View style={{ width: 10 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Check-out</Text>
              <TextInput
                value={checkOut}
                onChangeText={setCheckOut}
                placeholder="YYYY-MM-DD"
                placeholderTextColor="#6f7787"
                style={styles.input}
              />
            </View>
          </View>

          {/* Number of Days */}
          <Text style={[styles.label, { marginTop: 10 }]}>Number of Days</Text>
          <View style={styles.stepper}>
            <Pressable
              onPress={() => setDays((d) => Math.max(1, d - 1))}
              style={styles.stepBtn}
            >
              <Text style={styles.stepTxt}>−</Text>
            </Pressable>
            <Text style={styles.stepValue}>{days}</Text>
            <Pressable onPress={() => setDays((d) => d + 1)} style={styles.stepBtn}>
              <Text style={styles.stepTxt}>＋</Text>
            </Pressable>
          </View>

          {/* Guests */}
          <Text style={[styles.label, { marginTop: 10 }]}>Number of Guests</Text>
          {Platform.OS === "web" ? (
            <View style={{ marginTop: 6 }}>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                style={{
                  width: "100%",
                  backgroundColor: "#141821",
                  color: "#E8F0E8",
                  border: `1px solid ${"#2b2f3b"}`,
                  borderRadius: 10,
                  padding: "10px 12px",
                  outline: "none",
                  fontWeight: 900,
                  WebkitAppearance: "none",
                  MozAppearance: "none",
                  appearance: "none",
                }}
              >
                {GUEST_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n} guest{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </View>
          ) : (
            <View style={{ position: "relative" }}>
              <Pressable
                onPress={() => setGuestOpen((v) => !v)}
                style={[styles.selectBox, guestOpen && { borderColor: "#3a4356" }]}
              >
                <Text style={{ color: TXT, fontWeight: "900" }}>
                  {guests} guest{guests > 1 ? "s" : ""}
                </Text>
                <Text style={{ color: SUB }}>▾</Text>
              </Pressable>
              {guestOpen && (
                <View style={styles.dropdown}>
                  {GUEST_OPTIONS.map((n) => (
                    <Pressable
                      key={n}
                      onPress={() => {
                        setGuests(n);
                        setGuestOpen(false);
                      }}
                      style={styles.dropItem}
                    >
                      <Text style={{ color: TXT }}>
                        {n} guest{n > 1 ? "s" : ""}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>
          )}

          {/* Bed type */}
          <Text style={[styles.label, { marginTop: 10 }]}>Choose Bed Type</Text>
          <View style={styles.radioGroup}>
            {[
              { k: "double", label: "Double bed" },
              { k: "twin", label: "Twin bed" },
            ].map((opt) => (
              <Pressable
                key={opt.k}
                onPress={() => setBed(opt.k)}
                style={styles.radioRow}
              >
                <View style={[styles.radioOuter, bed === opt.k && styles.radioOuterActive]}>
                  {bed === opt.k && <View style={styles.radioDot} />}
                </View>
                <Text style={{ color: bed === opt.k ? ACC : SUB, fontWeight: "800" }}>
                  {opt.label}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Breakfast */}
          <View style={[styles.inline, { alignItems: "center", marginTop: 10 }]}>
            <Text style={styles.label}>Breakfast includes</Text>
            <Switch
              value={breakfast}
              onValueChange={setBreakfast}
              thumbColor={breakfast ? ACC : "#666"}
            />
          </View>

          {/* Breakdown */}
          <View style={styles.breakdown}>
            <Row label="Base / night" value={`$${base}`} />
            <Row label={`Bed type / night`} value={`+$${breakdown.bedUp}`} />
            <Row
              label={`Extra guests (${breakdown.extraGuests}) / night`}
              value={`+$${breakdown.extraGuestsUp}`}
            />
            <Row label="Breakfast / night" value={`+$${breakdown.breakfastUp}`} />
            <Row label="Subtotal / night" value={`$${breakdown.nightly}`} bold />
          </View>

          {/* Total */}
          <View style={styles.totalRow}>
            <Text style={{ color: TXT, fontWeight: "900" }}>TOTAL PRICE:</Text>
            <Text style={{ color: ACC, fontWeight: "900" }}>${breakdown.total}</Text>
          </View>

          {/* Proceed */}
          <Pressable
            onPress={proceed}
            style={({ pressed }) => [styles.payBtn, pressed && { opacity: 0.95 }]}
          >
            <Text style={{ color: "#0b0c0f", fontWeight: "900" }}>
              Proceed to Payment
            </Text>
          </Pressable>
        </View>
      </View>
    </>
  );
}

function Row({ label, value, bold }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, bold && { color: TXT, fontWeight: "900" }]}>{label}</Text>
      <Text style={[styles.rowValue, bold && { color: ACC, fontWeight: "900" }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  backBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  backTxt: {
    color: ACC,
    fontWeight: "900",
    fontSize: 16,
  },
  headerBar: {
    backgroundColor: "#1b8e2f30",
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 120,
    padding: 10,
  },
  headerText: { color: "#c6ff9b", fontWeight: "800" },
  container: {
    alignSelf: "center",
    width: "92%",
    maxWidth: 720,
    backgroundColor: CARD,
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  hero: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    backgroundColor: "#0b0c0f",
  },
  hotelName: {
    color: "#E8F0E8",
    fontWeight: "900",
    fontSize: 18,
    marginTop: 10,
    marginBottom: 6,
  },
  label: { color: SUB, fontWeight: "700" },
  input: {
    backgroundColor: "#141821",
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 10,
    color: TXT,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 6,
  },
  inline: { flexDirection: "row", alignItems: "flex-start", marginTop: 8 },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#141821",
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: 6,
    alignSelf: "flex-start",
  },
  stepBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#1b2130",
    alignItems: "center",
    justifyContent: "center",
    ...(Platform.OS === "web" ? { cursor: "pointer" } : null),
  },
  stepTxt: { color: TXT, fontWeight: "900", fontSize: 18, lineHeight: 18 },
  stepValue: { color: TXT, fontWeight: "900", minWidth: 22, textAlign: "center" },
  selectBox: {
    marginTop: 6,
    backgroundColor: "#141821",
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    ...(Platform.OS === "web" ? { cursor: "pointer" } : null),
  },
  dropdown: {
    position: "absolute",
    top: 50,
    left: 0,
    right: 0,
    backgroundColor: "#141821",
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 10,
    overflow: "hidden",
    zIndex: 5,
  },
  dropItem: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomColor: BORDER,
    borderBottomWidth: 1,
  },
  radioGroup: {
    backgroundColor: "#141821",
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginTop: 6,
    gap: 10,
  },
  radioRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#5a6273",
    alignItems: "center",
    justifyContent: "center",
  },
  radioOuterActive: { borderColor: ACC },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: ACC,
  },
  breakdown: {
    marginTop: 12,
    borderTopColor: BORDER,
    borderTopWidth: 1,
    paddingTop: 10,
    gap: 6,
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  rowLabel: { color: SUB },
  rowValue: { color: SUB },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopColor: BORDER,
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 12,
  },
  payBtn: {
    backgroundColor: ACC,
    borderRadius: 10,
    alignItems: "center",
    paddingVertical: 12,
    marginTop: 10,
  },
});
