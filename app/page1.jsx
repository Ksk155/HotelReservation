// app/page1.jsx
import React from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter, Link, Stack } from "expo-router";
import { useAuth } from "./_layout"; // keep using your existing hook

const BG = "#0f1014";
const CARD = "#1a1c22";
const BORDER = "#2b2f3b";
const TXT = "#E8F0E8";
const MUTED = "#AAB3A5";
const ACC = "#9AD84B";
const ERR = "#ff6b6b";

export default function Page1() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");

  const onLogin = () => {
    // reset previous error
    setError("");

    const e = email.trim();
    const p = password;

    if (!e || !p) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      // Support both patterns:
      // - login throws on failure
      // - login returns falsy on failure
      const result = login(e, p);
      if (result === false || result === null) {
        setError("Incorrect email or password.");
        return;
      }
      router.replace("/profile");
    } catch (err) {
      setError(err?.message?.toString().toLowerCase().includes("password") ? "Incorrect email or password." : (err?.message || "Incorrect email or password."));
    }
  };

  // clear error as user edits
  const onChangeEmail = (v) => {
    if (error) setError("");
    setEmail(v);
  };
  const onChangePassword = (v) => {
    if (error) setError("");
    setPassword(v);
  };

  const inputBase = {
    color: TXT,
    backgroundColor: "#0f1218",
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 8,
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: BG, justifyContent: "center", alignItems: "center" }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={{ width: "100%", alignItems: "center", paddingHorizontal: 16 }}>
          <View
            style={{
              width: "100%",
              maxWidth: 600, // adjust width as you like
              backgroundColor: CARD,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: BORDER,
              padding: 40,
            }}
          >
            <Text style={{ color: TXT, fontSize: 28, fontWeight: "900" }}>CIMSO</Text>
            <Text style={{ color: MUTED, marginTop: 4 }}>Welcome to CIMSO membership</Text>

            {/* Email */}
            <Text style={{ color: MUTED, marginTop: 18 }}>Email</Text>
            <TextInput
              value={email}
              onChangeText={onChangeEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="you@example.com"
              placeholderTextColor="#687280"
              style={[inputBase, error && { borderColor: ERR }]}
            />

            {/* Password */}
            <Text style={{ color: MUTED, marginTop: 16 }}>Password</Text>
            <TextInput
              value={password}
              onChangeText={onChangePassword}
              secureTextEntry
              placeholder="••••••••"
              placeholderTextColor="#687280"
              style={[inputBase, error && { borderColor: ERR }]}
            />

            {/* Inline error message */}
            {error ? (
              <Text
                style={{
                  color: ERR,
                  marginTop: 10,
                  // a little softer red as per “faded” look
                  opacity: 0.9,
                }}
              >
                {error}
              </Text>
            ) : null}

            {/* Login button */}
            <Pressable
              onPress={onLogin}
              style={({ pressed }) => ({
                backgroundColor: "#25b5a6ff",
                borderRadius: 12,
                paddingVertical: 12,
                marginTop: 18,
                alignItems: "center",
                opacity: pressed ? 0.95 : 1,
              })}
            >
              <Text style={{ color: "#0b0c0f", fontWeight: "800", fontSize: 16 }}>
                Log In
              </Text>
            </Pressable>

            {/* Sign up link + demo hint */}
            <View style={{ marginTop: 12, alignItems: "center" }}>
              <Text style={{ color: MUTED }}>
                Not a member?{" "}
                <Link href="/signup" style={{ color: "#25b5a6ff", fontWeight: "800" }}>
                  Sign up
                </Link>
              </Text>
              <Text style={{ color: MUTED, marginTop: 6, fontSize: 12 }}>
                Demo: demo@cimso.app / 123456
              </Text>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}
