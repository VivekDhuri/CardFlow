# CardFlow - Credit Card Bill Optimizer

CardFlow is a React Native application that helps users manage their credit cards, tracks bills, and provides AI-driven payment recommendations to optimize cash flow.

## 🚀 Features

- **Auth**: Mobile Number + OTP login (Mocked).
- **Manage**: Add Cards and Bills.
- **Plan**: Receive payment recommendations based on salary date vs due date.
- **Pay**: Simulate payments and earn rewards.
- **Offline First**: Uses MMKV for local persistence.

## 🛠 Tech Stack

- **React Native** (CLI)
- **TypeScript**
- **Redux Toolkit + RTK Query**
- **React Navigation** (Stack + Bottom Tabs)
- **MMKV** (Storage)
- **React Hook Form + Zod** (Validation)
- **Jest** (Testing)

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js > 18
- Yarn
- Ruby (for CocoaPods on iOS)
- Android Studio / Xcode

### Installation

1. Install dependencies:
   ```bash
   yarn install
   ```

2. iOS Setup:
   ```bash
   cd ios && pod install && cd ..
   ```

3. Android Setup:
   Ensure you have an Emulator running or device connected.

### Running the App

- **Android**:
  ```bash
  npx react-native run-android
  ```

- **iOS**:
  ```bash
  npx react-native run-ios
  ```

## 🧪 Testing

Run unit tests for logic and reducers:
```bash
yarn test
```

## 🔌 Architecture

### Folder Structure
- `src/app`: Global config, store, theme, services.
- `src/features`: Domain-specific code (auth, cards, payments, planner, profile).
  - Each feature has `api`, `screens`, `slice`, and `types`.
- `src/components`: Reusable UI components.
- `src/tests`: Unit tests.

### Mock Server
The app uses a simulation layer in `src/app/services/mockServer.ts`.
- It mimics a backend database using MMKV.
- It introduces artificial delays to simulate network latency.
- It randomly fails payments (configurable) to test error handling.

**Mock Data Persistence**: Data is persisted in MMKV under `cardflow.mock_db`. To reset, clear app data or call storage.clear().

### Real API Integration
To replace mocks with real APIs:
1. Update `src/app/services/api.ts` to use `fetchBaseQuery` instead of the custom mock query.
2. Update `.env` with real `API_URL`.
3. Implement backend endpoints matching the RTK Query definitions.
4. Recommended Integrations:
   - **Auth**: Twilio / Firebase Auth.
   - **Cards**: Setu / Decentro (Asset Aggregator Account).
   - **Payments**: Razorpay / Stripe.

## 🗺 Roadmap (Phase 2)
- [ ] Integration with NBFC partners for "Pay Later" lending.
- [ ] Auto-read SMS for bill detection.
- [ ] Credit Score fetching.
- [ ] Push Notifications for due dates.
