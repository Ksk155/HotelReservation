// app/_layout.jsx
import { Stack } from "expo-router";
import { createContext, useContext, useMemo, useState } from "react";

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

// Demo seed user
const demo = {
  email: "demo@cimso.app",
  password: "123456",
  fullName: "Chanin Kul",
  memberId: "KUL002",
  clientId: "RKUL00002",
  tier: "Platinum",
  points: 5000,
  since: "09/28",
};

// helper to create a sane default profile for signups
const newMember = (p) => ({
  fullName: p.fullName ?? "New Member",
  email: p.email,
  password: p.password ?? "123456",
  tier: p.tier ?? "Member",
  memberId: p.memberId ?? `ID${Math.floor(100000 + Math.random() * 900000)}`,
  clientId: p.clientId ?? `C${Math.floor(100000 + Math.random() * 900000)}`,
  points: typeof p.points === "number" ? p.points : 0,
  since: p.since ?? "09/28",
});

export default function RootLayout() {
  const [users, setUsers] = useState({ [demo.email]: demo });
  const [current, setCurrent] = useState(null);

  const api = useMemo(
    () => ({
      current,

      // Log in: throws on invalid creds (your page1 handles this)
      login: (email, pwd) => {
        const k = email.toLowerCase();
        const u = users[k];
        if (!u || u.password !== pwd) throw new Error("Invalid email or password.");
        setCurrent(u); // ← homepage/profile will re-render with latest name
        return true;
      },

      // Sign up: adds user with defaults if missing fields, logs them in
      signUp: (payload) => {
        const k = payload.email.toLowerCase();
        if (users[k]) throw new Error("Email already registered.");
        const member = newMember(payload);
        const next = { ...users, [k]: member };
        setUsers(next);
        setCurrent(member);
        return true;
      },

      // Edit profile: merge patch into both the map AND current
      updateProfile: (patch) => {
        if (!current) return;
        const k = current.email.toLowerCase();
        const updated = { ...users[k], ...patch };
        setUsers((prev) => ({ ...prev, [k]: updated }));
        setCurrent(updated); // ← triggers re-render everywhere (homepage, profile, etc.)
      },

      logout: () => setCurrent(null),
    }),
    [users, current]
  );

  return (
    <AuthCtx.Provider value={api}>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#0f1014" },
          headerTintColor: "#E8F0E8",
          contentStyle: { backgroundColor: "#0f1014" },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="page1" options={{ title: "Log In" }} />
        <Stack.Screen name="signup" options={{ title: "Sign Up" }} />

        {/* Profile */}
        <Stack.Screen name="profile/index" options={{ headerShown: false }} />
        <Stack.Screen name="profile/edit" options={{ title: "Edit Profile" }} />

        {/* Home */}
        <Stack.Screen name="homepage" options={{ title: "Profile" }} />

        {/* Categories */}
        <Stack.Screen name="hotel-booking/index" options={{ title: "Hotel Booking" }} />
        <Stack.Screen name="reservations/index"  options={{ title: "Reservations" }} />
        <Stack.Screen name="statements/index"   options={{ title: "Statements" }} />
        <Stack.Screen name="vouchers/index"     options={{ title: "Vouchers" }} />
      </Stack>
    </AuthCtx.Provider>
  );
}
