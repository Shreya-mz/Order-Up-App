import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';

export default function MenuScreen({ route }) {
  const { courtId } = route.params;
  const [cart, setCart] = useState([
    { id: 1, name: 'Special Thali', price: 120 },
    { id: 2, name: 'Cold Coffee', price: 60 }
  ]);

  const placeOrder = async (orderType) => {
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const orderPayload = {
      student_id: 1001, // Dummy ID
      court_number: courtId,
      items: cart,
      total_price: total,
      order_type: orderType // 'Dine-in' ya 'Parcel'
    };

    try {
      // ⚠️ Localhost mobile par nahi chalta, apna IP use karein
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const result = await response.json();
      
      if (response.ok) {
        Alert.alert("🎉 Order Placed!", `ID: ${result.id}\nType: ${orderType}\nStatus: ${result.status}`);
      } else {
        Alert.alert("❌ Error", "Order nahi ho paya.");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("📡 Network Error", "Server se connection fail!");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Menu - Court {courtId}</Text>
      
      {cart.map((item) => (
        <View key={item.id} style={styles.itemRow}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemPrice}>₹{item.price}</Text>
        </View>
      ))}

      <View style={styles.footer}>
        <Text style={styles.total}>Total: ₹180</Text>
        <TouchableOpacity style={styles.dineInBtn} onPress={() => placeOrder('Dine-in')}>
          <Text style={styles.btnText}>🍽️ Dine-in</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.parcelBtn} onPress={() => placeOrder('Parcel')}>
          <Text style={styles.btnText}>🥡 Parcel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#fc8019' },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemName: { fontSize: 18 },
  itemPrice: { fontSize: 18, fontWeight: 'bold' },
  footer: { marginTop: 30 },
  total: { fontSize: 20, fontWeight: 'bold', textAlign: 'right', marginBottom: 20 },
  dineInBtn: { backgroundColor: '#60b246', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  parcelBtn: { backgroundColor: '#fc8019', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});