<div align="center">

# 📒 Address Book App

<p align="center">
  <img src="https://img.shields.io/badge/React%20Native-0.81.4-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React Native" />
  <img src="https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="License" />
</p>

<p align="center">
  A beautiful and modern mobile address book application built with React Native, featuring elegant gradients, smooth animations, and an intuitive user experience.
</p>

</div>

---

## ✨ Features

### 🔐 Authentication

- Secure login system with JWT token management
- Pre-filled demo credentials for quick testing
- Beautiful gradient-based UI with custom animations

### 👥 Contact Management

- **Address Book**: Browse through a comprehensive list of contacts
- **Real-time Search**: Instantly filter contacts by name
- **Favorites System**: Mark and manage your favorite contacts
- **User Profiles**: View detailed information for each contact

### 🎨 Modern UI/UX

- **Gradient Backgrounds**: Eye-catching color transitions
- **Custom Fonts**: Gilroy, Montserrat, and Roboto for a premium feel
- **Lottie Animations**: Smooth loading indicators
- **Vector Icons**: Material Community Icons for crisp visuals
- **Responsive Design**: Scales beautifully across different screen sizes
- **Platform-Specific Shadows**: Native shadow effects for iOS and Android

### 🔧 Technical Features

- **Network Status Monitoring**: Real-time connectivity detection
- **Local Storage**: Persistent favorites and authentication tokens
- **Bottom Tab Navigation**: Easy navigation between sections
- **Pull-to-Refresh**: Update contact list with a simple gesture
- **Error Handling**: User-friendly error messages and alerts

---

## 📸 Screenshots

> 🎨 _Add your app screenshots here to showcase the beautiful UI_

---

## 🛠️ Tech Stack

### Core

- **React Native** 0.81.4 - Cross-platform mobile framework
- **React** 19.1.0 - UI library
- **TypeScript** 5.8.3 - Type-safe development

### Navigation & UI

- **React Navigation** 7.x - Navigation library
  - Native Stack Navigator
  - Bottom Tabs Navigator
- **React Native Paper** 5.14.5 - Material Design components
- **React Native Linear Gradient** - Gradient backgrounds
- **React Native Vector Icons** - Icon library

### State & Storage

- **AsyncStorage** - Local data persistence
- **NetInfo** - Network connectivity monitoring

### Animations

- **Lottie React Native** - Smooth JSON-based animations
- **React Native Reanimated** - High-performance animations
- **React Native Gesture Handler** - Touch gesture handling

### HTTP Client

- **Axios** - Promise-based HTTP client

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 20.x
- **npm** or **yarn**
- **React Native CLI**
- **Xcode** (for iOS development on macOS)
- **Android Studio** (for Android development)
- **CocoaPods** (for iOS dependencies)
- **Ruby** (for CocoaPods)

> 💡 **Tip**: Follow the official [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment) guide for detailed instructions.

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd AddressBookApp
```

### 2. Install Dependencies

```bash
# Using npm
npm install

# OR using Yarn
yarn install
```

### 3. Install iOS Dependencies (macOS only)

```bash
# Install Ruby gems
bundle install

# Install CocoaPods dependencies
cd ios
bundle exec pod install
cd ..
```

---

## 🏃 Running the App

### Start Metro Bundler

```bash
# Using npm
npm start

# OR using Yarn
yarn start
```

### Run on Android

Open a new terminal and run:

```bash
# Using npm
npm run android

# OR using Yarn
yarn android
```

### Run on iOS (macOS only)

Open a new terminal and run:

```bash
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

---

## 🔑 Demo Credentials

The app comes with pre-filled demo credentials:

- **Username**: `emilys`
- **Password**: `emilyspass`

> 📌 **Note**: This app uses the [DummyJSON API](https://dummyjson.com) for demo purposes.

---

## 📁 Project Structure

```
AddressBookApp/
├── src/
│   ├── assets/
│   │   ├── fonts/          # Custom font files
│   │   ├── icons/          # Image assets
│   │   └── lottie/         # Animation files
│   ├── components/
│   │   ├── CommonButton.tsx
│   │   ├── CommonTextInput.tsx
│   │   ├── GradientWrapper.tsx
│   │   ├── Loading.tsx
│   │   ├── Network.tsx
│   │   └── UserCard.tsx
│   ├── screens/
│   │   ├── AddressBookScreen.tsx
│   │   ├── FavouritesScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── SplashScreen.tsx
│   ├── services/
│   │   └── api.ts          # API service layer
│   └── utils/
│       ├── colors.ts       # Color constants
│       ├── constant.ts     # App constants
│       ├── fonts.ts        # Font definitions
│       ├── helper.ts       # Helper functions
│       ├── images.ts       # Image references
│       ├── scale.ts        # Responsive scaling
│       ├── screen.ts       # Screen names
│       └── storage.ts      # AsyncStorage utilities
├── android/                # Android native code
├── ios/                    # iOS native code
├── App.tsx                 # Root component
└── package.json
```

---

## 🌐 API Integration

This app integrates with the [DummyJSON API](https://dummyjson.com):

### Endpoints Used:

| Method | Endpoint      | Description                |
| ------ | ------------- | -------------------------- |
| `POST` | `/auth/login` | User authentication        |
| `GET`  | `/users`      | Fetch all users            |
| `GET`  | `/user/me`    | Get logged-in user profile |

### Base URL

```
https://dummyjson.com
```

---

## 🧪 Testing

Run the test suite:

```bash
# Using npm
npm test

# OR using Yarn
yarn test
```

---

## 🐛 Troubleshooting

### Common Issues

#### Metro Bundler Issues

```bash
# Clear Metro cache
npm start -- --reset-cache
```

#### iOS Build Issues

```bash
# Clean and reinstall pods
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install
cd ..
```

#### Android Build Issues

```bash
# Clean Android build
cd android
./gradlew clean
cd ..
```

#### Port Already in Use

```bash
# Kill process on port 8081
npx react-native start --port 8082
```

## 📝 Development Notes

### Custom Fonts

The app uses three font families:

- **Gilroy**: For modern, clean headings
- **Montserrat**: For versatile UI elements
- **Roboto**: For readable body text

### Color Scheme

The app features a gradient-based design with primary colors:

- Primary Blue → Theme Purple → Off White gradient
- Orange → Pink gradient for special sections

### Responsive Scaling

All dimensions use the scaling utilities (`scale`, `verticalScale`, `moderateScale`) to ensure consistent sizing across different devices.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Hiren Mandaviya**

- GitHub: [@hirenmandaviya](https://github.com/hirenmandaviya)

---

## 🙏 Acknowledgments

- [React Native Community](https://reactnative.dev/)
- [DummyJSON API](https://dummyjson.com) for providing free demo data
- [LottieFiles](https://lottiefiles.com/) for beautiful animations
- [Material Design Icons](https://materialdesignicons.com/) for comprehensive icon set

---

<div align="center">

### ⭐ Star this repo if you find it helpful!

Made with ❤️ using React Native

</div>
