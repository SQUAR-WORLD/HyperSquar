import {StyleSheet, Text, View, StatusBar} from 'react-native';
import React from 'react';
import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';
import useTheme from '../theme/useTheme';
import useThemedStyles from '../theme/useThemedStyles';
import Tab from '../router/TabTopNav';
import TV from '../components/tab-view';

export default function Orders() {
  const theme = useTheme();
  const style = useThemedStyles(styles);
  return (
    <>
      <Tab />
      {/* <View style={style.body}>
        <Text style={style.heading}>All Orders</Text>
      </View> */}
      <BottomNav></BottomNav>
    </>
  );
}

const styles = theme =>
  StyleSheet.create({
    body: {
      flex: 1,
      backgroundColor: theme.colors.BACKGROUND_GREY,
      justifyContent: 'space-evenly',
      alignItems: 'center',
      padding: 20,
    },
    heading: {
      color: theme.colors.TEXT_DARK,
      fontSize: theme.typography.size.M,
      left: 0,
      top: 0,
      paddingBottom: 8,
      paddingTop: 8,
      borderTopWidth: 1,
      borderBottomWidth: 1,
      width: '100%',
      borderBottomColor: '#dee2e6',
      borderTopColor: '#dee2e6',
    },
  });
