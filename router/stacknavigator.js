import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Home from '../screens/home';
import Profile from '../screens/profile';
import Landing from '../screens/landing';
import login from '../screens/login';
import Verification from '../screens/verification';
import Categories from '../screens/categories';
import Orders from '../screens/orders';
import AddProduct from '../screens/addProduct';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Complete from '../screens/complete_order';
import InProgress from '../screens/inprogress_order';
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
import {
  HomeStackNavigator,
  OrderStackNavigator,
  ProductStackNavigator,
  ProfileStackNavigator,
  SupportStackNavigator,
  FirstScreenNavigator,
  SecondScreenNavigator,
  ThirdScreenNavigator,
  LandingStackNavigator,
} from './TabNavigation';
export default function StackNavigator() {
  return (
    <>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          options={{
            title: 'Landing',
            animationTypeForReplace: 'push',
            animation: 'slide_from_right',
          }}>
          <Stack.Screen
            name="Landing"
            component={Landing}
            options={{
              title: 'Landing',
              animationTypeForReplace: 'push',
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen
            name="login"
            component={login}
            options={{
              title: 'Landing',
              animationTypeForReplace: 'push',
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen
            name="Verification"
            component={Verification}
            options={{
              title: 'Landing',
              animationTypeForReplace: 'push',
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen
            name="Home"
            component={Home}
            options={{
              title: 'Welcome',
              headerShown: false,
              animationTypeForReplace: 'push',
              animation: 'slide_from_right',
            }}></Stack.Screen>
          <Stack.Screen name="Profile" component={Profile} />
          <Stack.Screen
            name="Categories"
            component={Categories}
            options={{
              title: 'Welcome',
              headerShown: false,
              animationTypeForReplace: 'push',
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen
            name="Orders"
            component={Orders}
            options={{
              headerShown: false,
              tabBarStyle: {
                position: 'absolute',
                animationTypeForReplace: 'push',
                animation: 'slide_from_right',
              },
            }}
          />
          <Stack.Screen
            name="AddProduct"
            component={AddProduct}
            options={{
              title: 'Welcome',
              headerShown: false,
              animationTypeForReplace: 'push',
              animation: 'slide_from_right',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({});
