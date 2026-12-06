import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details || 'No details yet.'}</Text>
      <Text style={styles.action}>Tap to add to order</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', padding: 15, borderRadius: 12, marginBottom: 11, elevation: 2 },
  name: { fontSize: 17, fontWeight: 'bold', color: '#34251C' },
  price: { marginTop: 4, fontWeight: '600', color: '#7A4E2D' },
  details: { marginTop: 6, color: '#555555' },
  action: { marginTop: 8, color: '#7A4E2D', fontWeight: '600' },
});
