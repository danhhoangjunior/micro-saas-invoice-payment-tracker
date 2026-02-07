import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Client } from '@/types';
import { Card } from './ui/Card';
import { Avatar } from './ui/Avatar';

interface ClientCardProps {
  client: Client;
  onPress: () => void;
  index?: number;
}

export const ClientCard: React.FC<ClientCardProps> = ({ client, onPress, index = 0 }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <Animated.View entering={FadeInRight.delay(index * 50).springify()}>
      <Card onPress={onPress} className="mb-3">
        <View className="flex-row items-center">
          <Avatar name={client.name} size="lg" />
          <View className="flex-1 ml-3">
            <Text className="text-base font-semibold text-gray-900 dark:text-white">
              {client.name}
            </Text>
            {client.company && (
              <Text className="text-sm text-gray-500 dark:text-gray-400">
                {client.company}
              </Text>
            )}
            <View className="flex-row items-center mt-1">
              <Ionicons name="mail-outline" size={12} color="#9CA3AF" />
              <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                {client.email}
              </Text>
            </View>
          </View>
          <View className="items-end">
            <Text className="text-base font-bold text-gray-900 dark:text-white">
              {formatCurrency(client.totalRevenue)}
            </Text>
            <Text className="text-xs text-gray-500 dark:text-gray-400">
              {client.invoiceCount} invoice{client.invoiceCount !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>
      </Card>
    </Animated.View>
  );
};
