import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';

export default function MenuScreen({ route, navigation }) {
  const { courtId } = route.params;
  
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: 'Special Thali', price: 120, quantity: 0 },
    { id: 2, name: 'Cold Coffee', price: 60, quantity: 0 },
    { id: 3, name: 'Masala Dosa', price: 80, quantity: 0 },
  ]);

  const updateQuantity = (id, action) => {
    const updated = menuItems.map(item => {
      if(item.id === id) {
        return {...item, quantity: action === 'add' ? item.quantity + 1 : Math.max(0, item.quantity - 1)}
      }
      return item;
    });
    setMenuItems(updated);
  };

  const calculateTotal = () => {
    return menuItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const placeOrder = async (orderType) => {
    const total = calculateTotal();
    const selectedItems = menuItems.filter(item => item.quantity > 0);

    if (selectedItems.length === 0) {
      Alert.alert("Opps!", "Pehle menu se kuch select kijiye.");
      return;
    }

    const orderPayload = {
      student_id: 1001,
      court_number: courtId,
      items: selectedItems,
      total_price: total,
      order_type: orderType
    };

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const result = await response.json();
      
      if (response.ok) {
        // Direct navigate karein bina extra alert ke taaki screen stuck na ho
        navigation.navigate('OrderStatus', { orderId: result.id });
      } else {
        Alert.alert("Error", "Server ne mana kar diya.");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Network Error", "Check karein ki server.js chalu hai ya nahi.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Court {courtId} Menu</Text>
      
      <ScrollView contentContainerStyle={{ paddingBottom: 150 }}>
        {menuItems.map((item) => (
          <View key={item.id} style={styles.itemCard}>
            <View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>₹{item.price}</Text>
            </View>
            
            <View style={styles.qtyContainer}>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, 'remove')}>
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNumber}>{item.quantity}</Text>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, 'add')}>
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.totalText}>Total: ₹{calculateTotal()}</Text>
        <View style={styles.btnRow}>
          <TouchableOpacity style={[styles.mainBtn, styles.dineBtn]} onPress={() => placeOrder('Dine-in')}>
            <Text style={styles.btnLabel}>🍽️ Dine-in</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.mainBtn, styles.parcelBtn]} onPress={() => placeOrder('Parcel')}>
            <Text style={styles.btnLabel}>🥡 Parcel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  title: { fontSize: 24, fontWeight: 'bold', margin: 20, color: '#333' },
  itemCard: { 
    backgroundColor: '#fff', padding: 15, borderRadius: 12, marginHorizontal: 15, marginBottom: 10,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    elevation: 3
  },
  itemName: { fontSize: 18, fontWeight: '500' },
  itemPrice: { color: '#666', marginTop: 5 },
  qtyContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff1e6', borderRadius: 8, padding: 5 },
  qtyBtn: { backgroundColor: '#fc8019', width: 35, height: 35, borderRadius: 5, justifyContent: 'center', alignItems: 'center' },
  qtyText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  qtyNumber: { marginHorizontal: 15, fontSize: 18, fontWeight: 'bold' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#fff', padding: 20, borderTopLeftRadius: 25, borderTopRightRadius: 25, elevation: 20 },
  totalText: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  btnRow: { flexDirection: 'row', justifyContent: 'space-between' },
  mainBtn: { flex: 0.48, padding: 15, borderRadius: 10, alignItems: 'center' },
  dineBtn: { backgroundColor: '#60b246' },
  parcelBtn: { backgroundColor: '#fc8019' },
  btnLabel: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});