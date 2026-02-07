import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  className?: string;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  className = '',
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const getVariantClasses = () => {
    const baseClasses = 'flex-row items-center justify-center rounded-xl';
    
    switch (variant) {
      case 'primary':
        return `${baseClasses} bg-primary-600 ${disabled ? 'opacity-50' : 'active:bg-primary-700'}`;
      case 'secondary':
        return `${baseClasses} bg-gray-100 dark:bg-gray-800 ${disabled ? 'opacity-50' : ''}`;
      case 'outline':
        return `${baseClasses} border-2 border-primary-600 ${disabled ? 'opacity-50' : ''}`;
      case 'ghost':
        return `${baseClasses} ${disabled ? 'opacity-50' : ''}`;
      case 'danger':
        return `${baseClasses} bg-danger-500 ${disabled ? 'opacity-50' : 'active:bg-danger-600'}`;
      default:
        return baseClasses;
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-2';
      case 'md':
        return 'px-4 py-3';
      case 'lg':
        return 'px-6 py-4';
      default:
        return 'px-4 py-3';
    }
  };

  const getTextClasses = () => {
    const sizeClasses = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : 'text-base';
    
    switch (variant) {
      case 'primary':
      case 'danger':
        return `${sizeClasses} font-semibold text-white`;
      case 'secondary':
        return `${sizeClasses} font-semibold text-gray-800 dark:text-gray-100`;
      case 'outline':
      case 'ghost':
        return `${sizeClasses} font-semibold text-primary-600 dark:text-primary-400`;
      default:
        return `${sizeClasses} font-semibold`;
    }
  };

  const getIconColor = () => {
    switch (variant) {
      case 'primary':
      case 'danger':
        return '#FFFFFF';
      case 'secondary':
        return '#374151';
      case 'outline':
      case 'ghost':
        return '#4F46E5';
      default:
        return '#374151';
    }
  };

  const getIconSize = () => {
    switch (size) {
      case 'sm':
        return 16;
      case 'lg':
        return 24;
      default:
        return 20;
    }
  };

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={animatedStyle}
      className={`${getVariantClasses()} ${getSizeClasses()} ${fullWidth ? 'w-full' : ''} ${className}`}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator 
          color={variant === 'primary' || variant === 'danger' ? '#FFFFFF' : '#4F46E5'} 
          size="small" 
        />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <Ionicons 
              name={icon} 
              size={getIconSize()} 
              color={getIconColor()} 
              style={{ marginRight: 8 }} 
            />
          )}
          <Text className={getTextClasses()}>{title}</Text>
          {icon && iconPosition === 'right' && (
            <Ionicons 
              name={icon} 
              size={getIconSize()} 
              color={getIconColor()} 
              style={{ marginLeft: 8 }} 
            />
          )}
        </>
      )}
    </AnimatedTouchable>
  );
};
