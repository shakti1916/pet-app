import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { petSchema } from '../utils/validationSchema';
import { submitPet } from '../api/api';
import { usePetStore } from '../store/usePetStore';

export default function AddPetScreen() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const addPet = usePetStore((state) => state.addPet);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(petSchema),
  });

  const pickImage = () => {
    launchImageLibrary({}, (response) => {
      if (!response.didCancel && !response.errorCode) {
        setImage(response.assets[0].uri);
      }
    });
  };

  const onSubmit = async (data) => {
  try {
    setLoading(true);

    const petData = {
      id: Date.now(), 
      ...data,
      image,
    };

    await submitPet(petData); 

    addPet(petData);     

    alert('Pet submitted successfully!');
  } catch (error) {
    alert('Something went wrong');
  } finally {
    setLoading(false);
  }
};

  return (
    <View style={{ padding: 20 }}>
      <Button title="Pick Image" onPress={pickImage} />
      {image && (
        <Image
          source={{ uri: image }}
          style={{ width: 150, height: 150, marginVertical: 10 }}
        />
      )}

      {['name', 'breed', 'age', 'price'].map((field) => (
        <Controller
          key={field}
          control={control}
          name={field}
          render={({ field: { onChange, value } }) => (
            <>
              <TextInput
                placeholder={field}
                value={value}
                onChangeText={onChange}
                style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
              />
              {errors[field] && (
                <Text style={{ color: 'red' }}>
                  {errors[field].message}
                </Text>
              )}
            </>
          )}
        />
      ))}

      {loading ? (
        <ActivityIndicator />
      ) : (
        <Button title="Submit" onPress={handleSubmit(onSubmit)} />
      )}
    </View>
  );
}