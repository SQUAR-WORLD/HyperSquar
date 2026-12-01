import {
  StyleSheet,
  Text,
  View,
  Button,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import React from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import BottomNav from '../components/BottomNav';
import useTheme from '../theme/useTheme';
import useThemedStyles from '../theme/useThemedStyles';

export default function Home({navigation, route}) {
  const theme = useTheme();
  const style = useThemedStyles(styles);

  const obj = {screenName: 'Alice'};
  alertItemName = item => {
    alert(item.img);
  };
  React.useEffect(() => {
    navigation.setOptions({
      tabBarStyle: {display: 'flex'},
    });
  }, []);

  const hideTabBar = () => {
    navigation.setOptions({
      tabBarStyle: {display: 'none'},
    });
  };
  const showTabBar = () => {
    navigation.setOptions({
      tabBarStyle: {display: 'flex'},
    });
  };
  return (
    <>
      <TouchableWithoutFeedback onPress={() => navigation.navigate('Profile')}>
        <Text>This is 123 </Text>
      </TouchableWithoutFeedback>

      <Text onPress={() => navigation.navigate('Profile')}>Another</Text>
      <BottomNav></BottomNav>
    </>
  );
}

const styles = theme =>
  StyleSheet.create({
    // body: {
    //   flex: 1,
    //   backgroundColor: theme.colors.BACKGROUND,
    //   justifyContent: 'space-evenly',
    //   alignItems: 'center',
    //   padding: 20,
    // },
    // title: {
    //   color: theme.colors.PRIMARY,
    //   fontSize: theme.typography.size.L,
    //   letterSpacing: theme.typography.letterSpacing.M,
    //   fontWeight: 'bold',
    // },
    // text: {
    //   color: theme.colors.TEXT,
    //   fontSize: theme.typography.size.M,
    //   letterSpacing: theme.typography.letterSpacing.S,
    //   textAlign: 'justify',
    // },
    // referralCode: {
    //   color: theme.colors.TEXT_SECONDARY,
    //   fontSize: theme.typography.size.S,
    //   letterSpacing: theme.typography.letterSpacing.L,
    //   fontWeight: 'bold',
    // },
  });
