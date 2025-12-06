import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { APP_CONFIG } from './src/utils/constants';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import ItemListScreen from './src/screens/ItemListScreen';
import ItemFormScreen from './src/screens/ItemFormScreen';
import ItemDetailScreen from './src/screens/ItemDetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#007bff',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: APP_CONFIG.APP_NAME }}
          />
          <Stack.Screen 
            name="ItemList" 
            component={ItemListScreen}
            options={{ title: 'Lista de Itens' }}
          />
          <Stack.Screen 
            name="ItemForm" 
            component={ItemFormScreen}
            options={{ title: 'Novo Item' }}
          />
          <Stack.Screen 
            name="ItemDetail" 
            component={ItemDetailScreen}
            options={{ title: 'Detalhes do Item' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}