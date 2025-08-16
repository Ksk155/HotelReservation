// app/profile/edit.jsx
import React from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter, Stack } from "expo-router";
import { useAuth } from "../_layout";

const BG = "#0f1014";
const CARD = "#1a1c22";
const BORDER = "#2b2f3b";
const TXT = "#E8F0E8";
const SUB = "#AAB3A5";
const TEAL = "#25b5a6"; // same as login button

export default function EditProfile() {
  const router = useRouter();
  const { current, updateProfile } = useAuth();

  if (!current) {
    router.replace("/page1");
    return null;
  }

  const [fullName, setFullName] = React.useState(current.fullName || "");
  const [email, setEmail] = React.useState(current.email || "");
  const [tier, setTier] = React.useState(current.tier || "");
  const [memberId, setMemberId] = React.useState(current.memberId || "");
  const [clientId, setClientId] = React.useState(current.clientId || "");

  const onSave = () => {
    if (!fullName.trim() || !email.trim()) {
      Alert.alert("Missing info", "Name and email are required.");
      return;
    }
    try {
      updateProfile?.({ fullName, email, tier, memberId, clientId });
      router.replace("/profile");
    } catch (e) {
      Alert.alert("Save failed", e?.message ?? "Unknown error");
    }
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: BG }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            minHeight: "100%",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          {/* Card container (same proportions as login) */}
          <View
            style={{
              width: "100%",
              maxWidth: 520,
              backgroundColor: CARD,
              borderColor: BORDER,
              borderWidth: 1,
              borderRadius: 16,
              padding: 22,
              shadowColor: "#000",
              shadowOpacity: 0.25,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 8 },
            }}
          >
            {/* Brand + subtitle (mirrors login) */}
            <Text style={{ color: TXT, fontSize: 28, fontWeight: "900", letterSpacing: 0.5 }}>
              CIMSO
            </Text>
            <Text style={{ color: SUB, marginTop: 4, marginBottom: 16 }}>
              Edit your CIMSO membership profile
            </Text>

            {/* Fields (compact like login inputs) */}
            <Field label="Full name" value={fullName} onChangeText={setFullName} />
            <Field
              label="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Field label="Tier" value={tier} onChangeText={setTier} />
            <Field label="Member ID" value={memberId} onChangeText={setMemberId} />
            <Field label="Client ID" value={clientId} onChangeText={setClientId} />

            {/* Primary action (teal, full width) */}
            <Pressable
              onPress={onSave}
              style={({ pressed }) => ({
                backgroundColor: TEAL,
                paddingVertical: 12,
                borderRadius: 10,
                marginTop: 10,
                alignItems: "center",
                opacity: pressed ? 0.92 : 1,
              })}
            >
              <Text style={{ color: "#0b0c0f", fontWeight: "900" }}>Save Changes</Text>
            </Pressable>

            {/* Subtle link back (like “Not a member? Sign up”) */}
            <Pressable
              onPress={() => router.replace("/profile")}
              style={{ paddingVertical: 10, alignItems: "center" }}
            >
              <Text style={{ color: SUB }}>
                Back to <Text style={{ color: TEAL, fontWeight: "800" }}>Profile</Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

function Field({ label, ...props }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={{ color: SUB, marginBottom: 6, fontWeight: "700" }}>{label}</Text>
      <TextInput
        {...props}
        placeholderTextColor="#6B7280"
        style={{
          color: TXT,
          backgroundColor: "#0f1218",
          borderColor: BORDER,
          borderWidth: 1,
          borderRadius: 10,
          paddingHorizontal: 12,
          paddingVertical: 12, // same as login inputs
        }}
      />
    </View>
  );
}
