import React from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { useCartStore } from '../store/useCartStore';

export default function CartScreen() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const getTotal = useCartStore((state) => state.getTotal);

  return (
    <View style={{ padding: 20 }}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 10 }}>
            <Text>{item.name} - ₹{item.price}</Text>
            <Button
              title="Remove"
              onPress={() => removeFromCart(item.id)}
            />
          </View>
        )}
      />
      <Text>Total: ₹{getTotal()}</Text>
    </View>
  );
}