import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Invoice } from '@/types';
import { StatusBadge, PaymentMethodBadge } from './ui/Badge';
import { Card } from './ui/Card';

interface InvoiceCardProps {
  invoice: Invoice;
  onPress: () => void;
  index?: number;
}

export const InvoiceCard: React.FC<InvoiceCardProps> = ({ invoice, onPress, index = 0 }) => {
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

  const isOverdue = () => {
    if (invoice.status === 'paid' || invoice.status === 'cancelled') return false;
    const dueDate = new Date(invoice.dueDate);
    return dueDate < new Date();
  };

  return (
    <Animated.View entering={FadeInRight.delay(index * 50).springify()}>
      <Card onPress={onPress} className="mb-3">
        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-row items-center">
            <View className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 items-center justify-center mr-3">
              <Ionicons name="document-text" size={20} color="#4F46E5" />
            </View>
            <View>
              <Text className="text-base font-semibold text-gray-900 dark:text-white">
                {invoice.invoiceNumber}
              </Text>
              <Text className="text-sm text-gray-500 dark:text-gray-400">
                {invoice.clientName}
              </Text>
            </View>
          </View>
          <StatusBadge status={isOverdue() && invoice.status === 'sent' ? 'overdue' : invoice.status} size="sm" />
        </View>

        <View className="flex-row items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
          <View className="flex-row items-center">
            <Ionicons name="calendar-outline" size={14} color="#9CA3AF" />
            <Text className="text-sm text-gray-500 dark:text-gray-400 ml-1">
              Due {formatDate(invoice.dueDate)}
            </Text>
          </View>
          <Text className="text-lg font-bold text-gray-900 dark:text-white">
            {formatCurrency(invoice.total)}
          </Text>
        </View>

        {invoice.paymentMethod && invoice.status === 'paid' && (
          <View className="flex-row items-center mt-2">
            <PaymentMethodBadge method={invoice.paymentMethod} size="sm" />
            <Text className="text-xs text-gray-500 dark:text-gray-400 ml-2">
              Paid on {formatDate(invoice.paidAt || '')}
            </Text>
          </View>
        )}
      </Card>
    </Animated.View>
  );
};
