// app/signup.jsx
import React from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Link, Stack, useRouter } from "expo-router";
import { useAuth } from "./_layout";

const BG = "#0f1014";
const CARD = "#1a1c22";
const BORDER = "#2b2f3b";
const TXT = "#E8F0E8";
const MUTED = "#AAB3A5";
const ACC = "#25b5a6ff";
const ERR = "#ff6b6b";

export default function SignUp() {
  const router = useRouter();
  const auth = useAuth(); // may expose signUp OR register (or both)
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  const clearErr = () => error && setError("");

  const onSubmit = async () => {
    if (busy) return;
    setError("");

    const name = fullName.trim();
    const mail = email.trim();
    const pass = password;

    if (!name || !mail || !pass) {
      setError("Please fill in name, email, and password.");
      return;
    }
    // very light email check
    if (!/^\S+@\S+\.\S+$/.test(mail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (pass.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }

    try {
      setBusy(true);

      // Prefer signUp; if not present, try register; as a last resort fallback to login
      if (typeof auth?.signUp === "function") {
        await Promise.resolve(auth.signUp({ fullName: name, email: mail, password: pass }));
      } else if (typeof auth?.register === "function") {
        await Promise.resolve(auth.register(name, mail, pass));
      } else if (typeof auth?.login === "function") {
        // fallback to login creates the account in some simple demos
        await Promise.resolve(auth.login(mail, pass));
      } else {
        throw new Error("Sign up function not available.");
      }

      // Go to homepage so the Membership Card shows the new member
      router.replace("/homepage");
    } catch (e) {
      const msg = e?.message || "Could not sign up. Please try again.";
      // common collisions
      if (msg.toLowerCase().includes("already")) {
        setError("This email is already registered.");
      } else {
        setError(msg);
      }
    } finally {
      setBusy(false);
    }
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
              maxWidth: 600,
              backgroundColor: CARD,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: BORDER,
              padding: 40,
            }}
          >
            <Text style={{ color: TXT, fontSize: 28, fontWeight: "900" }}>CIMSO</Text>
            <Text style={{ color: MUTED, marginTop: 4 }}>Create CIMSO membership</Text>

            {/* Full name */}
            <Text style={{ color: MUTED, marginTop: 18 }}>Full name</Text>
            <TextInput
              value={fullName}
              onChangeText={(v) => { setFullName(v); clearErr(); }}
              placeholder="Your name"
              placeholderTextColor="#687280"
              style={[inputBase, error && { borderColor: ERR }]}
            />

            {/* Email */}
            <Text style={{ color: MUTED, marginTop: 16 }}>Email</Text>
            <TextInput
              value={email}
              onChangeText={(v) => { setEmail(v); clearErr(); }}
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
              onChangeText={(v) => { setPassword(v); clearErr(); }}
              secureTextEntry
              placeholder="Create a password"
              placeholderTextColor="#687280"
              style={[inputBase, error && { borderColor: ERR }]}
            />

            {/* Inline error */}
            {!!error && (
              <Text style={{ color: ERR, marginTop: 10 }}>{error}</Text>
            )}

            {/* Sign up button */}
            <Pressable
              onPress={onSubmit}
              disabled={busy}
              style={({ pressed }) => ({
                backgroundColor: ACC,
                borderRadius: 12,
                paddingVertical: 12,
                marginTop: 18,
                alignItems: "center",
                opacity: pressed || busy ? 0.75 : 1,
              })}
            >
              <Text style={{ color: "#0b0c0f", fontWeight: "800", fontSize: 16 }}>
                {busy ? "Signing up…" : "Sign Up"}
              </Text>
            </Pressable>

            {/* Back to login */}
            <View style={{ marginTop: 12, alignItems: "center" }}>
              <Text style={{ color: MUTED }}>
                Already a member?{" "}
                <Link href="/page1" style={{ color: ACC, fontWeight: "800" }}>
                  Log in
                </Link>
              </Text>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}
