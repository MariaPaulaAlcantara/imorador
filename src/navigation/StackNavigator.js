import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from '../context/AuthContext';

import LoginScreen from '../screens/LoginScreen';
import MenuScreen from '../screens/MenuScreen'; // nova tela importada

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  const { usuario } = useContext(AuthContext);

  return (
    <Stack.Navigator>
      {usuario ? (
        <Stack.Screen
          name="Menu"
          component={MenuScreen}
          options={{ headerShown: false }} // oculta o cabeçalho da stack
        />
      ) : (
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
}
