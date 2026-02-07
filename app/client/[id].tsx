import React, { useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Linking } from 'react-native';
import { useLocalSearchParams, router, Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useStore } from '@/hooks/store/useStore';
import { Card, Button, Avatar, StatusBadge } from '@/components/ui';

export default function ClientDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getClientById, invoices, deleteClient } = useStore();
  
  const client = getClientById(id);

  const clientInvoices = useMemo(() => {
    return invoices
      .filter(inv => inv.clientId === id)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [invoices, id]);

  if (!client) {
    return (
      <View className="flex-1 bg-gray-50 dark:bg-gray-900 items-center justify-center">
        <Ionicons name="person-outline" size={64} color="#9CA3AF" />
        <Text className="text-lg text-gray-500 dark:text-gray-400 mt-4">
          Client not found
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
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleCall = () => {
    if (client.phone) {
      Linking.openURL(`tel:${client.phone}`);
    }
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${client.email}`);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Client',
      `Are you sure you want to delete ${client.name}? This will not delete their invoices.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteClient(client.id);
            router.back();
          },
        },
      ]
    );
  };

  const paidInvoices = clientInvoices.filter(inv => inv.status === 'paid');
  const pendingInvoices = clientInvoices.filter(inv => inv.status === 'sent' || inv.status === 'overdue');

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-900">
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4 py-4">
          {/* Profile Header */}
          <Animated.View entering={FadeInDown.delay(100).springify()}>
            <Card className="mb-4 items-center">
              <Avatar name={client.name} size="xl" className="mb-4" />
              <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {client.name}
              </Text>
              {client.company && (
                <Text className="text-base text-gray-500 dark:text-gray-400 mb-4">
                  {client.company}
                </Text>
              )}

              {/* Quick Actions */}
              <View className="flex-row mt-2">
                <TouchableOpacity
                  onPress={handleEmail}
                  className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full items-center justify-center mx-2"
                >
                  <Ionicons name="mail" size={22} color="#4F46E5" />
                </TouchableOpacity>
                {client.phone && (
                  <TouchableOpacity
                    onPress={handleCall}
                    className="w-12 h-12 bg-success-100 dark:bg-success-500/20 rounded-full items-center justify-center mx-2"
                  >
                    <Ionicons name="call" size={22} color="#059669" />
                  </TouchableOpacity>
                )}
                <Link href="/invoice/create" asChild>
                  <TouchableOpacity
                    className="w-12 h-12 bg-warning-100 dark:bg-warning-500/20 rounded-full items-center justify-center mx-2"
                  >
                    <Ionicons name="document-text" size={22} color="#D97706" />
                  </TouchableOpacity>
                </Link>
              </View>
            </Card>
          </Animated.View>

          {/* Stats */}
          <Animated.View entering={FadeInDown.delay(200).springify()}>
            <View className="flex-row mb-4">
              <Card className="flex-1 mr-2 items-center">
                <Text className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(client.totalRevenue)}
                </Text>
                <Text className="text-sm text-gray-500 dark:text-gray-400">
                  Total Revenue
                </Text>
              </Card>
              <Card className="flex-1 ml-2 items-center">
                <Text className="text-2xl font-bold text-gray-900 dark:text-white">
                  {clientInvoices.length}
                </Text>
                <Text className="text-sm text-gray-500 dark:text-gray-400">
                  Total Invoices
                </Text>
              </Card>
            </View>
          </Animated.View>

          {/* Contact Info */}
          <Animated.View entering={FadeInDown.delay(300).springify()}>
            <Card className="mb-4">
              <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Contact Information
              </Text>

              <View className="flex-row items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <View className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 items-center justify-center mr-3">
                  <Ionicons name="mail-outline" size={20} color="#6B7280" />
                </View>
                <View className="flex-1">
                  <Text className="text-xs text-gray-500 dark:text-gray-400">Email</Text>
                  <Text className="text-base text-gray-900 dark:text-white">
                    {client.email}
                  </Text>
                </View>
              </View>

              {client.phone && (
                <View className="flex-row items-center py-3 border-b border-gray-100 dark:border-gray-700">
                  <View className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 items-center justify-center mr-3">
                    <Ionicons name="call-outline" size={20} color="#6B7280" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs text-gray-500 dark:text-gray-400">Phone</Text>
                    <Text className="text-base text-gray-900 dark:text-white">
                      {client.phone}
                    </Text>
                  </View>
                </View>
              )}

              {client.address && (
                <View className="flex-row items-center py-3">
                  <View className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 items-center justify-center mr-3">
                    <Ionicons name="location-outline" size={20} color="#6B7280" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs text-gray-500 dark:text-gray-400">Address</Text>
                    <Text className="text-base text-gray-900 dark:text-white">
                      {client.address}
                      {client.city && `, ${client.city}`}
                      {client.country && `, ${client.country}`}
                    </Text>
                  </View>
                </View>
              )}
            </Card>
          </Animated.View>

          {/* Recent Invoices */}
          <Animated.View entering={FadeInUp.delay(400).springify()}>
            <Card className="mb-4">
              <View className="flex-row items-center justify-between mb-4">
                <Text className="text-lg font-semibold text-gray-900 dark:text-white">
                  Recent Invoices
                </Text>
                <Text className="text-sm text-gray-500 dark:text-gray-400">
                  {paidInvoices.length} paid, {pendingInvoices.length} pending
                </Text>
              </View>

              {clientInvoices.length > 0 ? (
                clientInvoices.slice(0, 5).map((invoice, index) => (
                  <Link key={invoice.id} href={`/invoice/${invoice.id}`} asChild>
                    <TouchableOpacity
                      className={`flex-row items-center justify-between py-3 ${
                        index < Math.min(clientInvoices.length, 5) - 1
                          ? 'border-b border-gray-100 dark:border-gray-700'
                          : ''
                      }`}
                    >
                      <View className="flex-row items-center flex-1">
                        <View className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 items-center justify-center mr-3">
                          <Ionicons name="document-text-outline" size={18} color="#6B7280" />
                        </View>
                        <View className="flex-1">
                          <Text className="text-base font-medium text-gray-900 dark:text-white">
                            {invoice.invoiceNumber}
                          </Text>
                          <Text className="text-sm text-gray-500 dark:text-gray-400">
                            {formatDate(invoice.createdAt)}
                          </Text>
                        </View>
                      </View>
                      <View className="items-end">
                        <Text className="text-base font-semibold text-gray-900 dark:text-white mb-1">
                          {formatCurrency(invoice.total)}
                        </Text>
                        <StatusBadge status={invoice.status} size="sm" />
                      </View>
                    </TouchableOpacity>
                  </Link>
                ))
              ) : (
                <View className="items-center py-6">
                  <Ionicons name="document-text-outline" size={40} color="#9CA3AF" />
                  <Text className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    No invoices yet
                  </Text>
                </View>
              )}
            </Card>
          </Animated.View>

          {/* Notes */}
          {client.notes && (
            <Animated.View entering={FadeInUp.delay(500).springify()}>
              <Card className="mb-4">
                <View className="flex-row items-center mb-2">
                  <Ionicons name="create-outline" size={18} color="#6B7280" />
                  <Text className="text-sm font-medium text-gray-500 dark:text-gray-400 ml-2">
                    Notes
                  </Text>
                </View>
                <Text className="text-base text-gray-700 dark:text-gray-300">
                  {client.notes}
                </Text>
              </Card>
            </Animated.View>
          )}

          {/* Client Since */}
          <Animated.View entering={FadeInUp.delay(600).springify()}>
            <View className="items-center py-4">
              <Text className="text-sm text-gray-500 dark:text-gray-400">
                Client since {formatDate(client.createdAt)}
              </Text>
            </View>
          </Animated.View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <Animated.View 
        entering={FadeInUp.delay(700).springify()}
        className="px-4 py-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700"
      >
        <View className="flex-row">
          <View className="flex-1 mr-2">
            <Link href="/invoice/create" asChild>
              <View>
                <Button
                  title="Create Invoice"
                  onPress={() => {}}
                  icon="add-circle-outline"
                  fullWidth
                />
              </View>
            </Link>
          </View>
          <TouchableOpacity
            onPress={handleDelete}
            className="w-12 h-12 bg-danger-100 dark:bg-danger-500/20 rounded-xl items-center justify-center"
          >
            <Ionicons name="trash-outline" size={22} color="#DC2626" />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}
