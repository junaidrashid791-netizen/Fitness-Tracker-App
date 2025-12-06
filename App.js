import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// NEW IMPORT: Status Bar
import { StatusBar } from 'react-native'; 

// Context Provider
import { ExerciseProvider } from './src/context/ExerciseContext';

// Screens
// ... (imports remain the same)
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import AddExerciseScreen from './src/screens/AddExerciseScreen';
import QuotesScreen from './src/screens/QuotesScreen';
import CompletedScreen from './src/screens/CompletedScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ExerciseProvider>
      {/* NEW: Set Status Bar Style */}
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" /> 
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Home"
          // Applied consistent header style
          screenOptions={{
            headerStyle: { backgroundColor: '#FFFFFF' }, // White header background
            headerTintColor: '#1E90FF', // Accent color for back button/title
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'FITNESS TRACKER' }} 
          />
          <Stack.Screen name="Details" component={DetailScreen} />
          <Stack.Screen name="AddExercise" component={AddExerciseScreen} />
          <Stack.Screen name="Quotes" component={QuotesScreen} />
          <Stack.Screen name="Completed" component={CompletedScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </ExerciseProvider>
  );
}