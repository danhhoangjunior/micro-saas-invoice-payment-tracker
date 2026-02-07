import React from 'react';
import { View, TouchableOpacity, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  className?: string;
  style?: ViewStyle;
  animated?: boolean;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const Card: React.FC<CardProps> = ({
  children,
  onPress,
  className = '',
  style,
  animated = true,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (animated && onPress) {
      scale.value = withSpring(0.98, { damping: 15, stiffness: 300 });
    }
  };

  const handlePressOut = () => {
    if (animated && onPress) {
      scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    }
  };

  const baseClasses = 'bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm';

  if (onPress) {
    return (
      <AnimatedTouchable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
        style={[animatedStyle, style]}
        className={`${baseClasses} ${className}`}
      >
        {children}
      </AnimatedTouchable>
    );
  }

  return (
    <View className={`${baseClasses} ${className}`} style={style}>
      {children}
    </View>
  );
};

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'primary' | 'success' | 'warning' | 'danger';
  onPress?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = 'primary',
  onPress,
}) => {
  const getColorClasses = () => {
    switch (color) {
      case 'success':
        return 'bg-success-50 dark:bg-success-500/20';
      case 'warning':
        return 'bg-warning-50 dark:bg-warning-500/20';
      case 'danger':
        return 'bg-danger-50 dark:bg-danger-500/20';
      default:
        return 'bg-primary-50 dark:bg-primary-500/20';
    }
  };

  const getIconBgClasses = () => {
    switch (color) {
      case 'success':
        return 'bg-success-100 dark:bg-success-500/30';
      case 'warning':
        return 'bg-warning-100 dark:bg-warning-500/30';
      case 'danger':
        return 'bg-danger-100 dark:bg-danger-500/30';
      default:
        return 'bg-primary-100 dark:bg-primary-500/30';
    }
  };

  return (
    <Card onPress={onPress} className={`${getColorClasses()}`}>
      <View className="flex-row items-start justify-between">
        <View className="flex-1">
          <View className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            <Animated.Text className="text-sm text-gray-600 dark:text-gray-400">
              {title}
            </Animated.Text>
          </View>
          <Animated.Text className="text-2xl font-bold text-gray-900 dark:text-white">
            {value}
          </Animated.Text>
          {subtitle && (
            <Animated.Text className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {subtitle}
            </Animated.Text>
          )}
          {trend && (
            <View className="flex-row items-center mt-2">
              <Animated.Text
                className={`text-xs font-medium ${
                  trend.isPositive ? 'text-success-600' : 'text-danger-600'
                }`}
              >
                {trend.isPositive ? '+' : ''}{trend.value}%
              </Animated.Text>
              <Animated.Text className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                vs last month
              </Animated.Text>
            </View>
          )}
        </View>
        {icon && (
          <View className={`p-2 rounded-xl ${getIconBgClasses()}`}>
            {icon}
          </View>
        )}
      </View>
    </Card>
  );
};
