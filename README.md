# Lexiz Portfolio

A **personal portfolio mobile app** built with **React Native** and **Expo** for **HNG13 (Mobile Track)**.  
The app showcases a developer's **profile**, including sections for **About**, **Skills**, and **Contact** information.

---

## Features

- Clean and modern personal portfolio UI
- Organized sections for **About**, **Skills**, and **Contact**
- Built with **Expo SDK 54** and **React Native 0.81**
- Uses **Roboto Google Font** for elegant typography
- Secure data storage with **Expo Secure Store**
- Smooth navigation using **React Navigation** (stack + tabs)
- Optimized for Android and iOS

---

## Technologies Used

- **React Native** (Mobile UI framework)
- **Expo** (Development platform for React Native)
- **TypeScript** (Type-safe JavaScript)
- **React Navigation** (Routing and navigation)
- **Expo Secure Store** (Secure local storage)
- **Expo Haptics** (Tactile feedback for interactions)
- **Expo Fonts & Vector Icons** (Typography and icons)

---

## Project Setup

### 1. Clone the Repository

```bash
git clone https://github.com/lexizuchenna/hng-mobile-0.git
cd hng-mobile-0
```

### 2. Install Dependencies

This project uses npm as the package manager.

```bash
npm install
```

---

## Running the app

Start development server

```bash
npm start
```

Or directly open in an emulator

For Android

```bash
npm run android
```

For ios

```bash
npm run ios
```

---

## App Structure

| Folder / File         | Description                                              |
| --------------------- | -------------------------------------------------------- |
| `App.tsx`             | Entry point of the application                           |
| `screens/Home.tsx`    | The Home Screen                                          |
| `screens/About.tsx`   | Displays information about the developer                 |
| `screens/Skills.tsx`  | Lists technical skills and tools                         |
| `screens/Contact.tsx` | Shows contact details or links (email, GitHub, LinkedIn) |
| `assets/`             | Fonts, images, and other static resources                |
| `navigation/`         | Contains navigation setup (stack and tab navigators)     |

---

## Example Sections

### About Section

Displays personal information such as name, short bio, and profile picture.

### Skills Section

Lists frameworks, languages, and technologies used.

### Contact Section

Includes links to social media, email, or GitHub profile.

## Build for Production

To create a production build, use **Expo’s build service**:

```bash
expo build:android
expo build:ios
```

Or build using EAS cli

```bash
npm install eas-cli -g
eas build
```

## Dependencies

| Package                        | Description                            |
| ------------------------------ | -------------------------------------- |
| expo                           | React Native framework and build tools |
| react-native                   | Core mobile framework                  |
| @react-navigation/native       | Navigation library for React Native    |
| @react-navigation/native-stack | Native stack navigation                |
| @react-navigation/bottom-tabs  | Tab navigation                         |
| expo-secure-store              | Secure key-value storage               |
| expo-haptics                   | Device vibration and tactile feedback  |
| @expo/vector-icons             | Icon set                               |
| @expo-google-fonts/roboto      | Google Roboto font                     |
| typescript                     | Type-safe development                  |
| eslint & eslint-config-expo    | Code linting and formatting            |
