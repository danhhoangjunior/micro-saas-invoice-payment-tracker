import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Payment } from '@/types';
import { Card } from './ui/Card';
import { StatusBadge, PaymentMethodBadge } from './ui/Badge';

interface PaymentCardProps {
  payment: Payment;
  onPress: () => void;
  index?: number;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({ payment, onPress, index = 0 }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Animated.View entering={FadeInRight.delay(index * 50).springify()}>
      <Card onPress={onPress} className="mb-3">
        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-row items-center flex-1">
            <View className="w-10 h-10 rounded-lg bg-success-100 dark:bg-success-500/20 items-center justify-center mr-3">
              <Ionicons name="checkmark-circle" size={20} color="#059669" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-semibold text-gray-900 dark:text-white">
                {payment.clientName}
              </Text>
              <Text className="text-sm text-gray-500 dark:text-gray-400">
                {payment.invoiceNumber}
              </Text>
            </View>
          </View>
          <Text className="text-lg font-bold text-success-600 dark:text-success-400">
            +{formatCurrency(payment.amount)}
          </Text>
        </View>

        <View className="flex-row items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
          <View className="flex-row items-center space-x-2">
            <PaymentMethodBadge method={payment.method} size="sm" />
            <StatusBadge status={payment.status} size="sm" />
          </View>
          <View className="flex-row items-center">
            <Ionicons name="calendar-outline" size={12} color="#9CA3AF" />
            <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1">
              {formatDate(payment.paidAt)}
            </Text>
          </View>
        </View>

        {payment.transactionId && (
          <View className="flex-row items-center mt-2">
            <Ionicons name="key-outline" size={12} color="#9CA3AF" />
            <Text className="text-xs text-gray-400 dark:text-gray-500 ml-1 font-mono">
              {payment.transactionId}
            </Text>
          </View>
        )}
      </Card>
    </Animated.View>
  );
};
