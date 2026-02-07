import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import '../global.css';

import { useColorScheme } from '@/components/useColorScheme';
import { StoreProvider } from '@/hooks/store/useStore';

export {
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <StoreProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen 
            name="invoice/[id]" 
            options={{ 
              headerShown: true,
              title: 'Invoice Details',
              headerBackTitle: 'Back',
            }} 
          />
          <Stack.Screen 
            name="invoice/create" 
            options={{ 
              presentation: 'modal',
              headerShown: true,
              title: 'Create Invoice',
            }} 
          />
          <Stack.Screen 
            name="client/[id]" 
            options={{ 
              headerShown: true,
              title: 'Client Details',
              headerBackTitle: 'Back',
            }} 
          />
          <Stack.Screen 
            name="client/create" 
            options={{ 
              presentation: 'modal',
              headerShown: true,
              title: 'Add Client',
            }} 
          />
          <Stack.Screen 
            name="payment/[id]" 
            options={{ 
              headerShown: true,
              title: 'Payment Details',
              headerBackTitle: 'Back',
            }} 
          />
        </Stack>
      </ThemeProvider>
    </StoreProvider>
  );
}
