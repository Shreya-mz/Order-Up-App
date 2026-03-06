import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from './screens/HomeScreen';
import CourtSelection from './screens/CourtSelection'; // Jo aapki screen ka naam hai
import MenuScreen from './screens/MenuScreen';
import OrderStatus from './screens/OrderStatus';
import VendorDashboard from './screens/VendorDashboard';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="HomeStudent" component={CourtSelection} options={{ title: 'Select Court' }} />
        <Stack.Screen name="Menu" component={MenuScreen} />
        <Stack.Screen name="OrderStatus" component={OrderStatus} />
        <Stack.Screen name="Vendor" component={VendorDashboard} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}