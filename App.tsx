import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider } from 'react-native-paper';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import { SCREENS } from './src/utils/screen';
import Network from './src/components/Network';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import { COLORS } from './src/utils/colors';
const Stack = createNativeStackNavigator();

const App = () => (
  <SafeAreaView edges={['top']} style={{ flex: 1 }}>
    <StatusBar barStyle="dark-content" />
    <PaperProvider>
      <Network />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={SCREENS.SPLASH}
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name={SCREENS.SPLASH} component={SplashScreen} />
          <Stack.Screen name={SCREENS.LOGIN} component={LoginScreen} />
          <Stack.Screen name={SCREENS.HOME} component={HomeScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  </SafeAreaView>
);

export default App;
