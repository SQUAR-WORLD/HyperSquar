import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  Button,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome5';

const image = {
  uri: 'http://cdn.tatuza.com/app/bnr-2.jpg',
};
const userIcon = {
  uri: 'http://cdn.tatuza.com/app/avatar-light.png',
};

const Login = ({navigation}) => {
  return (
    <>
      <View style={[styles.topper, styles.elevation]}>
        <ImageBackground
          source={image}
          resizeMode="cover"
          style={styles.image}></ImageBackground>
      </View>
      <View style={[styles.card, styles.elevation]}>
        <View>
          <Text style={[styles.heading,{fontFamily: 'Oswald-Regular'}]}>
            React Native Box Shadow (Elevation) Oswald
          </Text>
        </View>
        <View style={styles.inputWarpper}>
          <Icon name="user" color="#000" style={styles.userIcon} />
          <TextInput
            style={[styles.input,{fontFamily: 'Oswald-Regular'}]}
            placeholder="Enter mobile number"></TextInput>
        </View>
        {/* <Pressable style={styles.button}>
          <Text style={styles.text}>Continue</Text>
        </Pressable> */}
        <TouchableOpacity style={[styles.button,{fontFamily: 'Oswald-Regular'}]} onPress={() => navigation.navigate('Verification')}>
          <Text style={[styles.text,{fontFamily: 'Oswald-Regular'}]}>Continue</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  heading: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 13,
    fontFamily: 'Oswald',
  },
  inputWarpper: {
    // flex: 1,
    border: 0,
    borderWidth: 1,
    borderColor: '#B7B7B7',
    // width: '100%',
    height: 80,
    borderRadius: 5,
    flexDirection: 'row',
  },
  userIcon: {
    // flex: 1,
    height: 80,
    // resizeMode: 'cover',
    // top:12,
    // left:10,
    padding: 8,
    paddingTop: 22,
    paddingLeft: 12,
    fontSize: 25,
    color: '#B7B7B7',
    width: '15%',
    // borderWidth: 1,
  },
  text: {
    padding: 25,
    borderColor: 'black',
    color:'#fff',
    fontSize:24,
  },
  input: {
    // elevation: 0,
    width: '85%',
    color: '#495057',
    height: 80,
    fontFamily: 'Oswald',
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
    backgroundColor: '#a10934',
    color: 'red',
    fontSize:18,
    fontFamily: 'Oswald-Regular'
  },
  image: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    borderRadius: 5,
  },
  topper: {
    backgroundColor: '#d71149',
    borderBottomLeftRadius: 200,
    borderBottomRightRadius: 200,
    width: '100%',
    height: 300,
    lineHeight: 80,
    fontSize: 18,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 85,
    paddingHorizontal: 25,
    width: '100%',
    height: '80%',
    marginVertical: 10,
    zIndex: 445,
    position: 'absolute',
    top: 100,
  },
  elevation: {
    elevation: 20,
    shadowColor: '#52006A',
  },
});
export default Login