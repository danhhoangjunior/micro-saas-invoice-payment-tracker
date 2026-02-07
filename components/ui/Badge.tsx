import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { InvoiceStatus, PaymentStatus, PaymentMethod } from '@/types';

interface StatusBadgeProps {
  status: InvoiceStatus | PaymentStatus;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'draft':
        return {
          bg: 'bg-gray-100 dark:bg-gray-700',
          text: 'text-gray-600 dark:text-gray-300',
          label: 'Draft',
          icon: 'document-text-outline' as const,
        };
      case 'sent':
        return {
          bg: 'bg-blue-100 dark:bg-blue-900/30',
          text: 'text-blue-600 dark:text-blue-400',
          label: 'Sent',
          icon: 'send-outline' as const,
        };
      case 'paid':
      case 'completed':
        return {
          bg: 'bg-success-100 dark:bg-success-500/20',
          text: 'text-success-600 dark:text-success-400',
          label: status === 'paid' ? 'Paid' : 'Completed',
          icon: 'checkmark-circle-outline' as const,
        };
      case 'overdue':
        return {
          bg: 'bg-danger-100 dark:bg-danger-500/20',
          text: 'text-danger-600 dark:text-danger-400',
          label: 'Overdue',
          icon: 'alert-circle-outline' as const,
        };
      case 'cancelled':
        return {
          bg: 'bg-gray-100 dark:bg-gray-700',
          text: 'text-gray-500 dark:text-gray-400',
          label: 'Cancelled',
          icon: 'close-circle-outline' as const,
        };
      case 'pending':
        return {
          bg: 'bg-warning-100 dark:bg-warning-500/20',
          text: 'text-warning-600 dark:text-warning-400',
          label: 'Pending',
          icon: 'time-outline' as const,
        };
      case 'failed':
        return {
          bg: 'bg-danger-100 dark:bg-danger-500/20',
          text: 'text-danger-600 dark:text-danger-400',
          label: 'Failed',
          icon: 'close-circle-outline' as const,
        };
      case 'refunded':
        return {
          bg: 'bg-purple-100 dark:bg-purple-900/30',
          text: 'text-purple-600 dark:text-purple-400',
          label: 'Refunded',
          icon: 'return-down-back-outline' as const,
        };
      default:
        return {
          bg: 'bg-gray-100 dark:bg-gray-700',
          text: 'text-gray-600 dark:text-gray-300',
          label: status,
          icon: 'ellipse-outline' as const,
        };
    }
  };

  const config = getStatusConfig();
  const sizeClasses = size === 'sm' ? 'px-2 py-1' : 'px-3 py-1.5';
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';
  const iconSize = size === 'sm' ? 12 : 14;

  return (
    <View className={`flex-row items-center rounded-full ${config.bg} ${sizeClasses}`}>
      <Ionicons 
        name={config.icon} 
        size={iconSize} 
        color={config.text.includes('success') ? '#059669' : 
               config.text.includes('danger') ? '#DC2626' :
               config.text.includes('warning') ? '#D97706' :
               config.text.includes('blue') ? '#2563EB' :
               config.text.includes('purple') ? '#7C3AED' : '#6B7280'} 
        style={{ marginRight: 4 }}
      />
      <Text className={`${textSize} font-medium ${config.text}`}>
        {config.label}
      </Text>
    </View>
  );
};

interface PaymentMethodBadgeProps {
  method: PaymentMethod;
  size?: 'sm' | 'md';
}

export const PaymentMethodBadge: React.FC<PaymentMethodBadgeProps> = ({ method, size = 'md' }) => {
  const getMethodConfig = () => {
    switch (method) {
      case 'stripe':
        return {
          bg: 'bg-indigo-100 dark:bg-indigo-900/30',
          text: 'text-indigo-600 dark:text-indigo-400',
          label: 'Stripe',
          icon: 'card-outline' as const,
        };
      case 'paypal':
        return {
          bg: 'bg-blue-100 dark:bg-blue-900/30',
          text: 'text-blue-700 dark:text-blue-400',
          label: 'PayPal',
          icon: 'logo-paypal' as const,
        };
      case 'bank_transfer':
        return {
          bg: 'bg-success-100 dark:bg-success-500/20',
          text: 'text-success-600 dark:text-success-400',
          label: 'Bank Transfer',
          icon: 'business-outline' as const,
        };
      case 'cash':
        return {
          bg: 'bg-warning-100 dark:bg-warning-500/20',
          text: 'text-warning-600 dark:text-warning-400',
          label: 'Cash',
          icon: 'cash-outline' as const,
        };
      case 'other':
      default:
        return {
          bg: 'bg-gray-100 dark:bg-gray-700',
          text: 'text-gray-600 dark:text-gray-300',
          label: 'Other',
          icon: 'ellipsis-horizontal-outline' as const,
        };
    }
  };

  const config = getMethodConfig();
  const sizeClasses = size === 'sm' ? 'px-2 py-1' : 'px-3 py-1.5';
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';
  const iconSize = size === 'sm' ? 12 : 14;

  return (
    <View className={`flex-row items-center rounded-full ${config.bg} ${sizeClasses}`}>
      <Ionicons 
        name={config.icon} 
        size={iconSize} 
        color={config.text.includes('indigo') ? '#4F46E5' :
               config.text.includes('blue') ? '#1D4ED8' :
               config.text.includes('success') ? '#059669' :
               config.text.includes('warning') ? '#D97706' : '#6B7280'} 
        style={{ marginRight: 4 }}
      />
      <Text className={`${textSize} font-medium ${config.text}`}>
        {config.label}
      </Text>
    </View>
  );
};
