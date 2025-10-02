import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AddressBookScreen from './AddressBookScreen';
import FavouritesScreen from './FavouritesScreen';
import ProfileScreen from './ProfileScreen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../utils/colors';
import { FONTS } from '../utils/fonts';
import { moderateScale } from '../utils/scale';

const Tab = createBottomTabNavigator();

const HomeScreen: React.FC = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: COLORS.Primary,
      tabBarInactiveTintColor: COLORS.TextGrey,
      tabBarStyle: {
        backgroundColor: COLORS.White,
        borderTopWidth: 0,
        ...Platform.select({
          ios: {
            shadowColor: COLORS.Black,
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
          },
          android: {
            elevation: 8,
          },
        }),
      },
      tabBarLabelStyle: {
        fontFamily: FONTS.SemiBold,
        fontSize: moderateScale(11),
        marginTop: 4,
      },
    }}
  >
    <Tab.Screen
      name="AddressBook"
      component={AddressBookScreen}
      options={{
        tabBarLabel: 'Contacts',
        tabBarIcon: ({ color, focused }) => (
          <Icon
            name={focused ? 'book-account' : 'book-account-outline'}
            size={moderateScale(26)}
            color={color}
          />
        ),
      }}
    />
    <Tab.Screen
      name="Favourites"
      component={FavouritesScreen}
      options={{
        tabBarLabel: 'Favourites',
        tabBarIcon: ({ color, focused }) => (
          <Icon
            name={focused ? 'star' : 'star-outline'}
            size={moderateScale(26)}
            color={color}
          />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        tabBarLabel: 'Profile',
        tabBarIcon: ({ color, focused }) => (
          <Icon
            name={focused ? 'account-circle' : 'account-circle-outline'}
            size={moderateScale(26)}
            color={color}
          />
        ),
      }}
    />
  </Tab.Navigator>
);

export default HomeScreen;
