# Invoice Tracker - Micro SaaS Mobile App

A production-ready mobile application for freelancers to track income, manage clients, create invoices, and monitor payments. Built with **Expo SDK 52**, **React Native**, and **TypeScript**.

![Invoice Tracker](https://img.shields.io/badge/Expo-SDK%2052-blue)
![React Native](https://img.shields.io/badge/React%20Native-0.76-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![NativeWind](https://img.shields.io/badge/NativeWind-4.0-purple)

## Features

### Core Functionality
- **Dashboard Analytics** - Real-time overview of revenue, pending payments, and business metrics
- **Invoice Management** - Create, edit, send, and track invoices with line items
- **Client Management** - Store and manage client information
- **Payment Tracking** - Monitor payments with support for multiple payment methods
- **Settings & Customization** - Configure business details, tax rates, and preferences

### Payment Integration Support
- Stripe
- PayPal
- Bank Transfer
- Cash
- Other methods

### Business Model
- Monthly subscription: $9.99/month
- Yearly subscription: $99.99/year
- Lifetime license: $199
- Premium features: PDF export, advanced reports

## Tech Stack

- **Framework**: Expo SDK 52 + React Native
- **Language**: TypeScript
- **Routing**: Expo Router (file-based navigation)
- **Styling**: NativeWind (TailwindCSS for React Native)
- **Animations**: React Native Reanimated
- **Icons**: @expo/vector-icons (Ionicons)
- **State Management**: React Context + Hooks

## Project Structure

```
invoice-tracker/
├── app/                    # Expo Router screens
│   ├── (tabs)/             # Tab navigation group
│   │   ├── _layout.tsx     # Tab layout configuration
│   │   ├── index.tsx       # Dashboard/Home screen
│   │   ├── invoices.tsx    # Invoices list
│   │   ├── clients.tsx     # Clients list
│   │   ├── payments.tsx    # Payments list
│   │   └── settings.tsx    # Settings screen
│   ├── invoice/            # Invoice screens
│   │   ├── [id].tsx        # Invoice detail
│   │   └── create.tsx      # Create invoice
│   ├── client/             # Client screens
│   │   ├── [id].tsx        # Client detail
│   │   └── create.tsx      # Add client
│   ├── payment/            # Payment screens
│   │   └── [id].tsx        # Payment detail
│   ├── _layout.tsx         # Root layout
│   └── +not-found.tsx      # 404 screen
├── components/             # Reusable components
│   ├── ui/                 # Basic UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   ├── Avatar.tsx
│   │   ├── EmptyState.tsx
│   │   ├── Loading.tsx
│   │   └── index.ts
│   ├── InvoiceCard.tsx
│   ├── ClientCard.tsx
│   └── PaymentCard.tsx
├── constants/              # App constants
│   └── Colors.ts
├── hooks/                  # Custom hooks
│   ├── store/
│   │   └── useStore.tsx    # Global state management
│   └── index.ts
├── types/                  # TypeScript types
│   └── index.ts
├── assets/                 # Images, fonts
├── tailwind.config.js      # TailwindCSS configuration
├── babel.config.js         # Babel configuration
├── metro.config.js         # Metro bundler configuration
└── global.css              # Global styles
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator
- Expo Go app (for physical device testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd invoice-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   npx expo start
   ```

4. **Run on your device/emulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app for physical device

### Available Scripts

```bash
# Start development server
npm start

# Start with cache cleared
npm start -- --clear

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web

# Run TypeScript type checking
npx tsc --noEmit

# Run linting
npm run lint
```

## Configuration

### NativeWind (TailwindCSS)

The app uses NativeWind v4 for styling. Configuration is in `tailwind.config.js`:

```javascript
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: { /* custom primary colors */ },
        success: { /* success colors */ },
        warning: { /* warning colors */ },
        danger: { /* danger colors */ },
      },
    },
  },
};
```

### App Configuration

Update `app.json` for app-specific settings:

```json
{
  "expo": {
    "name": "Invoice Tracker",
    "slug": "invoice-tracker",
    "version": "1.0.0",
    "ios": {
      "bundleIdentifier": "com.invoicetracker.app"
    },
    "android": {
      "package": "com.invoicetracker.app"
    }
  }
}
```

## Key Components

### UI Components

All UI components support both light and dark modes:

```tsx
import { Button, Card, Input, StatusBadge } from '@/components/ui';

// Button variants: primary, secondary, outline, ghost, danger
<Button title="Create Invoice" onPress={handleCreate} variant="primary" />

// Card with press animation
<Card onPress={handlePress}>
  <Text>Card content</Text>
</Card>

// Input with validation
<Input 
  label="Email" 
  value={email} 
  onChangeText={setEmail}
  error={errors.email}
  icon="mail-outline"
/>
```

### State Management

The app uses React Context for state management:

```tsx
import { useStore } from '@/hooks/store/useStore';

function MyComponent() {
  const { 
    invoices, 
    clients, 
    payments,
    addInvoice,
    markInvoiceAsPaid,
    getAnalytics 
  } = useStore();

  // Use the state and actions
}
```

## Building for Production

### iOS

```bash
# Build for iOS
npx expo build:ios

# Or use EAS Build
npx eas build --platform ios
```

### Android

```bash
# Build for Android
npx expo build:android

# Or use EAS Build
npx eas build --platform android
```

## Future Enhancements

- [ ] Backend integration with API
- [ ] Real Stripe/PayPal integration
- [ ] PDF invoice generation
- [ ] Email notifications
- [ ] Recurring invoices
- [ ] Multi-currency support
- [ ] Data export (CSV, Excel)
- [ ] Cloud sync
- [ ] Push notifications
- [ ] Biometric authentication

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@invoicetracker.app or open an issue on GitHub.

---

Built with ❤️ using Expo and React Native
