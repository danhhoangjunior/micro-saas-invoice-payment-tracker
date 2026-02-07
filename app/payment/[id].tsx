import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Share } from 'react-native';
import { useLocalSearchParams, router, Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useStore } from '@/hooks/store/useStore';
import { Card, Button, StatusBadge, PaymentMethodBadge } from '@/components/ui';

export default function PaymentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { payments, getInvoiceById, getClientById } = useStore();
  
  const payment = payments.find(p => p.id === id);
  const invoice = payment ? getInvoiceById(payment.invoiceId) : undefined;
  const client = payment ? getClientById(payment.clientId) : undefined;

  if (!payment) {
    return (
      <View className="flex-1 bg-gray-50 dark:bg-gray-900 items-center justify-center">
        <Ionicons name="card-outline" size={64} color="#9CA3AF" />
        <Text className="text-lg text-gray-500 dark:text-gray-400 mt-4">
          Payment not found
        </Text>
        <Button
          title="Go Back"
          onPress={() => router.back()}
          variant="secondary"
          className="mt-4"
        />
      </View>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Payment Receipt\n\nAmount: ${formatCurrency(payment.amount)}\nInvoice: ${payment.invoiceNumber}\nClient: ${payment.clientName}\nDate: ${formatDate(payment.paidAt)}\nMethod: ${payment.method}\n${payment.transactionId ? `Transaction ID: ${payment.transactionId}` : ''}`,
        title: 'Payment Receipt',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share payment details');
    }
  };

  const handleDownloadReceipt = () => {
    Alert.alert('Coming Soon', 'PDF receipt download will be available in a future update');
  };

  const getMethodIcon = (): keyof typeof Ionicons.glyphMap => {
    switch (payment.method) {
      case 'stripe': return 'card';
      case 'paypal': return 'logo-paypal';
      case 'bank_transfer': return 'business';
      case 'cash': return 'cash';
      default: return 'ellipsis-horizontal';
    }
  };

  const getMethodColor = () => {
    switch (payment.method) {
      case 'stripe': return '#635BFF';
      case 'paypal': return '#003087';
      case 'bank_transfer': return '#10B981';
      case 'cash': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-900">
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4 py-4">
          {/* Payment Amount Header */}
          <Animated.View entering={FadeInDown.delay(100).springify()}>
            <Card className="mb-4 items-center bg-success-50 dark:bg-success-500/10">
              <View className="w-16 h-16 rounded-full bg-success-100 dark:bg-success-500/20 items-center justify-center mb-4">
                <Ionicons name="checkmark-circle" size={40} color="#059669" />
              </View>
              <Text className="text-sm text-success-600 dark:text-success-400 font-medium mb-1">
                Payment Received
              </Text>
              <Text className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {formatCurrency(payment.amount)}
              </Text>
              <View className="flex-row items-center">
                <StatusBadge status={payment.status} />
              </View>
            </Card>
          </Animated.View>

          {/* Payment Details */}
          <Animated.View entering={FadeInDown.delay(200).springify()}>
            <Card className="mb-4">
              <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Payment Details
              </Text>

              <View className="flex-row items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <View 
                  className="w-10 h-10 rounded-full items-center justify-center mr-3"
                  style={{ backgroundColor: `${getMethodColor()}20` }}
                >
                  <Ionicons name={getMethodIcon()} size={20} color={getMethodColor()} />
                </View>
                <View className="flex-1">
                  <Text className="text-xs text-gray-500 dark:text-gray-400">Payment Method</Text>
                  <PaymentMethodBadge method={payment.method} />
                </View>
              </View>

              <View className="flex-row items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <View className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 items-center justify-center mr-3">
                  <Ionicons name="calendar" size={20} color="#6B7280" />
                </View>
                <View className="flex-1">
                  <Text className="text-xs text-gray-500 dark:text-gray-400">Date & Time</Text>
                  <Text className="text-base text-gray-900 dark:text-white">
                    {formatDate(payment.paidAt)}
                  </Text>
                </View>
              </View>

              {payment.transactionId && (
                <View className="flex-row items-center py-3">
                  <View className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 items-center justify-center mr-3">
                    <Ionicons name="key" size={20} color="#6B7280" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs text-gray-500 dark:text-gray-400">Transaction ID</Text>
                    <Text className="text-base text-gray-900 dark:text-white font-mono">
                      {payment.transactionId}
                    </Text>
                  </View>
                </View>
              )}
            </Card>
          </Animated.View>

          {/* Invoice & Client */}
          <Animated.View entering={FadeInDown.delay(300).springify()}>
            <Card className="mb-4">
              <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Related Information
              </Text>

              {/* Invoice Link */}
              <Link href={`/invoice/${payment.invoiceId}`} asChild>
                <TouchableOpacity className="flex-row items-center py-3 border-b border-gray-100 dark:border-gray-700">
                  <View className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 items-center justify-center mr-3">
                    <Ionicons name="document-text" size={20} color="#4F46E5" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs text-gray-500 dark:text-gray-400">Invoice</Text>
                    <Text className="text-base font-medium text-gray-900 dark:text-white">
                      {payment.invoiceNumber}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>
              </Link>

              {/* Client Link */}
              <Link href={`/client/${payment.clientId}`} asChild>
                <TouchableOpacity className="flex-row items-center py-3">
                  <View className="w-10 h-10 rounded-full bg-warning-100 dark:bg-warning-500/20 items-center justify-center mr-3">
                    <Ionicons name="person" size={20} color="#D97706" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs text-gray-500 dark:text-gray-400">Client</Text>
                    <Text className="text-base font-medium text-gray-900 dark:text-white">
                      {payment.clientName}
                    </Text>
                    {client?.email && (
                      <Text className="text-sm text-gray-500 dark:text-gray-400">
                        {client.email}
                      </Text>
                    )}
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>
              </Link>
            </Card>
          </Animated.View>

          {/* Notes */}
          {payment.notes && (
            <Animated.View entering={FadeInUp.delay(400).springify()}>
              <Card className="mb-4">
                <View className="flex-row items-center mb-2">
                  <Ionicons name="create-outline" size={18} color="#6B7280" />
                  <Text className="text-sm font-medium text-gray-500 dark:text-gray-400 ml-2">
                    Notes
                  </Text>
                </View>
                <Text className="text-base text-gray-700 dark:text-gray-300">
                  {payment.notes}
                </Text>
              </Card>
            </Animated.View>
          )}
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <Animated.View 
        entering={FadeInUp.delay(500).springify()}
        className="px-4 py-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700"
      >
        <View className="flex-row">
          <View className="flex-1 mr-2">
            <Button
              title="Download Receipt"
              onPress={handleDownloadReceipt}
              variant="secondary"
              icon="download-outline"
              fullWidth
            />
          </View>
          <View className="flex-1 ml-2">
            <Button
              title="Share"
              onPress={handleShare}
              variant="outline"
              icon="share-outline"
              fullWidth
            />
          </View>
        </View>
      </Animated.View>
    </View>
  );
}
