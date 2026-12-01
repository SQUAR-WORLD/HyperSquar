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
import CircleIconBtn from './CenterButton';
import {useNavigation} from '@react-navigation/native';
// import {TouchableOpacity} from 'react-native-gesture-handler';

export default function TopNavigationBar() {
  const theme = useTheme();
  const style = useThemedStyles(styles);
  const navigation = useNavigation();
  const [disabled, setDisabled] = useState(false);
  return (
    <View
      style={{
        zIndex: 100,
        // elevation: 5,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'flex-end',
        // bottom: 0,
        // position: 'absolute',
      }}>
      <View
        style={{
          flex: 1,
          backgroundColor: theme.colors.BACKGROUND,
          height: 70,
          // elevation: 10,
          // justifyContent: 'center',
          // alignItems: 'center',
          // borderTopLeftRadius: 10,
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
    </View>
  );
}
const styles = theme => StyleSheet.create({});
