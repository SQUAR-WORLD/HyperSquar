import React, {useState} from 'react';
import {Text, Button, View, TextInput, StyleSheet} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

const Tab = createMaterialTopTabNavigator();

import Complete_Order from '../screens/complete_order';
import InProgress_Order from '../screens/inprogress_order';
import Cancel_Order from '../screens/cancel_order';

export default function TabTopNav() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarScrollEnabled: true,
        tabBarIndicatorStyle: {
          backgroundColor: 'blue',
          height: 8,
        },
      }}>
      <Tab.Screen name="Complete_Order" component={Complete_Order} />
      <Tab.Screen name="InProgress_Order" component={InProgress_Order} />
      <Tab.Screen name="Complete_Order_1" component={Complete_Order} />
      <Tab.Screen name="InProgress_Order_2" component={InProgress_Order} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({});
