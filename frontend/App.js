import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import CourtSelection from './screens/CourtSelection';
import MenuScreen from './screens/MenuScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Courts">
        <Stack.Screen name="Courts" component={CourtSelection} options={{ title: 'Select Food Court' }} />
        <Stack.Screen name="Menu" component={MenuScreen} options={{ title: 'Court Menu' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}