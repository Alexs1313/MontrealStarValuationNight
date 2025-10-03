import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import MontrealStarsOnboarding from './MontrealStar/MontrealStarScreens/MontrealStarsOnboarding';
import MontrealStarsHome from './MontrealStar/MontrealStarScreens/MontrealStarsHome';
import MontrealStarRules from './MontrealStar/MontrealStarScreens/MontrealStarRules';
import MontrealStarSetup from './MontrealStar/MontrealStarScreens/MontrealStarSetup';
import { MontrealStarAppContextProvider } from './MontrealStar/MontrealStarStore/montrealStarContext';
import MontrealCompanyGameplay from './MontrealStar/MontrealStarScreens/MontrealCompanyGameplay';
import MontrealSingleGameplay from './MontrealStar/MontrealStarScreens/MontrealSingleGameplay';
import Toast from 'react-native-toast-message';
import { useEffect, useState } from 'react';
import MontrealStarLoader from './MontrealStar/MontrealStarComponents/MontrealStarLoader';

const Stack = createStackNavigator();

const App = () => {
  const [startMontrealStarLoader, setStartMontrealStarLoader] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setStartMontrealStarLoader(true);
    }, 6000);
  }, []);

  return (
    <NavigationContainer>
      <MontrealStarAppContextProvider>
        {startMontrealStarLoader ? (
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen
              name="MontrealStarsOnboarding"
              component={MontrealStarsOnboarding}
            />
            <Stack.Screen
              name="MontrealStarsHome"
              component={MontrealStarsHome}
            />
            <Stack.Screen
              name="MontrealStarRules"
              component={MontrealStarRules}
            />
            <Stack.Screen
              name="MontrealStarSetup"
              component={MontrealStarSetup}
            />
            <Stack.Screen
              name="MontrealCompanyGameplay"
              component={MontrealCompanyGameplay}
            />
            <Stack.Screen
              name="MontrealSingleGameplay"
              component={MontrealSingleGameplay}
            />
          </Stack.Navigator>
        ) : (
          <MontrealStarLoader />
        )}
      </MontrealStarAppContextProvider>
      <Toast position="top" topOffset={50} />
    </NavigationContainer>
  );
};

export default App;
