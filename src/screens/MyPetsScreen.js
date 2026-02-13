import React from 'react';
import { View, Text, FlatList, Image, Button } from 'react-native';
import { useCartStore } from '../store/useCartStore';
import { usePetStore } from '../store/usePetStore';

export default function MyPetsScreen() {
  const pets = usePetStore((state) => state.pets);
  const addToCart = useCartStore((state) => state.addToCart);

  if (pets.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>No pets added yet.</Text>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={{ padding: 15 }}
      data={pets}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View
          style={{
            backgroundColor: '#fff',
            padding: 15,
            borderRadius: 10,
            marginBottom: 15,
            elevation: 3,
          }}
        >
          <Image
            source={{ uri: item.image }}
            style={{
              width: '100%',
              height: 200,
              borderRadius: 10,
              marginBottom: 10,
            }}
          />

          <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
            {item.name}
          </Text>
          <Text>Breed: {item.breed}</Text>
          <Text>Age: {item.age}</Text>
          <Text style={{ fontWeight: 'bold' }}>₹{item.price}</Text>

          <Button
            title="Add To Cart"
            onPress={() => addToCart(item)}
          />
        </View>
      )}
    />
  );
}