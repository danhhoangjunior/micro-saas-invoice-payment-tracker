/**
 * Colors used throughout the Invoice Tracker app.
 * These colors are synchronized with the tailwind.config.js theme.
 */

const tintColorLight = '#4F46E5';
const tintColorDark = '#818CF8';

export default {
  light: {
    text: '#111827',
    textSecondary: '#6B7280',
    background: '#F9FAFB',
    card: '#FFFFFF',
    tint: tintColorLight,
    tabIconDefault: '#9CA3AF',
    tabIconSelected: tintColorLight,
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
  },
  dark: {
    text: '#F9FAFB',
    textSecondary: '#9CA3AF',
    background: '#111827',
    card: '#1F2937',
    tint: tintColorDark,
    tabIconDefault: '#6B7280',
    tabIconSelected: tintColorDark,
    border: '#374151',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
  },
};

export const StatusColors = {
  draft: {
    bg: '#F3F4F6',
    text: '#6B7280',
    darkBg: '#374151',
    darkText: '#9CA3AF',
  },
  sent: {
    bg: '#DBEAFE',
    text: '#1D4ED8',
    darkBg: '#1E3A5F',
    darkText: '#60A5FA',
  },
  paid: {
    bg: '#D1FAE5',
    text: '#059669',
    darkBg: '#064E3B',
    darkText: '#34D399',
  },
  overdue: {
    bg: '#FEE2E2',
    text: '#DC2626',
    darkBg: '#7F1D1D',
    darkText: '#F87171',
  },
  cancelled: {
    bg: '#F3F4F6',
    text: '#6B7280',
    darkBg: '#374151',
    darkText: '#9CA3AF',
  },
};

export const PaymentMethodColors = {
  stripe: '#635BFF',
  paypal: '#003087',
  bank_transfer: '#10B981',
  cash: '#F59E0B',
  other: '#6B7280',
};
