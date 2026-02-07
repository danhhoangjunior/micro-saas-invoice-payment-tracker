import { Link, Stack } from 'expo-router';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button } from '@/components/ui';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not Found' }} />
      <View className="flex-1 bg-gray-50 dark:bg-gray-900 items-center justify-center px-8">
        <Animated.View 
          entering={FadeInDown.springify()}
          className="items-center"
        >
          <View className="w-24 h-24 rounded-full bg-gray-100 dark:bg-gray-800 items-center justify-center mb-6">
            <Ionicons name="alert-circle-outline" size={48} color="#9CA3AF" />
          </View>
          <Text className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-2">
            Page Not Found
          </Text>
          <Text className="text-base text-gray-500 dark:text-gray-400 text-center mb-8">
            The screen you're looking for doesn't exist or has been moved.
          </Text>
          <Link href="/" asChild>
            <View>
              <Button
                title="Go to Dashboard"
                onPress={() => {}}
                icon="home-outline"
              />
            </View>
          </Link>
        </Animated.View>
      </View>
    </>
  );
}
