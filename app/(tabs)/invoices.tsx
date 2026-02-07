import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { useStore } from '@/hooks/store/useStore';
import { SearchInput, Button, EmptyState } from '@/components/ui';
import { InvoiceCard } from '@/components/InvoiceCard';
import { InvoiceStatus } from '@/types';

type FilterStatus = 'all' | InvoiceStatus;

export default function InvoicesScreen() {
  const { invoices } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [refreshing, setRefreshing] = useState(false);

  const filteredInvoices = useMemo(() => {
    return invoices
      .filter((invoice) => {
        const matchesSearch =
          invoice.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          invoice.clientName.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesStatus = filterStatus === 'all' || invoice.status === filterStatus;
        
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [invoices, searchQuery, filterStatus]);

  const statusFilters: { label: string; value: FilterStatus; count: number }[] = [
    { label: 'All', value: 'all', count: invoices.length },
    { label: 'Draft', value: 'draft', count: invoices.filter(i => i.status === 'draft').length },
    { label: 'Sent', value: 'sent', count: invoices.filter(i => i.status === 'sent').length },
    { label: 'Paid', value: 'paid', count: invoices.filter(i => i.status === 'paid').length },
    { label: 'Overdue', value: 'overdue', count: invoices.filter(i => i.status === 'overdue').length },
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

  const totalAmount = filteredInvoices.reduce((sum, inv) => sum + inv.total, 0);

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-900">
      {/* Header Actions */}
      <Animated.View 
        entering={FadeInDown.delay(100).springify()}
        className="px-4 pt-4 pb-2"
      >
        <View className="flex-row items-center mb-4">
          <View className="flex-1 mr-3">
            <SearchInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search invoices..."
              onClear={() => setSearchQuery('')}
            />
          </View>
          <Link href="/invoice/create" asChild>
            <TouchableOpacity className="w-12 h-12 bg-primary-600 rounded-xl items-center justify-center">
              <Ionicons name="add" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </Link>
        </View>

        {/* Status Filters */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          className="mb-2"
        >
          {statusFilters.map((filter) => (
            <TouchableOpacity
              key={filter.value}
              onPress={() => setFilterStatus(filter.value)}
              className={`mr-2 px-4 py-2 rounded-full flex-row items-center ${
                filterStatus === filter.value
                  ? 'bg-primary-600'
                  : 'bg-white dark:bg-gray-800'
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  filterStatus === filter.value
                    ? 'text-white'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {filter.label}
              </Text>
              <View
                className={`ml-2 px-2 py-0.5 rounded-full ${
                  filterStatus === filter.value
                    ? 'bg-white/20'
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}
              >
                <Text
                  className={`text-xs font-medium ${
                    filterStatus === filter.value
                      ? 'text-white'
                      : 'text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {filter.count}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      {/* Summary Bar */}
      {filteredInvoices.length > 0 && (
        <Animated.View 
          entering={FadeIn.delay(200)}
          className="px-4 py-3 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700"
        >
          <View className="flex-row items-center justify-between">
            <Text className="text-sm text-gray-500 dark:text-gray-400">
              {filteredInvoices.length} invoice{filteredInvoices.length !== 1 ? 's' : ''}
            </Text>
            <View className="flex-row items-center">
              <Text className="text-sm text-gray-500 dark:text-gray-400 mr-1">
                Total:
              </Text>
              <Text className="text-base font-semibold text-gray-900 dark:text-white">
                {formatCurrency(totalAmount)}
              </Text>
            </View>
          </View>
        </Animated.View>
      )}

      {/* Invoice List */}
      <ScrollView
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View className="py-4">
          {filteredInvoices.length > 0 ? (
            filteredInvoices.map((invoice, index) => (
              <Link key={invoice.id} href={`/invoice/${invoice.id}`} asChild>
                <View>
                  <InvoiceCard 
                    invoice={invoice} 
                    onPress={() => router.push(`/invoice/${invoice.id}`)} 
                    index={index} 
                  />
                </View>
              </Link>
            ))
          ) : (
            <EmptyState
              icon="document-text-outline"
              title={searchQuery ? 'No invoices found' : 'No invoices yet'}
              description={
                searchQuery
                  ? 'Try adjusting your search or filters'
                  : 'Create your first invoice to start tracking your income'
              }
              actionLabel={searchQuery ? undefined : 'Create Invoice'}
              onAction={searchQuery ? undefined : () => router.push('/invoice/create')}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}
