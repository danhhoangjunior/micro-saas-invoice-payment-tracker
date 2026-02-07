import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withRepeat, 
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useEffect } from 'react';

interface LoadingProps {
  size?: 'small' | 'large';
  color?: string;
  message?: string;
  fullScreen?: boolean;
}

export const Loading: React.FC<LoadingProps> = ({
  size = 'large',
  color = '#4F46E5',
  message,
  fullScreen = false,
}) => {
  const Container = fullScreen ? View : View;

  return (
    <Container
      className={`items-center justify-center ${
        fullScreen ? 'flex-1 bg-gray-50 dark:bg-gray-900' : 'py-8'
      }`}
    >
      <ActivityIndicator size={size} color={color} />
      {message && (
        <Text className="mt-4 text-base text-gray-600 dark:text-gray-400">
          {message}
        </Text>
      )}
    </Container>
  );
};

interface SkeletonProps {
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 20,
  borderRadius = 8,
  className = '',
}) => {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.7, { duration: 800, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        animatedStyle,
        {
          width,
          height,
          borderRadius,
          backgroundColor: '#E5E7EB',
        },
      ]}
      className={`dark:bg-gray-700 ${className}`}
    />
  );
};

export const InvoiceCardSkeleton: React.FC = () => {
  return (
    <View className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-3">
      <View className="flex-row items-center justify-between mb-3">
        <Skeleton width={100} height={16} />
        <Skeleton width={60} height={24} borderRadius={12} />
      </View>
      <Skeleton width={150} height={20} className="mb-2" />
      <View className="flex-row items-center justify-between">
        <Skeleton width={80} height={14} />
        <Skeleton width={100} height={24} />
      </View>
    </View>
  );
};

export const ClientCardSkeleton: React.FC = () => {
  return (
    <View className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-3">
      <View className="flex-row items-center">
        <Skeleton width={48} height={48} borderRadius={24} />
        <View className="ml-3 flex-1">
          <Skeleton width={120} height={18} className="mb-2" />
          <Skeleton width={180} height={14} />
        </View>
      </View>
    </View>
  );
};

export const StatCardSkeleton: React.FC = () => {
  return (
    <View className="bg-white dark:bg-gray-800 rounded-2xl p-4 flex-1 mr-3">
      <Skeleton width={80} height={14} className="mb-2" />
      <Skeleton width={100} height={28} className="mb-1" />
      <Skeleton width={60} height={12} />
    </View>
  );
};
