import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';

export default function VendorDashboard() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/orders');
      const data = await response.json();
      setOrders(data.filter(o => o.status === 'Pending'));
    } catch (err) { console.log(err); }
  };

  useEffect(() => {
    fetchOrders();
    const inv = setInterval(fetchOrders, 5000);
    return () => clearInterval(inv);
  }, []);

  const markReady = async (id) => {
    await fetch(`http://localhost:5000/api/orders/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Ready' }),
    });
    fetchOrders();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>New Orders 🔔</Text>
      <FlatList
        data={orders}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <Text style={styles.orderId}>Order #{item.id} - Court {item.court_number}</Text>
            <TouchableOpacity style={styles.btn} onPress={() => markReady(item.id)}>
              <Text style={styles.btnText}>Mark Ready</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f4f4f4' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  orderCard: { backgroundColor: '#fff', padding: 20, borderRadius: 10, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderId: { fontSize: 16, fontWeight: 'bold' },
  btn: { backgroundColor: '#60b246', padding: 10, borderRadius: 5 },
  btnText: { color: '#fff', fontWeight: 'bold' }
});