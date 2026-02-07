import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { useStore } from '@/hooks/store/useStore';
import { SearchInput, EmptyState, Card } from '@/components/ui';
import { PaymentCard } from '@/components/PaymentCard';
import { PaymentMethod } from '@/types';

type FilterMethod = 'all' | PaymentMethod;

export default function PaymentsScreen() {
  const { payments } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMethod, setFilterMethod] = useState<FilterMethod>('all');
  const [refreshing, setRefreshing] = useState(false);

  const filteredPayments = useMemo(() => {
    return payments
      .filter((payment) => {
        const matchesSearch =
          payment.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          payment.clientName.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesMethod = filterMethod === 'all' || payment.method === filterMethod;
        
        return matchesSearch && matchesMethod;
      })
      .sort((a, b) => new Date(b.paidAt).getTime() - new Date(a.paidAt).getTime());
  }, [payments, searchQuery, filterMethod]);

  const methodFilters: { label: string; value: FilterMethod; icon: keyof typeof Ionicons.glyphMap }[] = [
    { label: 'All', value: 'all', icon: 'wallet-outline' },
    { label: 'Stripe', value: 'stripe', icon: 'card-outline' },
    { label: 'PayPal', value: 'paypal', icon: 'logo-paypal' },
    { label: 'Bank', value: 'bank_transfer', icon: 'business-outline' },
    { label: 'Cash', value: 'cash', icon: 'cash-outline' },
  ];

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const totalReceived = filteredPayments.reduce((sum, p) => sum + p.amount, 0);

  // Calculate payment breakdown by method
  const paymentBreakdown = useMemo(() => {
    const breakdown: Record<string, { count: number; amount: number }> = {};
    payments.forEach((p) => {
      if (!breakdown[p.method]) {
        breakdown[p.method] = { count: 0, amount: 0 };
      }
      breakdown[p.method].count++;
      breakdown[p.method].amount += p.amount;
    });
    return breakdown;
  }, [payments]);

  const getMethodLabel = (method: PaymentMethod) => {
    switch (method) {
      case 'stripe': return 'Stripe';
      case 'paypal': return 'PayPal';
      case 'bank_transfer': return 'Bank Transfer';
      case 'cash': return 'Cash';
      case 'other': return 'Other';
      default: return method;
    }
  };

  const getMethodIcon = (method: PaymentMethod): keyof typeof Ionicons.glyphMap => {
    switch (method) {
      case 'stripe': return 'card';
      case 'paypal': return 'logo-paypal';
      case 'bank_transfer': return 'business';
      case 'cash': return 'cash';
      default: return 'ellipsis-horizontal';
    }
  };

  const getMethodColor = (method: PaymentMethod) => {
    switch (method) {
      case 'stripe': return '#635BFF';
      case 'paypal': return '#003087';
      case 'bank_transfer': return '#10B981';
      case 'cash': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-900">
      {/* Header Actions */}
      <Animated.View 
        entering={FadeInDown.delay(100).springify()}
        className="px-4 pt-4 pb-2"
      >
        <View className="flex-row items-center mb-4">
          <View className="flex-1">
            <SearchInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search payments..."
              onClear={() => setSearchQuery('')}
            />
          </View>
        </View>

        {/* Method Filters */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          className="mb-2"
        >
          {methodFilters.map((filter) => (
            <TouchableOpacity
              key={filter.value}
              onPress={() => setFilterMethod(filter.value)}
              className={`mr-2 px-3 py-2 rounded-full flex-row items-center ${
                filterMethod === filter.value
                  ? 'bg-primary-600'
                  : 'bg-white dark:bg-gray-800'
              }`}
            >
              <Ionicons
                name={filter.icon}
                size={16}
                color={filterMethod === filter.value ? '#FFFFFF' : '#9CA3AF'}
              />
              <Text
                className={`text-sm font-medium ml-1 ${
                  filterMethod === filter.value
                    ? 'text-white'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      {/* Summary Card */}
      {payments.length > 0 && (
        <Animated.View 
          entering={FadeIn.delay(200)}
          className="px-4 mb-2"
        >
          <Card className="bg-success-50 dark:bg-success-500/10">
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-success-100 dark:bg-success-500/20 items-center justify-center mr-3">
                  <Ionicons name="checkmark-circle" size={24} color="#059669" />
                </View>
                <View>
                  <Text className="text-sm text-gray-600 dark:text-gray-400">
                    Total Received
                  </Text>
                  <Text className="text-xl font-bold text-gray-900 dark:text-white">
                    {formatCurrency(totalReceived)}
                  </Text>
                </View>
              </View>
              <Text className="text-sm text-gray-500 dark:text-gray-400">
                {filteredPayments.length} payment{filteredPayments.length !== 1 ? 's' : ''}
              </Text>
            </View>

            {/* Payment Method Breakdown */}
            <View className="flex-row flex-wrap">
              {Object.entries(paymentBreakdown).map(([method, data]) => (
                <View 
                  key={method} 
                  className="flex-row items-center mr-4 mb-2"
                >
                  <Ionicons
                    name={getMethodIcon(method as PaymentMethod)}
                    size={14}
                    color={getMethodColor(method as PaymentMethod)}
                  />
                  <Text className="text-xs text-gray-600 dark:text-gray-400 ml-1">
                    {getMethodLabel(method as PaymentMethod)}: {formatCurrency(data.amount)}
                  </Text>
                </View>
              ))}
            </View>
          </Card>
        </Animated.View>
      )}

      {/* Payment List */}
      <ScrollView
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View className="py-2">
          {filteredPayments.length > 0 ? (
            filteredPayments.map((payment, index) => (
              <Link key={payment.id} href={`/payment/${payment.id}`} asChild>
                <View>
                  <PaymentCard 
                    payment={payment} 
                    onPress={() => router.push(`/payment/${payment.id}`)} 
                    index={index} 
                  />
                </View>
              </Link>
            ))
          ) : (
            <EmptyState
              icon="card-outline"
              title={searchQuery ? 'No payments found' : 'No payments yet'}
              description={
                searchQuery
                  ? 'Try adjusting your search or filters'
                  : 'Payments will appear here when invoices are marked as paid'
              }
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}
