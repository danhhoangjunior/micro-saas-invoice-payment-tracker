import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { useStore } from '@/hooks/store/useStore';
import { Card, Button, Input } from '@/components/ui';

export default function CreateClientScreen() {
  const { addClient } = useStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    address: '',
    city: '',
    country: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const newClient = addClient({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim() || undefined,
        company: formData.company.trim() || undefined,
        address: formData.address.trim() || undefined,
        city: formData.city.trim() || undefined,
        country: formData.country.trim() || undefined,
        notes: formData.notes.trim() || undefined,
      });

      Alert.alert(
        'Success',
        `${newClient.name} has been added as a client`,
        [
          {
            text: 'View Client',
            onPress: () => router.replace(`/client/${newClient.id}`),
          },
          {
            text: 'Add Another',
            onPress: () => {
              setFormData({
                name: '',
                email: '',
                phone: '',
                company: '',
                address: '',
                city: '',
                country: '',
                notes: '',
              });
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to add client');
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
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
            {/* Basic Info */}
            <Animated.View entering={FadeInDown.delay(100).springify()}>
              <Card className="mb-4">
                <View className="flex-row items-center mb-4">
                  <Ionicons name="person-outline" size={20} color="#4F46E5" />
                  <Text className="text-lg font-semibold text-gray-900 dark:text-white ml-2">
                    Basic Information
                  </Text>
                </View>

                <Input
                  label="Full Name *"
                  value={formData.name}
                  onChangeText={(text) => updateField('name', text)}
                  placeholder="John Doe"
                  icon="person-outline"
                  error={errors.name}
                  autoCapitalize="words"
                />

                <Input
                  label="Email Address *"
                  value={formData.email}
                  onChangeText={(text) => updateField('email', text)}
                  placeholder="john@example.com"
                  icon="mail-outline"
                  error={errors.email}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <Input
                  label="Phone Number"
                  value={formData.phone}
                  onChangeText={(text) => updateField('phone', text)}
                  placeholder="+1 (555) 000-0000"
                  icon="call-outline"
                  keyboardType="phone-pad"
                  containerClassName="mb-0"
                />
              </Card>
            </Animated.View>

            {/* Company Info */}
            <Animated.View entering={FadeInDown.delay(200).springify()}>
              <Card className="mb-4">
                <View className="flex-row items-center mb-4">
                  <Ionicons name="business-outline" size={20} color="#4F46E5" />
                  <Text className="text-lg font-semibold text-gray-900 dark:text-white ml-2">
                    Company Details
                  </Text>
                </View>

                <Input
                  label="Company Name"
                  value={formData.company}
                  onChangeText={(text) => updateField('company', text)}
                  placeholder="Acme Inc."
                  icon="business-outline"
                  containerClassName="mb-0"
                />
              </Card>
            </Animated.View>

            {/* Address */}
            <Animated.View entering={FadeInDown.delay(300).springify()}>
              <Card className="mb-4">
                <View className="flex-row items-center mb-4">
                  <Ionicons name="location-outline" size={20} color="#4F46E5" />
                  <Text className="text-lg font-semibold text-gray-900 dark:text-white ml-2">
                    Address
                  </Text>
                </View>

                <Input
                  label="Street Address"
                  value={formData.address}
                  onChangeText={(text) => updateField('address', text)}
                  placeholder="123 Main Street"
                  icon="location-outline"
                />

                <View className="flex-row">
                  <View className="flex-1 mr-2">
                    <Input
                      label="City"
                      value={formData.city}
                      onChangeText={(text) => updateField('city', text)}
                      placeholder="New York"
                      containerClassName="mb-0"
                    />
                  </View>
                  <View className="flex-1 ml-2">
                    <Input
                      label="Country"
                      value={formData.country}
                      onChangeText={(text) => updateField('country', text)}
                      placeholder="USA"
                      containerClassName="mb-0"
                    />
                  </View>
                </View>
              </Card>
            </Animated.View>

            {/* Notes */}
            <Animated.View entering={FadeInDown.delay(400).springify()}>
              <Card className="mb-4">
                <View className="flex-row items-center mb-4">
                  <Ionicons name="create-outline" size={20} color="#4F46E5" />
                  <Text className="text-lg font-semibold text-gray-900 dark:text-white ml-2">
                    Additional Notes
                  </Text>
                </View>

                <Input
                  label="Notes"
                  value={formData.notes}
                  onChangeText={(text) => updateField('notes', text)}
                  placeholder="Add any relevant notes about this client..."
                  multiline
                  numberOfLines={4}
                  containerClassName="mb-0"
                />
              </Card>
            </Animated.View>
          </View>
        </ScrollView>

        {/* Submit Button */}
        <Animated.View 
          entering={FadeInUp.delay(500).springify()}
          className="px-4 py-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700"
        >
          <Button
            title="Add Client"
            onPress={handleSubmit}
            loading={isSubmitting}
            icon="person-add-outline"
            fullWidth
          />
        </Animated.View>
      </View>
    </KeyboardAvoidingView>
  );
}
