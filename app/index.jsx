import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/logo.png')} 
        resizeMode="contain"
        style={styles.logo}
      />

      <Text style={styles.title}>Welcome To Hotel Reservation</Text>
      <Text style={styles.subtitle}></Text>

      <Link href="/page1" asChild>
        <Pressable style={({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.85 : 1 },
        ]}>
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    width: 400,
    height: 400,
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#3a3a3a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#3a3a3a',
    textAlign: 'center',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#7AC70C',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    marginTop: 8,
  },
  buttonText: {
    backgroundColor: '#ff0000ff',
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderRadius: 10,
  },
});
