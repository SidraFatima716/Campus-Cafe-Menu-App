import React, { useMemo, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View, Pressable } from 'react-native';
import MenuCard from '../components/MenuCard';

const MENU = [
  { id: '1', name: 'Chicken Burger', price: 450, details: 'Grilled chicken patty with fresh vegetables.' },
  { id: '2', name: 'Zinger Burger', price: 520, details: 'Crispy chicken burger with special sauce.' },
  { id: '3', name: 'French Fries', price: 220, details: 'Golden and crispy potato fries.' },
  { id: '4', name: 'Club Sandwich', price: 380, details: 'A triple-layer sandwich with chicken and vegetables.' },
  { id: '5', name: 'Cold Coffee', price: 250, details: 'Chilled coffee served with milk.' },
];

export default function HomeScreen() {
  const [order, setOrder] = useState([]);
  const total = useMemo(() => order.reduce((sum, item) => sum + item.price, 0), [order]);

  const addToOrder = (item) => setOrder((current) => [...current, item]);
  const clearOrder = () => setOrder([]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.cafeName}>Campus Cafe</Text>
      <Text style={styles.subtitle}>Our Menu</Text>
      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard name={item.name} price={item.price} details={item.details} onPress={() => addToOrder(item)} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No menu items available.</Text>}
        contentContainerStyle={styles.list}
      />
      <View style={styles.orderBox}>
        <Text style={styles.orderTitle}>Your Order</Text>
        <Text>Items: {order.length}</Text>
        <Text>Total: Rs. {total}</Text>
        <Pressable style={styles.clearButton} onPress={clearOrder}>
          <Text style={styles.clearText}>Clear Order</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F4EF', paddingTop: 24 },
  cafeName: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#543B2A' },
  subtitle: { fontSize: 19, textAlign: 'center', marginTop: 6, marginBottom: 10 },
  list: { padding: 14, paddingBottom: 8 },
  empty: { textAlign: 'center', marginTop: 30 },
  orderBox: { backgroundColor: '#FFFFFF', margin: 14, padding: 16, borderRadius: 12 },
  orderTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
  clearButton: { backgroundColor: '#543B2A', padding: 11, borderRadius: 8, marginTop: 10 },
  clearText: { color: '#FFFFFF', textAlign: 'center', fontWeight: 'bold' },
});
