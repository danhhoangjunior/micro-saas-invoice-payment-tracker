import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { useStore } from '@/hooks/store/useStore';
import { Card, Input, Button } from '@/components/ui';
import { useColorScheme } from '@/components/useColorScheme';

export default function SettingsScreen() {
  const { settings, updateSettings } = useStore();
  const colorScheme = useColorScheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editedSettings, setEditedSettings] = useState(settings);

  const handleSave = () => {
    updateSettings(editedSettings);
    setIsEditing(false);
    Alert.alert('Success', 'Settings saved successfully');
  };

  const handleCancel = () => {
    setEditedSettings(settings);
    setIsEditing(false);
  };

  const settingsGroups = [
    {
      title: 'Business Information',
      icon: 'business-outline' as const,
      items: [
        { key: 'businessName', label: 'Business Name', type: 'text' },
        { key: 'businessEmail', label: 'Business Email', type: 'email' },
        { key: 'businessPhone', label: 'Phone Number', type: 'phone' },
        { key: 'businessAddress', label: 'Address', type: 'text' },
      ],
    },
    {
      title: 'Invoice Settings',
      icon: 'document-text-outline' as const,
      items: [
        { key: 'invoicePrefix', label: 'Invoice Prefix', type: 'text' },
        { key: 'paymentTerms', label: 'Payment Terms (days)', type: 'number' },
        { key: 'taxRate', label: 'Default Tax Rate (%)', type: 'number' },
        { key: 'currency', label: 'Currency', type: 'text' },
      ],
    },
  ];

  const SettingRow = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    showArrow = true,
    rightElement,
  }: {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    showArrow?: boolean;
    rightElement?: React.ReactNode;
  }) => (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      className="flex-row items-center py-4 border-b border-gray-100 dark:border-gray-700 last:border-b-0"
    >
      <View className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 items-center justify-center mr-3">
        <Ionicons name={icon} size={20} color="#6B7280" />
      </View>
      <View className="flex-1">
        <Text className="text-base font-medium text-gray-900 dark:text-white">
          {title}
        </Text>
        {subtitle && (
          <Text className="text-sm text-gray-500 dark:text-gray-400">
            {subtitle}
          </Text>
        )}
      </View>
      {rightElement}
      {showArrow && onPress && (
        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView
      className="flex-1 bg-gray-50 dark:bg-gray-900"
      showsVerticalScrollIndicator={false}
    >
      <View className="px-4 py-4">
        {/* Profile Card */}
        <Animated.View entering={FadeInDown.delay(100).springify()}>
          <Card className="mb-6">
            <View className="items-center py-4">
              <View className="w-20 h-20 rounded-full bg-primary-100 dark:bg-primary-900/30 items-center justify-center mb-3">
                <Ionicons name="person" size={40} color="#4F46E5" />
              </View>
              <Text className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                {settings.businessName}
              </Text>
              <Text className="text-sm text-gray-500 dark:text-gray-400">
                {settings.businessEmail}
              </Text>
            </View>
          </Card>
        </Animated.View>

        {/* Business Settings */}
        {isEditing ? (
          <Animated.View entering={FadeInDown.delay(200).springify()}>
            <Card className="mb-4">
              <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Edit Settings
              </Text>
              
              {settingsGroups.map((group) => (
                <View key={group.title} className="mb-6">
                  <View className="flex-row items-center mb-3">
                    <Ionicons name={group.icon} size={18} color="#4F46E5" />
                    <Text className="text-sm font-medium text-primary-600 dark:text-primary-400 ml-2">
                      {group.title}
                    </Text>
                  </View>
                  {group.items.map((item) => (
                    <Input
                      key={item.key}
                      label={item.label}
                      value={String(editedSettings[item.key as keyof typeof editedSettings] || '')}
                      onChangeText={(text) =>
                        setEditedSettings((prev) => ({
                          ...prev,
                          [item.key]: item.type === 'number' ? Number(text) || 0 : text,
                        }))
                      }
                      keyboardType={item.type === 'number' ? 'numeric' : item.type === 'email' ? 'email-address' : item.type === 'phone' ? 'phone-pad' : 'default'}
                    />
                  ))}
                </View>
              ))}

              <View className="flex-row mt-2">
                <View className="flex-1 mr-2">
                  <Button
                    title="Cancel"
                    onPress={handleCancel}
                    variant="secondary"
                    fullWidth
                  />
                </View>
                <View className="flex-1 ml-2">
                  <Button
                    title="Save"
                    onPress={handleSave}
                    fullWidth
                  />
                </View>
              </View>
            </Card>
          </Animated.View>
        ) : (
          <>
            {/* Quick Settings */}
            <Animated.View entering={FadeInDown.delay(200).springify()}>
              <Card className="mb-4">
                <View className="flex-row items-center justify-between mb-4">
                  <Text className="text-lg font-semibold text-gray-900 dark:text-white">
                    Business Settings
                  </Text>
                  <TouchableOpacity
                    onPress={() => setIsEditing(true)}
                    className="flex-row items-center"
                  >
                    <Ionicons name="create-outline" size={18} color="#4F46E5" />
                    <Text className="text-sm font-medium text-primary-600 dark:text-primary-400 ml-1">
                      Edit
                    </Text>
                  </TouchableOpacity>
                </View>

                <SettingRow
                  icon="business-outline"
                  title="Business Name"
                  subtitle={settings.businessName}
                  showArrow={false}
                />
                <SettingRow
                  icon="mail-outline"
                  title="Email"
                  subtitle={settings.businessEmail}
                  showArrow={false}
                />
                <SettingRow
                  icon="call-outline"
                  title="Phone"
                  subtitle={settings.businessPhone || 'Not set'}
                  showArrow={false}
                />
                <SettingRow
                  icon="document-text-outline"
                  title="Invoice Prefix"
                  subtitle={settings.invoicePrefix}
                  showArrow={false}
                />
                <SettingRow
                  icon="calculator-outline"
                  title="Tax Rate"
                  subtitle={`${settings.taxRate}%`}
                  showArrow={false}
                />
                <SettingRow
                  icon="cash-outline"
                  title="Currency"
                  subtitle={settings.currency}
                  showArrow={false}
                />
              </Card>
            </Animated.View>

            {/* Preferences */}
            <Animated.View entering={FadeInDown.delay(300).springify()}>
              <Card className="mb-4">
                <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Preferences
                </Text>

                <SettingRow
                  icon="notifications-outline"
                  title="Notifications"
                  subtitle="Receive payment reminders"
                  showArrow={false}
                  rightElement={
                    <Switch
                      value={settings.notifications}
                      onValueChange={(value) => updateSettings({ notifications: value })}
                      trackColor={{ false: '#E5E7EB', true: '#4F46E5' }}
                      thumbColor="#FFFFFF"
                    />
                  }
                />
                <SettingRow
                  icon="moon-outline"
                  title="Theme"
                  subtitle={settings.theme === 'system' ? 'System default' : settings.theme === 'dark' ? 'Dark' : 'Light'}
                  onPress={() => {
                    const themes: ('light' | 'dark' | 'system')[] = ['system', 'light', 'dark'];
                    const currentIndex = themes.indexOf(settings.theme);
                    const nextTheme = themes[(currentIndex + 1) % themes.length];
                    updateSettings({ theme: nextTheme });
                  }}
                />
              </Card>
            </Animated.View>

            {/* Payment Integrations */}
            <Animated.View entering={FadeInDown.delay(400).springify()}>
              <Card className="mb-4">
                <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Payment Integrations
                </Text>

                <SettingRow
                  icon="card-outline"
                  title="Stripe"
                  subtitle="Connected"
                  onPress={() => Alert.alert('Stripe', 'Stripe integration settings')}
                />
                <SettingRow
                  icon="logo-paypal"
                  title="PayPal"
                  subtitle="Not connected"
                  onPress={() => Alert.alert('PayPal', 'Connect your PayPal account')}
                />
              </Card>
            </Animated.View>

            {/* Export & Reports */}
            <Animated.View entering={FadeInDown.delay(500).springify()}>
              <Card className="mb-4">
                <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Export & Reports
                </Text>

                <SettingRow
                  icon="download-outline"
                  title="Export Data"
                  subtitle="Download all your data"
                  onPress={() => Alert.alert('Export', 'Export functionality coming soon')}
                />
                <SettingRow
                  icon="analytics-outline"
                  title="Generate Report"
                  subtitle="Create PDF reports"
                  onPress={() => Alert.alert('Reports', 'Report generation coming soon')}
                />
              </Card>
            </Animated.View>

            {/* Subscription */}
            <Animated.View entering={FadeInDown.delay(600).springify()}>
              <Card className="mb-4 bg-gradient-to-r from-primary-500 to-primary-600">
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-lg font-bold text-white mb-1">
                      Upgrade to Pro
                    </Text>
                    <Text className="text-sm text-primary-100">
                      Unlock PDF exports, advanced reports, and more
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => Alert.alert('Subscription', 'Choose your plan:\n\n• Monthly: $9.99/mo\n• Yearly: $99.99/yr\n• Lifetime: $199')}
                    className="bg-white px-4 py-2 rounded-lg"
                  >
                    <Text className="text-sm font-semibold text-primary-600">
                      View Plans
                    </Text>
                  </TouchableOpacity>
                </View>
              </Card>
            </Animated.View>

            {/* App Info */}
            <Animated.View entering={FadeInDown.delay(700).springify()}>
              <Card className="mb-8">
                <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  About
                </Text>

                <SettingRow
                  icon="information-circle-outline"
                  title="Version"
                  subtitle="1.0.0"
                  showArrow={false}
                />
                <SettingRow
                  icon="document-outline"
                  title="Terms of Service"
                  onPress={() => Alert.alert('Terms', 'View terms of service')}
                />
                <SettingRow
                  icon="shield-outline"
                  title="Privacy Policy"
                  onPress={() => Alert.alert('Privacy', 'View privacy policy')}
                />
                <SettingRow
                  icon="help-circle-outline"
                  title="Help & Support"
                  onPress={() => Alert.alert('Support', 'Contact support@invoicetracker.app')}
                />
              </Card>
            </Animated.View>
          </>
        )}
      </View>
    </ScrollView>
  );
}
