import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';

import AddPetScreen from '../screens/AddPetScreen';
import PetListScreen from '../screens/PetListScreen';
import CartScreen from '../screens/CartScreen';
import MyPetsScreen from '../screens/MyPetsScreen';


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

/**
 * Bottom Tab Navigator
 */
function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#007BFF',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color, size }) => {
          let iconName;

        if (route.name === 'AddPet') {
  iconName = 'add-circle-outline';
} else if (route.name === 'Pets') {
  iconName = 'paw-outline';
} else if (route.name === 'MyPets') {
  iconName = 'heart-outline';   // 👈 Added here
} else if (route.name === 'Cart') {
  iconName = 'cart-outline';
}

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="AddPet"
        component={AddPetScreen}
        options={{ title: 'Add Pet' }}
      />
      <Tab.Screen
  name="MyPets"
  component={MyPetsScreen}
  options={{ title: 'My Pets' }}
/>
      <Tab.Screen
        name="Pets"
        component={PetListScreen}
        options={{ title: 'Pets' }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{ title: 'Cart' }}
      />
    </Tab.Navigator>
  );
}

/**
 * Root Stack (Optional but professional structure)
 */
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={BottomTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}