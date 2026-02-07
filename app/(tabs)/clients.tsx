import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { useStore } from '@/hooks/store/useStore';
import { SearchInput, EmptyState } from '@/components/ui';
import { ClientCard } from '@/components/ClientCard';

type SortOption = 'name' | 'revenue' | 'recent';

export default function ClientsScreen() {
  const { clients } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('name');
  const [refreshing, setRefreshing] = useState(false);

  const filteredClients = useMemo(() => {
    const filtered = clients.filter((client) =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.company?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'revenue':
          return b.totalRevenue - a.totalRevenue;
        case 'recent':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [clients, searchQuery, sortBy]);

  const sortOptions: { label: string; value: SortOption; icon: keyof typeof Ionicons.glyphMap }[] = [
    { label: 'Name', value: 'name', icon: 'text-outline' },
    { label: 'Revenue', value: 'revenue', icon: 'trending-up-outline' },
    { label: 'Recent', value: 'recent', icon: 'time-outline' },
  ];

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const totalRevenue = clients.reduce((sum, client) => sum + client.totalRevenue, 0);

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
              placeholder="Search clients..."
              onClear={() => setSearchQuery('')}
            />
          </View>
          <Link href="/client/create" asChild>
            <TouchableOpacity className="w-12 h-12 bg-primary-600 rounded-xl items-center justify-center">
              <Ionicons name="person-add" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </Link>
        </View>

        {/* Sort Options */}
        <View className="flex-row items-center mb-2">
          <Text className="text-sm text-gray-500 dark:text-gray-400 mr-3">
            Sort by:
          </Text>
          {sortOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              onPress={() => setSortBy(option.value)}
              className={`mr-2 px-3 py-1.5 rounded-lg flex-row items-center ${
                sortBy === option.value
                  ? 'bg-primary-100 dark:bg-primary-900/30'
                  : 'bg-white dark:bg-gray-800'
              }`}
            >
              <Ionicons
                name={option.icon}
                size={14}
                color={sortBy === option.value ? '#4F46E5' : '#9CA3AF'}
              />
              <Text
                className={`text-sm font-medium ml-1 ${
                  sortBy === option.value
                    ? 'text-primary-600 dark:text-primary-400'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      {/* Summary Bar */}
      {clients.length > 0 && (
        <Animated.View 
          entering={FadeIn.delay(200)}
          className="px-4 py-3 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700"
        >
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Ionicons name="people" size={16} color="#9CA3AF" />
              <Text className="text-sm text-gray-500 dark:text-gray-400 ml-1">
                {clients.length} client{clients.length !== 1 ? 's' : ''}
              </Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="cash-outline" size={16} color="#9CA3AF" />
              <Text className="text-sm text-gray-500 dark:text-gray-400 ml-1 mr-1">
                Total revenue:
              </Text>
              <Text className="text-base font-semibold text-gray-900 dark:text-white">
                {formatCurrency(totalRevenue)}
              </Text>
            </View>
          </View>
        </Animated.View>
      )}

      {/* Client List */}
      <ScrollView
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View className="py-4">
          {filteredClients.length > 0 ? (
            filteredClients.map((client, index) => (
              <Link key={client.id} href={`/client/${client.id}`} asChild>
                <View>
                  <ClientCard 
                    client={client} 
                    onPress={() => router.push(`/client/${client.id}`)} 
                    index={index} 
                  />
                </View>
              </Link>
            ))
          ) : (
            <EmptyState
              icon="people-outline"
              title={searchQuery ? 'No clients found' : 'No clients yet'}
              description={
                searchQuery
                  ? 'Try adjusting your search'
                  : 'Add your first client to start creating invoices'
              }
              actionLabel={searchQuery ? undefined : 'Add Client'}
              onAction={searchQuery ? undefined : () => router.push('/client/create')}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}
