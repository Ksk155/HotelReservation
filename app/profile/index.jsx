// app/profile/index.jsx
import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../_layout"; // keep your existing hook

const BG = "#0f1014";
const CARD = "#1a1c22";
const BORDER = "#2b2f3b";
const TXT = "#E8F0E8";
const SUB = "#AAB3A5";
const ACC = "#9AD84B";
const DANGER = "#ff4d4d";

export default function ProfilePage() {
  const router = useRouter();
  const { current, logout } = useAuth();

  if (!current) {
    router.replace("/page1");
    return null;
  }

  const handleLogout = () => {
    logout();
    router.replace("/page1"); // back to login
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: BG }} contentContainerStyle={{ padding: 16 }}>
      {/* Title + actions */}
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
        <Text style={{ color: TXT, fontWeight: "800", fontSize: 18, flex: 1 }}>Profile</Text>

        {/* Edit */}
        <Pressable
          onPress={() => router.push("/profile/edit")}
          style={({ pressed }) => ({
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: BORDER,
            backgroundColor: pressed ? "#151922" : "#141821",
            marginRight: 8,
          })}
        >
          <Text style={{ color: ACC, fontWeight: "800" }}>Edit</Text>
        </Pressable>

        {/* Logout */}
        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => ({
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: "#3a1f1f",
            backgroundColor: pressed ? "#2a1414" : "#1e1212",
          })}
        >
          <Text style={{ color: DANGER, fontWeight: "800" }}>Logout</Text>
        </Pressable>
      </View>

      {/* Profile card */}
      <View
        style={{
          backgroundColor: CARD,
          padding: 16,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: BORDER,
          marginBottom: 14,
        }}
      >
        <Text style={{ color: TXT, fontSize: 18, fontWeight: "900" }}>{current.fullName}</Text>
        <Text style={{ color: SUB, marginTop: 4 }}>{current.email}</Text>
      </View>

      {/* Membership Card (tap → Home) */}
      <Pressable
        onPress={() => router.replace("/homepage")}
        style={({ pressed }) => ({
          backgroundColor: "#12161f",
          borderRadius: 18,
          borderWidth: 1,
          borderColor: BORDER,
          padding: 16,
          opacity: pressed ? 0.95 : 1,
        })}
      >
        <Text style={{ color: SUB, marginBottom: 8 }}>Membership Card</Text>
        <Text style={{ color: TXT, fontSize: 20, fontWeight: "800" }}>Cimso Membership</Text>

        <View style={{ flexDirection: "row", marginTop: 8, justifyContent: "space-between" }}>
          <View>
            <Text style={{ color: TXT }}>{current.fullName}</Text>
            <Text style={{ color: SUB }}>{current.tier}</Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={{ color: TXT }}>{current.memberId}</Text>
            <Text style={{ color: SUB }}>{current.points} Points</Text>
          </View>
        </View>

        {current.since ? (
          <Text style={{ color: SUB, marginTop: 6, fontSize: 12 }}>{current.since}</Text>
        ) : null}
      </Pressable>
    </ScrollView>
  );
}
