import React from 'react';
import {StyleSheet, Text, View, TouchableOpacity, Button} from 'react-native';

const Screen3 = ({navigation}) => {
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
    <View style={styles.screen}>
      <Text style={styles.text}>I am screen3</Text>
      <Button onPress={hideTabBar} title="Hide Tab Bar" color="#841584" />

      <Button onPress={showTabBar} title="Show Tab Bar" color="#841584" />
    </View>
  );
};

export default Screen3;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000025',
  },
  text: {
    color: '#000',
    fontWeight: '700',
    fontSize: 30,
  },
  button: {
    backgroundColor: '#0275d8',
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 25,
  },
});
