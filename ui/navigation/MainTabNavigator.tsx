import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStackNavigator from './HomeStackNavigator';
import ProfileScreen from '../screens/ProfileScreen';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/themeContext';

const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
    const { colors } = useTheme();
    return (
        <Tab.Navigator
            initialRouteName="HomeTab"
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: colors.tapBarActive,
                tabBarInactiveTintColor: colors.tapBarInactive,
                tabBarStyle: {
                    backgroundColor: colors.tapBarBackground,
                },
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap = 'home';

                    if (route.name === 'HomeTab') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'ProfileTab') {
                        iconName = focused ? 'person' : 'person-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                }
            })}>
            <Tab.Screen name="HomeTab" component={HomeStackNavigator} options={{ title: "Home" }} />
            <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: "Profile" }} />
        </Tab.Navigator>
    );
};

export default MainTabNavigator;
