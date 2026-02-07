import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { v4 as uuidv4 } from 'uuid';

import { useStore } from '@/hooks/store/useStore';
import { Card, Button, Input } from '@/components/ui';
import { InvoiceItem } from '@/types';

export default function CreateInvoiceScreen() {
  const { clients, addInvoice, settings } = useStore();
  const [selectedClientId, setSelectedClientId] = useState('');
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: uuidv4(), description: '', quantity: 1, rate: 0, amount: 0 },
  ]);
  const [notes, setNotes] = useState('');
  const [dueDate, setDueDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + settings.paymentTerms);
    return date.toISOString().split('T')[0];
  });
  const [showClientPicker, setShowClientPicker] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedClient = clients.find(c => c.id === selectedClientId);

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === 'quantity' || field === 'rate') {
          updated.amount = Number(updated.quantity) * Number(updated.rate);
        }
        return updated;
      }
      return item;
    }));
  };

  const addItem = () => {
    setItems(prev => [
      ...prev,
      { id: uuidv4(), description: '', quantity: 1, rate: 0, amount: 0 },
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const tax = subtotal * (settings.taxRate / 100);
  const total = subtotal + tax;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const handleCreate = () => {
    if (!selectedClientId) {
      Alert.alert('Error', 'Please select a client');
      return;
    }

    const validItems = items.filter(item => item.description && item.amount > 0);
    if (validItems.length === 0) {
      Alert.alert('Error', 'Please add at least one valid item');
      return;
    }

    setIsSubmitting(true);

    try {
      const newInvoice = addInvoice({
        clientId: selectedClientId,
        clientName: selectedClient?.name || '',
        items: validItems,
        subtotal,
        tax,
        total,
        status: 'draft',
        dueDate,
        notes: notes || undefined,
      });

      Alert.alert(
        'Success',
        `Invoice ${newInvoice.invoiceNumber} created successfully`,
        [
          {
            text: 'View Invoice',
            onPress: () => router.replace(`/invoice/${newInvoice.id}`),
          },
          {
            text: 'Create Another',
            onPress: () => {
              setSelectedClientId('');
              setItems([{ id: uuidv4(), description: '', quantity: 1, rate: 0, amount: 0 }]);
              setNotes('');
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create invoice');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <View className="flex-1 bg-gray-50 dark:bg-gray-900">
        <ScrollView 
          className="flex-1"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View className="px-4 py-4">
            {/* Client Selection */}
            <Animated.View entering={FadeInDown.delay(100).springify()}>
              <Card className="mb-4">
                <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Client Information
                </Text>
                
                <TouchableOpacity
                  onPress={() => setShowClientPicker(true)}
                  className="flex-row items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl"
                >
                  {selectedClient ? (
                    <View className="flex-row items-center flex-1">
                      <View className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 items-center justify-center mr-3">
                        <Text className="text-base font-bold text-primary-600 dark:text-primary-400">
                          {selectedClient.name.charAt(0)}
                        </Text>
                      </View>
                      <View>
                        <Text className="text-base font-medium text-gray-900 dark:text-white">
                          {selectedClient.name}
                        </Text>
                        <Text className="text-sm text-gray-500 dark:text-gray-400">
                          {selectedClient.email}
                        </Text>
                      </View>
                    </View>
                  ) : (
                    <View className="flex-row items-center">
                      <Ionicons name="person-add-outline" size={20} color="#9CA3AF" />
                      <Text className="text-base text-gray-500 dark:text-gray-400 ml-2">
                        Select a client
                      </Text>
                    </View>
                  )}
                  <Ionicons name="chevron-down" size={20} color="#9CA3AF" />
                </TouchableOpacity>
              </Card>
            </Animated.View>

            {/* Line Items */}
            <Animated.View entering={FadeInDown.delay(200).springify()}>
              <Card className="mb-4">
                <View className="flex-row items-center justify-between mb-4">
                  <Text className="text-lg font-semibold text-gray-900 dark:text-white">
                    Line Items
                  </Text>
                  <TouchableOpacity
                    onPress={addItem}
                    className="flex-row items-center"
                  >
                    <Ionicons name="add-circle" size={20} color="#4F46E5" />
                    <Text className="text-sm font-medium text-primary-600 dark:text-primary-400 ml-1">
                      Add Item
                    </Text>
                  </TouchableOpacity>
                </View>

                {items.map((item, index) => (
                  <Animated.View 
                    key={item.id}
                    entering={FadeInUp.delay(index * 50)}
                    className={`pb-4 mb-4 ${
                      index < items.length - 1 
                        ? 'border-b border-gray-100 dark:border-gray-700' 
                        : ''
                    }`}
                  >
                    <View className="flex-row items-center justify-between mb-3">
                      <Text className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Item {index + 1}
                      </Text>
                      {items.length > 1 && (
                        <TouchableOpacity onPress={() => removeItem(item.id)}>
                          <Ionicons name="trash-outline" size={18} color="#EF4444" />
                        </TouchableOpacity>
                      )}
                    </View>

                    <Input
                      label="Description"
                      value={item.description}
                      onChangeText={(text) => updateItem(item.id, 'description', text)}
                      placeholder="Service or product description"
                      containerClassName="mb-2"
                    />

                    <View className="flex-row">
                      <View className="flex-1 mr-2">
                        <Input
                          label="Quantity"
                          value={String(item.quantity)}
                          onChangeText={(text) => updateItem(item.id, 'quantity', Number(text) || 0)}
                          keyboardType="numeric"
                          containerClassName="mb-0"
                        />
                      </View>
                      <View className="flex-1 mx-2">
                        <Input
                          label="Rate ($)"
                          value={String(item.rate)}
                          onChangeText={(text) => updateItem(item.id, 'rate', Number(text) || 0)}
                          keyboardType="numeric"
                          containerClassName="mb-0"
                        />
                      </View>
                      <View className="flex-1 ml-2">
                        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Amount
                        </Text>
                        <View className="bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3">
                          <Text className="text-base font-semibold text-gray-900 dark:text-white">
                            {formatCurrency(item.amount)}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </Animated.View>
                ))}

                {/* Totals */}
                <View className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                  <View className="flex-row justify-between mb-2">
                    <Text className="text-sm text-gray-500 dark:text-gray-400">
                      Subtotal
                    </Text>
                    <Text className="text-sm text-gray-900 dark:text-white">
                      {formatCurrency(subtotal)}
                    </Text>
                  </View>
                  <View className="flex-row justify-between mb-2">
                    <Text className="text-sm text-gray-500 dark:text-gray-400">
                      Tax ({settings.taxRate}%)
                    </Text>
                    <Text className="text-sm text-gray-900 dark:text-white">
                      {formatCurrency(tax)}
                    </Text>
                  </View>
                  <View className="flex-row justify-between pt-2 border-t border-gray-100 dark:border-gray-700">
                    <Text className="text-lg font-bold text-gray-900 dark:text-white">
                      Total
                    </Text>
                    <Text className="text-lg font-bold text-primary-600 dark:text-primary-400">
                      {formatCurrency(total)}
                    </Text>
                  </View>
                </View>
              </Card>
            </Animated.View>

            {/* Additional Details */}
            <Animated.View entering={FadeInDown.delay(300).springify()}>
              <Card className="mb-4">
                <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Additional Details
                </Text>

                <Input
                  label="Due Date"
                  value={dueDate}
                  onChangeText={setDueDate}
                  placeholder="YYYY-MM-DD"
                  icon="calendar-outline"
                />

                <Input
                  label="Notes (optional)"
                  value={notes}
                  onChangeText={setNotes}
                  placeholder="Add any notes for the client..."
                  multiline
                  numberOfLines={3}
                  containerClassName="mb-0"
                />
              </Card>
            </Animated.View>
          </View>
        </ScrollView>

        {/* Action Button */}
        <Animated.View 
          entering={FadeInUp.delay(400).springify()}
          className="px-4 py-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700"
        >
          <Button
            title="Create Invoice"
            onPress={handleCreate}
            loading={isSubmitting}
            icon="document-text-outline"
            fullWidth
          />
        </Animated.View>

        {/* Client Picker Modal */}
        {showClientPicker && (
          <View className="absolute inset-0 bg-black/50 justify-end">
            <Animated.View 
              entering={FadeInUp.springify()}
              className="bg-white dark:bg-gray-800 rounded-t-3xl px-4 pt-6 pb-8 max-h-96"
            >
              <View className="flex-row items-center justify-between mb-4">
                <Text className="text-xl font-bold text-gray-900 dark:text-white">
                  Select Client
                </Text>
                <TouchableOpacity onPress={() => setShowClientPicker(false)}>
                  <Ionicons name="close" size={24} color="#6B7280" />
                </TouchableOpacity>
              </View>

              <ScrollView showsVerticalScrollIndicator={false}>
                {clients.length > 0 ? (
                  clients.map((client) => (
                    <TouchableOpacity
                      key={client.id}
                      onPress={() => {
                        setSelectedClientId(client.id);
                        setShowClientPicker(false);
                      }}
                      className={`flex-row items-center py-4 border-b border-gray-100 dark:border-gray-700 ${
                        selectedClientId === client.id ? 'bg-primary-50 dark:bg-primary-900/20 -mx-4 px-4' : ''
                      }`}
                    >
                      <View className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 items-center justify-center mr-3">
                        <Text className="text-base font-bold text-primary-600 dark:text-primary-400">
                          {client.name.charAt(0)}
                        </Text>
                      </View>
                      <View className="flex-1">
                        <Text className="text-base font-medium text-gray-900 dark:text-white">
                          {client.name}
                        </Text>
                        <Text className="text-sm text-gray-500 dark:text-gray-400">
                          {client.email}
                        </Text>
                      </View>
                      {selectedClientId === client.id && (
                        <Ionicons name="checkmark-circle" size={24} color="#4F46E5" />
                      )}
                    </TouchableOpacity>
                  ))
                ) : (
                  <View className="items-center py-8">
                    <Ionicons name="people-outline" size={48} color="#9CA3AF" />
                    <Text className="text-base text-gray-500 dark:text-gray-400 mt-2">
                      No clients yet
                    </Text>
                    <Button
                      title="Add Client First"
                      onPress={() => {
                        setShowClientPicker(false);
                        router.push('/client/create');
                      }}
                      variant="secondary"
                      size="sm"
                      className="mt-4"
                    />
                  </View>
                )}
              </ScrollView>
            </Animated.View>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
