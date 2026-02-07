import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useStore } from '@/hooks/store/useStore';
import { Card, Button, StatusBadge, PaymentMethodBadge } from '@/components/ui';
import { PaymentMethod } from '@/types';

export default function InvoiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getInvoiceById, markInvoiceAsPaid, updateInvoice, deleteInvoice } = useStore();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  
  const invoice = getInvoiceById(id);

  if (!invoice) {
    return (
      <View className="flex-1 bg-gray-50 dark:bg-gray-900 items-center justify-center">
        <Ionicons name="document-text-outline" size={64} color="#9CA3AF" />
        <Text className="text-lg text-gray-500 dark:text-gray-400 mt-4">
          Invoice not found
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

  const handleMarkAsPaid = (method: PaymentMethod) => {
    markInvoiceAsPaid(invoice.id, method);
    setShowPaymentModal(false);
    Alert.alert('Success', 'Invoice marked as paid');
  };

  const handleSendInvoice = () => {
    if (invoice.status === 'draft') {
      updateInvoice(invoice.id, { status: 'sent' });
      Alert.alert('Success', 'Invoice sent to client');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Invoice',
      'Are you sure you want to delete this invoice? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteInvoice(invoice.id);
            router.back();
          },
        },
      ]
    );
  };

  const paymentMethods: { label: string; value: PaymentMethod; icon: keyof typeof Ionicons.glyphMap }[] = [
    { label: 'Stripe', value: 'stripe', icon: 'card-outline' },
    { label: 'PayPal', value: 'paypal', icon: 'logo-paypal' },
    { label: 'Bank Transfer', value: 'bank_transfer', icon: 'business-outline' },
    { label: 'Cash', value: 'cash', icon: 'cash-outline' },
    { label: 'Other', value: 'other', icon: 'ellipsis-horizontal-outline' },
  ];

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-900">
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4 py-4">
          {/* Header Card */}
          <Animated.View entering={FadeInDown.delay(100).springify()}>
            <Card className="mb-4">
              <View className="flex-row items-start justify-between mb-4">
                <View>
                  <Text className="text-2xl font-bold text-gray-900 dark:text-white">
                    {invoice.invoiceNumber}
                  </Text>
                  <Text className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Created on {formatDate(invoice.createdAt)}
                  </Text>
                </View>
                <StatusBadge status={invoice.status} />
              </View>

              <View className="border-t border-gray-100 dark:border-gray-700 pt-4">
                <View className="flex-row items-center mb-2">
                  <Ionicons name="person-outline" size={18} color="#6B7280" />
                  <Text className="text-base font-medium text-gray-900 dark:text-white ml-2">
                    {invoice.clientName}
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <Ionicons name="calendar-outline" size={18} color="#6B7280" />
                  <Text className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                    Due: {formatDate(invoice.dueDate)}
                  </Text>
                </View>
              </View>
            </Card>
          </Animated.View>

          {/* Items */}
          <Animated.View entering={FadeInDown.delay(200).springify()}>
            <Card className="mb-4">
              <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Line Items
              </Text>
              
              {invoice.items.map((item, index) => (
                <View 
                  key={item.id}
                  className={`py-3 ${
                    index < invoice.items.length - 1 
                      ? 'border-b border-gray-100 dark:border-gray-700' 
                      : ''
                  }`}
                >
                  <View className="flex-row items-start justify-between mb-1">
                    <Text className="text-base font-medium text-gray-900 dark:text-white flex-1 mr-4">
                      {item.description}
                    </Text>
                    <Text className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(item.amount)}
                    </Text>
                  </View>
                  <Text className="text-sm text-gray-500 dark:text-gray-400">
                    {item.quantity} × {formatCurrency(item.rate)}
                  </Text>
                </View>
              ))}

              {/* Totals */}
              <View className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                <View className="flex-row justify-between mb-2">
                  <Text className="text-sm text-gray-500 dark:text-gray-400">
                    Subtotal
                  </Text>
                  <Text className="text-sm text-gray-900 dark:text-white">
                    {formatCurrency(invoice.subtotal)}
                  </Text>
                </View>
                <View className="flex-row justify-between mb-2">
                  <Text className="text-sm text-gray-500 dark:text-gray-400">
                    Tax
                  </Text>
                  <Text className="text-sm text-gray-900 dark:text-white">
                    {formatCurrency(invoice.tax)}
                  </Text>
                </View>
                <View className="flex-row justify-between pt-2 border-t border-gray-100 dark:border-gray-700">
                  <Text className="text-lg font-bold text-gray-900 dark:text-white">
                    Total
                  </Text>
                  <Text className="text-lg font-bold text-primary-600 dark:text-primary-400">
                    {formatCurrency(invoice.total)}
                  </Text>
                </View>
              </View>
            </Card>
          </Animated.View>

          {/* Payment Info (if paid) */}
          {invoice.status === 'paid' && invoice.paymentMethod && (
            <Animated.View entering={FadeInUp.delay(300).springify()}>
              <Card className="mb-4 bg-success-50 dark:bg-success-500/10">
                <View className="flex-row items-center mb-3">
                  <Ionicons name="checkmark-circle" size={24} color="#059669" />
                  <Text className="text-lg font-semibold text-success-700 dark:text-success-400 ml-2">
                    Payment Received
                  </Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <PaymentMethodBadge method={invoice.paymentMethod} />
                  <Text className="text-sm text-gray-600 dark:text-gray-400">
                    Paid on {invoice.paidAt ? formatDate(invoice.paidAt) : 'N/A'}
                  </Text>
                </View>
              </Card>
            </Animated.View>
          )}

          {/* Notes */}
          {invoice.notes && (
            <Animated.View entering={FadeInUp.delay(400).springify()}>
              <Card className="mb-4">
                <View className="flex-row items-center mb-2">
                  <Ionicons name="create-outline" size={18} color="#6B7280" />
                  <Text className="text-sm font-medium text-gray-500 dark:text-gray-400 ml-2">
                    Notes
                  </Text>
                </View>
                <Text className="text-base text-gray-700 dark:text-gray-300">
                  {invoice.notes}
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
        {invoice.status === 'draft' && (
          <View className="flex-row mb-3">
            <View className="flex-1 mr-2">
              <Button
                title="Send Invoice"
                onPress={handleSendInvoice}
                icon="send-outline"
                fullWidth
              />
            </View>
            <TouchableOpacity
              onPress={handleDelete}
              className="w-12 h-12 bg-danger-100 dark:bg-danger-500/20 rounded-xl items-center justify-center"
            >
              <Ionicons name="trash-outline" size={22} color="#DC2626" />
            </TouchableOpacity>
          </View>
        )}

        {(invoice.status === 'sent' || invoice.status === 'overdue') && (
          <View className="flex-row">
            <View className="flex-1 mr-2">
              <Button
                title="Mark as Paid"
                onPress={() => setShowPaymentModal(true)}
                icon="checkmark-circle-outline"
                fullWidth
              />
            </View>
            <TouchableOpacity
              onPress={handleDelete}
              className="w-12 h-12 bg-danger-100 dark:bg-danger-500/20 rounded-xl items-center justify-center"
            >
              <Ionicons name="trash-outline" size={22} color="#DC2626" />
            </TouchableOpacity>
          </View>
        )}

        {invoice.status === 'paid' && (
          <View className="flex-row">
            <View className="flex-1 mr-2">
              <Button
                title="Download PDF"
                onPress={() => Alert.alert('Export', 'PDF export coming soon')}
                variant="secondary"
                icon="download-outline"
                fullWidth
              />
            </View>
            <View className="flex-1 ml-2">
              <Button
                title="Share"
                onPress={() => Alert.alert('Share', 'Share functionality coming soon')}
                variant="outline"
                icon="share-outline"
                fullWidth
              />
            </View>
          </View>
        )}
      </Animated.View>

      {/* Payment Method Modal */}
      {showPaymentModal && (
        <View className="absolute inset-0 bg-black/50 justify-end">
          <Animated.View 
            entering={FadeInUp.springify()}
            className="bg-white dark:bg-gray-800 rounded-t-3xl px-4 pt-6 pb-8"
          >
            <View className="flex-row items-center justify-between mb-6">
              <Text className="text-xl font-bold text-gray-900 dark:text-white">
                Select Payment Method
              </Text>
              <TouchableOpacity onPress={() => setShowPaymentModal(false)}>
                <Ionicons name="close" size={24} color="#6B7280" />
              </TouchableOpacity>
            </View>

            {paymentMethods.map((method) => (
              <TouchableOpacity
                key={method.value}
                onPress={() => handleMarkAsPaid(method.value)}
                className="flex-row items-center py-4 border-b border-gray-100 dark:border-gray-700"
              >
                <View className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 items-center justify-center mr-3">
                  <Ionicons name={method.icon} size={20} color="#6B7280" />
                </View>
                <Text className="text-base font-medium text-gray-900 dark:text-white flex-1">
                  {method.label}
                </Text>
                <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
              </TouchableOpacity>
            ))}
          </Animated.View>
        </View>
      )}
    </View>
  );
}
