import React from "react";
import { View, Text, Pressable, ScrollView, Alert } from "react-native";
import { useRouter, Stack } from "expo-router";
import { useAuth } from "../_layout";

const BG="#0f1014", CARD="#1a1c22", BORDER="#2b2f3b", TXT="#E8F0E8", SUB="#AAB3A5", ACC="#25b5a6ff", DANGER="#ff5c5c";

const REMAINING = [
  { id:"v-hotel-10", title:"Hotel Reservation", subtitle:"10% off", expire:"Expire Date - 3 months after redeemed", cost:500 },
  { id:"v-golf-10",  title:"Golf Reservation",  subtitle:"10% off", expire:"Expire Date - 3 months after redeemed", cost:300 },
];
const EXPIRED = [
  { id:"v-hotel-5-exp", title:"Hotel Reservation", subtitle:"5% off", expire:"Expire Date - 1 month after redeemed", cost:250 },
];

export default function VouchersIndex() {
  const router = useRouter();
  const { current, updateProfile } = useAuth();
  if (!current) { router.replace("/page1"); return null; }

  const [points, setPoints] = React.useState(current.points || 0);
  const [remaining, setRemaining] = React.useState(REMAINING);
  const [expired, setExpired] = React.useState(EXPIRED);

  const claim = (item) => {
    if (points < item.cost) { Alert.alert("Not enough points", `You need ${item.cost} pts to claim this voucher.`); return; }
    Alert.alert("Claim voucher", `${item.title} – ${item.subtitle}\nCost: ${item.cost} pts`, [
      { text: "Cancel", style: "cancel" },
      { text: "Claim", onPress: () => {
          const newPoints = points - item.cost;
          setPoints(newPoints);
          setRemaining(list => list.filter(v => v.id !== item.id));
          setExpired(list => [...list, { ...item, id: `${item.id}-claimed` }]);
          if (typeof updateProfile === "function") updateProfile({ points: newPoints });
      }}]);
  };

  const SectionHeader = ({ label, color }) => (
    <View style={{ backgroundColor:"#0f1218", borderColor:BORDER, borderWidth:1, paddingVertical:8, borderTopLeftRadius:12, borderTopRightRadius:12 }}>
      <Text style={{ color, textAlign:"center", fontWeight:"800" }}>{label}</Text>
    </View>
  );

  const VoucherRow = ({ item, tint, actionLabel, onPress, disabled }) => (
    <View style={{ backgroundColor:CARD, borderColor:BORDER, borderWidth:1, borderLeftWidth:6, borderLeftColor:tint, borderRightWidth:0, borderBottomWidth:1, marginBottom:10, borderRadius:12, overflow:"hidden" }}>
      <View style={{ padding:12 }}>
        <Text style={{ color:TXT, fontWeight:"900" }}>{item.title}</Text>
        <Text style={{ color:TXT, marginTop:2 }}>{item.subtitle}</Text>
        <Text style={{ color:SUB, marginTop:6 }}>{item.expire}</Text>
        <Text style={{ color:SUB, marginTop:2 }}>Points – {item.cost} pts</Text>
      </View>
      {actionLabel ? (
        <View style={{ paddingHorizontal:12, paddingBottom:12 }}>
          <Pressable onPress={onPress} disabled={disabled}
            style={({pressed})=>({ backgroundColor: disabled ? "#293040" : "#1a1f2a", borderColor:BORDER, borderWidth:1, paddingVertical:8, borderRadius:10, opacity:pressed?0.92:1, alignSelf:"flex-end", paddingHorizontal:16 })}>
            <Text style={{ color: disabled ? SUB : ACC, fontWeight:"800" }}>{actionLabel}</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView style={{ flex:1, backgroundColor:BG }} contentContainerStyle={{ alignItems:"center", paddingVertical:16, paddingHorizontal:16 }}>
        <View style={{ width:"100%", maxWidth:900 }}>
          <Text style={{ color:TXT, fontWeight:"800", fontSize:18, marginBottom:12 }}>Vouchers</Text>

          {/* membership header */}
          <View style={{ backgroundColor:CARD, borderColor:BORDER, borderWidth:1, padding:16, borderRadius:16, marginBottom:14 }}>
            <Text style={{ color:TXT, fontWeight:"900", fontSize:16 }}>Cimso</Text>
            <Text style={{ color:SUB, marginTop:6 }}>Membership ID – {current.memberId}</Text>
            <Text style={{ color:SUB }}>Client ID – {current.clientId}</Text>
            <Text style={{ color:TXT, marginTop:8, fontWeight:"900" }}>Points – {points}</Text>
          </View>

          {/* Remaining */}
          <SectionHeader label="Remaining Vouchers" color={ACC} />
          <View style={{ borderColor:BORDER, borderWidth:1, borderTopWidth:0, borderBottomLeftRadius:12, borderBottomRightRadius:12, padding:10, marginBottom:16 }}>
            {remaining.length === 0
              ? <Text style={{ color:SUB, textAlign:"center" }}>No vouchers available.</Text>
              : remaining.map(v => (
                  <VoucherRow key={v.id} item={v} tint={ACC} actionLabel="Claim" onPress={() => claim(v)} disabled={points < v.cost} />
                ))
            }
          </View>

          {/* Expired */}
          <SectionHeader label="Expired Vouchers" color={DANGER} />
          <View style={{ borderColor:BORDER, borderWidth:1, borderTopWidth:0, borderBottomLeftRadius:12, borderBottomRightRadius:12, padding:10 }}>
            {expired.length === 0
              ? <Text style={{ color:SUB, textAlign:"center" }}>Nothing here yet.</Text>
              : expired.map(v => (
                  <VoucherRow key={v.id} item={v} tint={DANGER} actionLabel="Claim" onPress={() => {}} disabled />
                ))
            }
          </View>

          {/* Back to Home */}
          <View style={{ alignItems:"center", marginTop:20, marginBottom:8 }}>
            <Pressable
              onPress={() => router.replace("/homepage")}
              style={({pressed})=>({ backgroundColor: ACC, paddingHorizontal:20, paddingVertical:10, borderRadius:20, opacity:pressed?0.9:1 })}
            >
              <Text style={{ color:"#000", fontWeight:"800" }}>Back to Home</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
