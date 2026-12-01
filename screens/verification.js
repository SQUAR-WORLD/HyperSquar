import {StyleSheet, Text, View, TextInput,TouchableOpacity} from 'react-native';
import React from 'react';

export default function Verification({navigation}) {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.text}>Please enter OTP we've sent on your mobile number on +91-85******13</Text>
        <View style={styles.inputcontainer}>
          <TextInput style={styles.input} maxLength={1}></TextInput>
          <TextInput style={styles.input} maxLength={1}></TextInput>
          <TextInput style={styles.input} maxLength={1}></TextInput>
          <TextInput style={styles.input} maxLength={1}></TextInput>
        </View>
        <View>
          <Text>Didn't get a code? Try Again</Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.button_text}>Verify</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e8e6e6',
    height: '100%',
    flex: 1,
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 13,
    fontFamily: 'Oswald-Regular',
  },
  box: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 85,
    paddingHorizontal: 25,
    width: '100%',
    height: '90%',
    marginVertical: 10,
    zIndex: 445,
    position: 'absolute',
    top: 100,
  },
  inputcontainer: {
    flex: 1,
    flexDirection: 'row',
  },
  input: {
    elevation: 2,
    width: '20%',
    color: '#495057',
    height: 80,
    fontFamily: 'Oswald-Regular',
    borderWidth: 1,
    margin: 5,
    top:20,
    borderColor: '#B7B7B7',
    borderRadius: 2,
    fontSize:22,
  },
  button: {
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
    // paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 4,
    elevation: 3,
    backgroundColor: '#ffc107',
    color: 'red',
    fontSize:18,
    fontFamily: 'Oswald-Regular'
  },
  button_text:{
    padding: 25,
    borderColor: 'black',
    color:'#fff',
    fontSize:24,
  }
});
