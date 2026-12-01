import React, {Component, useState} from 'react';
import {
  Text,
  View,
  StatusBar,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import useTheme from '../theme/useTheme';
import useThemedStyles from '../theme/useThemedStyles';
import CircleIconBtn from '../components/CenterButton';
import {useNavigation} from '@react-navigation/native';
// import {TouchableOpacity} from 'react-native-gesture-handler';

export default function BottomNavigationBar() {
  const theme = useTheme();
  const style = useThemedStyles(styles);
  const navigation = useNavigation();
  const [disabled, setDisabled] = useState(false);
  return (
    <View
      style={{
        zIndex: 100,
        elevation: 5,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'flex-end',
        bottom: 0,
        position: 'absolute',
      }}>
      <View
        style={{
          flex: 1,
          backgroundColor: theme.colors.BACKGROUND,
          height: 70,
          elevation: 10,
          justifyContent: 'center',
          alignItems: 'center',
          borderTopLeftRadius: 10,
          // borderBottomLeftRadius: 10,
        }}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Image
            source={require('../assets/Images/home.png')}
            style={{
              width: 30,
              height: 30,
            }}
          />
        </TouchableOpacity>
      </View>

      <View
        style={{
          flex: 1,
          backgroundColor: theme.colors.BACKGROUND,
          height: 70,
          elevation: 10,
          justifyContent: 'center',
          alignItems: 'center',
          borderTopRightRadius: 0,
        }}>
        <TouchableOpacity
          disabled={disabled}
          onPress={() => navigation.navigate('Categories')}>
          <Image
            source={require('../assets/Images/category.png')}
            style={{
              width: 30,
              height: 30,
            }}
          />
        </TouchableOpacity>
      </View>

      <View
        style={{
          flex: 1,
          flexDirection: 'column',
          backgroundColor: theme.colors.BACKGROUND,
          height: 110,
          alignItems: 'center',
          elevation: 10,
          borderTopLeftRadius: 50,
          borderTopRightRadius: 50,
        }}>
        <CircleIconBtn style={{flex: 2}} />
        <View
          style={{
            flex: 1.5,
          }}
        />
      </View>

      <View
        style={{
          flex: 1,
          backgroundColor: theme.colors.BACKGROUND,
          height: 70,
          elevation: 10,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <TouchableOpacity onPress={() => navigation.navigate('Orders')}>
          <Image
            source={require('../assets/Images/checkout.png')}
            style={{
              width: 30,
              height: 30,
            }}
          />
        </TouchableOpacity>
      </View>

      <View
        style={{
          flex: 1,
          backgroundColor: theme.colors.BACKGROUND,
          height: 70,
          elevation: 10,
          justifyContent: 'center',
          alignItems: 'center',
          borderTopRightRadius: 10,
          // borderBottomRightRadius: 10,
        }}>
        <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
          <Image
            source={require('../assets/Images/support.png')}
            style={{
              width: 30,
              height: 30,
            }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = theme => StyleSheet.create({});
