import React, { useEffect, useState } from 'react';
import { View, Text, Image, Button, ActivityIndicator } from 'react-native';
import { fetchRandomPetImage } from '../api/api';
import { useCartStore } from '../store/useCartStore';

export default function PetListScreen() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  const loadImage = async () => {
    try {
      setLoading(true);
      const res = await fetchRandomPetImage();
      setImage(res.data.message);
    } catch (error) {
      alert('Error fetching image');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadImage();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      {loading ? (
        <ActivityIndicator />
      ) : (
        image && (
          <Image
            source={{ uri: image }}
            style={{ width: 200, height: 200 }}
          />
        )
      )}

      <Button
        title="Add To Cart"
        onPress={() =>
          addToCart({
            id: Date.now(),
            name: 'Random Dog',
            breed: 'Unknown',
            price: 500,
            image,
          })
        }
      />
    </View>
  );
}