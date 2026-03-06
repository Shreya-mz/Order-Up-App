import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍔 Order Up!</Text>
      <Text style={styles.subtitle}>Aapka khana, bas ek click door.</Text>

      <TouchableOpacity 
        style={[styles.card, { backgroundColor: '#fc8019' }]} 
        onPress={() => navigation.navigate('HomeStudent')} // Court Selection par jayega
      >
        <Text style={styles.cardText}>👨‍🎓 I am a Student</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.card, { backgroundColor: '#60b246' }]} 
        onPress={() => navigation.navigate('Vendor')} // Vendor Dashboard par jayega
      >
        <Text style={styles.cardText}>👨‍🍳 I am a Vendor</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 40, fontWeight: 'bold', color: '#333' },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 40 },
  card: { width: '100%', padding: 25, borderRadius: 15, marginBottom: 20, alignItems: 'center', elevation: 5 },
  cardText: { color: '#fff', fontSize: 20, fontWeight: 'bold' }
});