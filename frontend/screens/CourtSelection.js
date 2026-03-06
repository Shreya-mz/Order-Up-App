import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const courts = Array.from({ length: 25 }, (_, i) => ({ id: i + 1 }));

export default function CourtSelection({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Where are you eating? 🍽️</Text>
      <FlatList
        data={courts}
        numColumns={3}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('Menu', { courtId: item.id })}
          >
            <Text style={styles.cardText}>Court {item.id}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  header: { fontSize: 22, fontWeight: 'bold', marginVertical: 20, textAlign: 'center', color: '#333' },
  card: { flex: 1, margin: 8, height: 90, backgroundColor: '#fc8019', justifyContent: 'center', alignItems: 'center', borderRadius: 15, elevation: 3 },
  cardText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});