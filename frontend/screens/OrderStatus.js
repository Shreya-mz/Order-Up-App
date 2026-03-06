import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

export default function OrderStatus({ route }) {
  const { orderId } = route.params; // MenuScreen se Order ID aayegi
  const [order, setOrder] = useState(null);

  const checkStatus = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/orders/${orderId}`);
      const data = await response.json();
      setOrder(data);
    } catch (error) {
      console.error("Status check failed:", error);
    }
  };

  useEffect(() => {
    checkStatus();
    const interval = setInterval(checkStatus, 5000); // Har 5 sec mein update
    return () => clearInterval(interval);
  }, []);

  if (!order) return <ActivityIndicator size="large" style={{flex:1}} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Status</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Order ID: <Text style={styles.value}>#{order.id}</Text></Text>
        <Text style={styles.label}>Status: 
            <Text style={[styles.status, {color: order.status === 'Ready' ? '#60b246' : '#fc8019'}]}>
                {order.status}
            </Text>
        </Text>
      </View>
      {order.status === 'Ready' && (
        <Text style={styles.readyMsg}>🎉 Aapka khana tayyar hai! Counter se le lijiye.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 30 },
  card: { padding: 20, borderRadius: 15, backgroundColor: '#f9f9f9', elevation: 5 },
  label: { fontSize: 18, marginBottom: 10 },
  value: { fontWeight: 'bold' },
  status: { fontWeight: 'bold', fontSize: 22 },
  readyMsg: { marginTop: 20, textAlign: 'center', fontSize: 18, color: '#60b246', fontWeight: 'bold' }
});