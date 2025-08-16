import * as React from "react";
import { View, Text, Pressable, FlatList, StyleSheet, Image } from "react-native";
import { useRouter, Stack } from "expo-router";

const BG="#0f1014", CARD="#1a1c22", BORDER="#2b2f3b", TXT="#E8F0E8", SUB="#AAB3A5", ACC="#25b5a6ff";

const UPCOMING = [
  { id:"u1", title:"Cimso Hotel", city:"Bangkok", checkIn:"Dec 10", checkOut:"Dec 12", img:"https://picsum.photos/seed/room1/100" },
  { id:"u2", title:"Cimso Hotel", city:"Bangkok", checkIn:"Dec 22", checkOut:"Dec 25", img:"https://picsum.photos/seed/room2/100" },
  { id:"u3", title:"Cimso Hotel", city:"Bangkok", checkIn:"Jan 05", checkOut:"Jan 07", img:"https://picsum.photos/seed/room3/100" },
];
const COMPLETED = [
  { id:"c1", title:"Cimso Hotel", city:"Bangkok", checkIn:"Nov 12", checkOut:"Nov 14", img:"https://picsum.photos/seed/room4/100" },
  { id:"c2", title:"Cimso Hotel", city:"Bangkok", checkIn:"Oct 20", checkOut:"Oct 22", img:"https://picsum.photos/seed/room5/100" },
];

export default function ReservationsPage(){
  const router = useRouter();
  const [tab, setTab] = React.useState("Upcoming");
  const data = tab === "Upcoming" ? UPCOMING : COMPLETED;

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={{ flex:1, backgroundColor:BG, alignItems:"center" }}>
        <View style={{ width:"100%", maxWidth:960 }}>
          <View style={{ padding:16, paddingBottom:8 }}>
            <Text style={{ color: TXT, fontWeight: "800", fontSize:18 }}>Reservations</Text>
          </View>

          {/* Tabs */}
          <View style={styles.tabs}>
            <Pressable onPress={()=>setTab("Upcoming")}  style={[styles.tab, tab==="Upcoming"  && styles.tabActive]}>
              <Text style={[styles.tabText, tab==="Upcoming"  && styles.tabTextActive]}>Upcoming</Text>
            </Pressable>
            <Pressable onPress={()=>setTab("Completed")} style={[styles.tab, tab==="Completed" && styles.tabActive]}>
              <Text style={[styles.tabText, tab==="Completed" && styles.tabTextActive]}>Completed</Text>
            </Pressable>
          </View>

          <FlatList
            data={data}
            keyExtractor={(i)=>i.id}
            contentContainerStyle={{padding:16, paddingBottom:0}}
            ItemSeparatorComponent={() => <View style={{height:12}}/>}
            renderItem={({item})=>(
              <Pressable onPress={()=>router.push("/reservationDetail")} style={({pressed})=>[
                styles.card,
                tab==="Upcoming" ? styles.upcomingCard : styles.completedCard,
                pressed && {opacity:.95}
              ]}>
                <Image source={{uri:item.img}} style={styles.thumb}/>
                <View style={{flex:1}}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.city}>{item.city}</Text>
                  <Text style={styles.meta}>Check-in: {item.checkIn}</Text>
                  <Text style={styles.meta}>Check-out: {item.checkOut}</Text>
                </View>
              </Pressable>
            )}
            ListFooterComponent={
              <View style={{ alignItems:"center", paddingVertical:20 }}>
                <Pressable
                  onPress={() => router.replace("/homepage")}
                  style={({pressed})=>({
                    backgroundColor: ACC,
                    paddingHorizontal:20, paddingVertical:15, borderRadius:20,
                    opacity:pressed?0.9:1
                  })}>
                  <Text style={{ color:"#000", fontWeight:"800" }}>Back to Home</Text>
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
  tabs:{ flexDirection:"row", marginHorizontal:16, backgroundColor:"#0f1218", borderColor:BORDER, borderWidth:1, borderRadius:12, overflow:"hidden" },
  tab:{ flex:1, paddingVertical:10, alignItems:"center" },
  tabActive:{ backgroundColor:"#1a1f2a" },
  tabText:{ color:SUB, fontWeight:"700" },
  tabTextActive:{ color:ACC },

  card:{ flexDirection:"row", alignItems:"center", padding:40, borderRadius:14, borderWidth:1, borderColor:BORDER },
  upcomingCard:{ backgroundColor:"#1c2028" },
  completedCard:{ backgroundColor:"#2a1212" },
  thumb:{ width:120, height:90, borderRadius:10, marginRight:12 },
  title:{ color:TXT, fontSize:18, fontWeight:"800" },
  city:{ color:SUB, marginBottom:4 },
  meta:{ color:SUB, fontSize:16 },
});
