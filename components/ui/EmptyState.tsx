import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Button } from './Button';

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <Animated.View 
      entering={FadeInUp.delay(200).springify()}
      className="flex-1 items-center justify-center px-8 py-12"
    >
      <View className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 items-center justify-center mb-6">
        <Ionicons name={icon} size={40} color="#9CA3AF" />
      </View>
      <Text className="text-xl font-semibold text-gray-900 dark:text-white text-center mb-2">
        {title}
      </Text>
      <Text className="text-base text-gray-500 dark:text-gray-400 text-center mb-6 max-w-xs">
        {description}
      </Text>
      {actionLabel && onAction && (
        <Button
          title={actionLabel}
          onPress={onAction}
          variant="primary"
          icon="add-circle-outline"
        />
      )}
    </Animated.View>
  );
};
