import React, {Component} from 'react';
import {View, Text, TouchableWithoutFeedback, Image} from 'react-native';
import {useNavigation} from '@react-navigation/native';
export default function CircleIconBtn() {
  //   constructor(props) {
  //     super(props);
  //     this.state = {};
  //   }

  const navigation = useNavigation();
  return (
    <TouchableWithoutFeedback onPress={() => navigation.navigate('AddProduct')}>
      <View
        style={{
          width: 70,
          height: 70,
          backgroundColor: '#fff',
          borderRadius: 50,
          elevation: 5,
          alignItems: 'center',
          justifyContent: 'center',
          top: 5,
        }}>
        <Image
          source={require('../assets/Images/plus.png')}
          style={{
            width: 40,
            height: 40,
          }}
        />
      </View>
    </TouchableWithoutFeedback>
  );
}
