import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import BottomNav from '../components/BottomNav';
import Tab from '../router/TabTopNav';

import ATab from '../components/animated-tab';

export default function Categories() {
  return (
    <>
      {/* <CategoryView /> */}
      {/* <Tab /> */}
      <ATab />
      <View>
        <Text>Categories1234r</Text>
      </View>
      <BottomNav></BottomNav>
    </>
  );
}

const styles = StyleSheet.create({});
