import React, { useMemo } from 'react';
import { View, Text, ScrollView, Dimensions, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useStore } from '@/hooks/store/useStore';
import { StatCard, Card, Button } from '@/components/ui';
import { InvoiceCard } from '@/components/InvoiceCard';
import { useColorScheme } from '@/components/useColorScheme';

const { width: screenWidth } = Dimensions.get('window');

export default function DashboardScreen() {
  const { invoices, getAnalytics } = useStore();
  const colorScheme = useColorScheme();
  const [refreshing, setRefreshing] = React.useState(false);

  const analytics = useMemo(() => getAnalytics(), [getAnalytics]);

  const recentInvoices = useMemo(() => {
    return [...invoices]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 3);
  }, [invoices]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const chartData = analytics.revenueByMonth;
  const maxRevenue = Math.max(...chartData.map(d => d.revenue), 1);

  return (
    <ScrollView
      className="flex-1 bg-gray-50 dark:bg-gray-900"
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View className="px-4 pt-4 pb-8">
        {/* Welcome Section */}
        <Animated.View entering={FadeInDown.delay(100).springify()} className="mb-6">
          <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            Welcome back!
          </Text>
          <Text className="text-base text-gray-500 dark:text-gray-400">
            Here's your business overview
          </Text>
        </Animated.View>

        {/* Stats Grid */}
        <Animated.View entering={FadeInDown.delay(200).springify()} className="mb-6">
          <View className="flex-row mb-3">
            <View className="flex-1 mr-2">
              <StatCard
                title="Total Revenue"
                value={formatCurrency(analytics.totalRevenue)}
                subtitle="All time"
                color="primary"
                icon={
                  <Ionicons 
                    name="trending-up" 
                    size={24} 
                    color="#4F46E5" 
                  />
                }
              />
            </View>
            <View className="flex-1 ml-2">
              <StatCard
                title="Pending"
                value={formatCurrency(analytics.pendingAmount)}
                subtitle={`${analytics.invoicesByStatus.find(s => s.status === 'sent')?.count || 0} invoices`}
                color="warning"
                icon={
                  <Ionicons 
                    name="time" 
                    size={24} 
                    color="#F59E0B" 
                  />
                }
              />
            </View>
          </View>
          <View className="flex-row">
            <View className="flex-1 mr-2">
              <StatCard
                title="Overdue"
                value={formatCurrency(analytics.overdueAmount)}
                subtitle={`${analytics.invoicesByStatus.find(s => s.status === 'overdue')?.count || 0} invoices`}
                color="danger"
                icon={
                  <Ionicons 
                    name="alert-circle" 
                    size={24} 
                    color="#EF4444" 
                  />
                }
              />
            </View>
            <View className="flex-1 ml-2">
              <StatCard
                title="Clients"
                value={analytics.totalClients}
                subtitle="Active clients"
                color="success"
                icon={
                  <Ionicons 
                    name="people" 
                    size={24} 
                    color="#10B981" 
                  />
                }
              />
            </View>
          </View>
        </Animated.View>

        {/* Revenue Chart */}
        <Animated.View entering={FadeInUp.delay(300).springify()}>
          <Card className="mb-6">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-semibold text-gray-900 dark:text-white">
                Revenue Trend
              </Text>
              <View className="flex-row items-center bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-full">
                <Ionicons name="analytics" size={14} color="#4F46E5" />
                <Text className="text-xs font-medium text-primary-600 dark:text-primary-400 ml-1">
                  Last 6 months
                </Text>
              </View>
            </View>
            
            {/* Simple Bar Chart */}
            <View className="flex-row items-end justify-between h-32 mb-2">
              {chartData.map((data, index) => (
                <View key={data.month} className="items-center flex-1">
                  <Animated.View
                    entering={FadeInUp.delay(400 + index * 100).springify()}
                    style={{
                      height: `${Math.max((data.revenue / maxRevenue) * 100, 5)}%`,
                      minHeight: 8,
                    }}
                    className="w-8 bg-primary-500 dark:bg-primary-400 rounded-t-lg"
                  />
                </View>
              ))}
            </View>
            <View className="flex-row justify-between">
              {chartData.map((data) => (
                <View key={data.month} className="items-center flex-1">
                  <Text className="text-xs text-gray-500 dark:text-gray-400">
                    {data.month}
                  </Text>
                </View>
              ))}
            </View>
          </Card>
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View entering={FadeInUp.delay(400).springify()} className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Quick Actions
          </Text>
          <View className="flex-row">
            <Link href="/invoice/create" asChild>
              <View className="flex-1 mr-2">
                <Button
                  title="New Invoice"
                  onPress={() => {}}
                  icon="add-circle-outline"
                  fullWidth
                />
              </View>
            </Link>
            <Link href="/client/create" asChild>
              <View className="flex-1 ml-2">
                <Button
                  title="Add Client"
                  onPress={() => {}}
                  variant="secondary"
                  icon="person-add-outline"
                  fullWidth
                />
              </View>
            </Link>
          </View>
        </Animated.View>

        {/* Recent Invoices */}
        <Animated.View entering={FadeInUp.delay(500).springify()}>
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Invoices
            </Text>
            <Link href="/(tabs)/invoices" asChild>
              <View className="flex-row items-center">
                <Text className="text-sm font-medium text-primary-600 dark:text-primary-400">
                  View all
                </Text>
                <Ionicons name="chevron-forward" size={16} color="#4F46E5" />
              </View>
            </Link>
          </View>
          
          {recentInvoices.length > 0 ? (
            recentInvoices.map((invoice, index) => (
              <Link key={invoice.id} href={`/invoice/${invoice.id}`} asChild>
                <View>
                  <InvoiceCard invoice={invoice} onPress={() => {}} index={index} />
                </View>
              </Link>
            ))
          ) : (
            <Card>
              <View className="items-center py-8">
                <Ionicons name="document-text-outline" size={48} color="#9CA3AF" />
                <Text className="text-base text-gray-500 dark:text-gray-400 mt-2">
                  No invoices yet
                </Text>
                <Link href="/invoice/create" asChild>
                  <View className="mt-4">
                    <Button
                      title="Create your first invoice"
                      onPress={() => {}}
                      size="sm"
                    />
                  </View>
                </Link>
              </View>
            </Card>
          )}
        </Animated.View>

        {/* Top Clients */}
        {analytics.topClients.length > 0 && (
          <Animated.View entering={FadeInUp.delay(600).springify()} className="mt-6">
            <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Top Clients
            </Text>
            <Card>
              {analytics.topClients.slice(0, 3).map((client, index) => (
                <Link key={client.clientId} href={`/client/${client.clientId}`} asChild>
                  <View 
                    className={`flex-row items-center justify-between py-3 ${
                      index < analytics.topClients.slice(0, 3).length - 1 
                        ? 'border-b border-gray-100 dark:border-gray-700' 
                        : ''
                    }`}
                  >
                    <View className="flex-row items-center">
                      <View className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 items-center justify-center mr-3">
                        <Text className="text-sm font-bold text-primary-600 dark:text-primary-400">
                          {index + 1}
                        </Text>
                      </View>
                      <View>
                        <Text className="text-base font-medium text-gray-900 dark:text-white">
                          {client.clientName}
                        </Text>
                        <Text className="text-xs text-gray-500 dark:text-gray-400">
                          {client.invoiceCount} invoices
                        </Text>
                      </View>
                    </View>
                    <Text className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(client.totalRevenue)}
                    </Text>
                  </View>
                </Link>
              ))}
            </Card>
          </Animated.View>
        )}
      </View>
    </ScrollView>
  );
}
