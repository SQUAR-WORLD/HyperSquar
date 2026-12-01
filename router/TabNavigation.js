import React from 'react';
import {
  View,
  Platform,
  Image,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
  Text,
  Alert,
} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import Login from '../screens/login';
import Home from '../screens/home';
import Verification from '../screens/verification';
import Landing from '../screens/landing';
import Order from '../screens/orders';
import NestedScreen from '../screens/NestedScreen';
import Complete from '../screens/complete_order';
import InProgress from '../screens/inprogress_order';
import Screen1 from '../screens/Screen1';
import Screen2 from '../screens/Screen2';
import Screen3 from '../screens/Screen3';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/AntDesign';
import Profile from '../screens/profile';
import Cancel_Order from '../screens/cancel_order';
import useTheme from '../theme/useTheme';
import useThemedStyles from '../theme/useThemedStyles';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const OrderStackNavigator = () => {
  const theme = useTheme();
  const style = useThemedStyles(styles);
  return (
    <Tab.Navigator
      swipeEnabled={true}
      style={{backgroundColor: '#f0f2f5'}}
      Options={{
        activeTintColor: 'red',
        inactiveTintColor: 'yellow',
        showIcon: false,
        pressColor: '#856',
        scrollEnabled: false,
        tabStyle: {
          backgroundColor: '#36A7E7',
          borderRadius: 30,
          margin: 12,
          justifyContent: 'center',
          alignContent: 'center',
          width: '100%',
        },
        style: {
          backgroundColor: 'green',
          borderRadius: 30,
          // margin: 24,
          height: 72,
          width: '100%',
        },
        labelStyle: {fontSize: 14},
      }}>
      <Tab.Screen
        name="In Progress"
        component={InProgress}
        options={{
          tabBarIconStyle: {display: 'none'},
          headerShown: false,
          tabBarLabelStyle: {
            fontWeight: '400',
            fontSize: 20,
            textAlignVertical: 'center',
            // backgroundColor: '#ffc107',
            color: '#222',
            padding: 12,
            width: '100%',
          },
          tabBarStyle: {
            position: 'absolute',
            top: 0,
            marginRight: 10,
            backgroundColor: '#f0f2f5',
            animationTypeForReplace: 'push',
            animation: 'slide_from_right',
            textAlignVertical: 'center',
            activeColor: 'red',
            inactiveTintColor: 'yellow',
          },
        }}
      />
      <Tab.Screen
        name="Complete"
        component={Complete}
        options={{
          tabBarIconStyle: {display: 'none'},
          headerShown: false,
          tabBarLabelStyle: {
            fontWeight: '400',
            fontSize: 20,
            textAlignVertical: 'center',
            // backgroundColor: '#ffc107',
            color: '#222',
            padding: 12,
            width: '100%',
            marginLeft: 5,
            marginRight: 5,
          },
          tabBarStyle: {
            position: 'absolute',
            top: 0,
            marginRight: 10,
            backgroundColor: '#f8f8f8',
            animationTypeForReplace: 'push',
            animation: 'slide_from_right',
          },
        }}
      />
      <Tab.Screen
        name="Cancel"
        component={Cancel_Order}
        options={{
          tabBarIconStyle: {display: 'none'},
          headerShown: false,
          tabBarLabelStyle: {
            fontWeight: '400',
            fontSize: 20,
            textAlignVertical: 'center',
            // backgroundColor: '#ffc107',
            color: '#222',
            padding: 12,
            width: '100%',
          },
          tabBarStyle: {
            position: 'absolute',
            top: 0,
            marginRight: 10,
            backgroundColor: '#f8f8f8',
            animationTypeForReplace: 'push',
            animation: 'slide_from_right',
          },
        }}
      />
    </Tab.Navigator>
  );
};

export {OrderStackNavigator};

const styles = theme => StyleSheet.create({});
