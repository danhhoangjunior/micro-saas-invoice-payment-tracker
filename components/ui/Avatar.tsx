import React from 'react';
import { View, Text, Image } from 'react-native';

interface AvatarProps {
  name: string;
  imageUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  name,
  imageUrl,
  size = 'md',
  className = '',
}) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return { container: 'w-8 h-8', text: 'text-xs' };
      case 'md':
        return { container: 'w-10 h-10', text: 'text-sm' };
      case 'lg':
        return { container: 'w-12 h-12', text: 'text-base' };
      case 'xl':
        return { container: 'w-16 h-16', text: 'text-lg' };
      default:
        return { container: 'w-10 h-10', text: 'text-sm' };
    }
  };

  const getBackgroundColor = (name: string) => {
    const colors = [
      'bg-primary-500',
      'bg-success-500',
      'bg-warning-500',
      'bg-pink-500',
      'bg-purple-500',
      'bg-cyan-500',
      'bg-orange-500',
      'bg-teal-500',
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const sizeClasses = getSizeClasses();

  if (imageUrl) {
    return (
      <Image
        source={{ uri: imageUrl }}
        className={`${sizeClasses.container} rounded-full ${className}`}
      />
    );
  }

  return (
    <View
      className={`${sizeClasses.container} rounded-full items-center justify-center ${getBackgroundColor(name)} ${className}`}
    >
      <Text className={`${sizeClasses.text} font-semibold text-white`}>
        {getInitials(name)}
      </Text>
    </View>
  );
};
