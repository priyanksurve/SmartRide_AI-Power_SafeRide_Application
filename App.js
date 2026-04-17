import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Text } from 'react-native';
import Toast from 'react-native-toast-message';

// Contexts
import { UserAuthProvider, useUserAuth } from './src/context/UserAuthContext';
import { UserRideProvider } from './src/context/UserRideContext';

// Auth Screens
import LoginScreen from './src/screens/auth/LoginScreen';
import RegisterScreen from './src/screens/auth/RegisterScreen';
import OtpScreen from './src/screens/auth/OtpScreen';

// Home Screens
import HomeScreen from './src/screens/home/HomeScreen';
import RideBookingScreen from './src/screens/home/RideBookingScreen';

// Ride Screens
import RideTrackingScreen from './src/screens/ride/RideTrackingScreen';

// Profile Screens
import ProfileScreen from './src/screens/profile/ProfileScreen';

// Safety Screens
import SafetyScreen from './src/screens/safety/SafetyScreen';

export const COLORS = {
  primary: '#00C853',
  primaryDark: '#007E33',
  primaryLight: '#69F0AE',
  accent: '#FFD700',
  background: '#0A0A0A',
  surface: '#141414',
  surfaceLight: '#1E1E1E',
  text: '#FFFFFF',
  textMuted: '#888888',
  success: '#00C853',
  warning: '#FFB300',
  danger: '#FF3B5C',
  border: '#2A2A2A',
  purple: '#6C3DD3',
};

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarStyle: {
        backgroundColor: COLORS.surface,
        borderTopColor: COLORS.border,
        borderTopWidth: 1,
        paddingBottom: 8,
        paddingTop: 8,
        height: 65,
      },
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: COLORS.textMuted,
      tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      tabBarIcon: ({ color, focused }) => {
        const icons = {
          Home: focused ? '🏠' : '🏡',
          Profile: focused ? '👤' : '👥',
          Safety: focused ? '🛡️' : '🛟',
        };
        return <Text style={{ fontSize: 20 }}>{icons[route.name]}</Text>;
      },
    })}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
    <Tab.Screen name="Safety" component={SafetyScreen} />
  </Tab.Navigator>
);

const RootNavigator = () => {
  const { user, loading } = useUserAuth();

  if (loading) return null;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="OtpVerify" component={OtpScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="RideBooking" component={RideBookingScreen} />
          <Stack.Screen name="RideTracking" component={RideTrackingScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <UserAuthProvider>
        <UserRideProvider>
          <NavigationContainer>
            <RootNavigator />
            <Toast />
          </NavigationContainer>
        </UserRideProvider>
      </UserAuthProvider>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
