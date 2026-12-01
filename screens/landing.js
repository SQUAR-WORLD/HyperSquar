import {
  StyleSheet,
  Text,
  View,
  Image,
  ImageBackground,
  TouchableOpacity,
  Button,
} from 'react-native';
import React from 'react';
import Swiper from 'react-native-swiper';
import Icon from 'react-native-vector-icons/FontAwesome5';

const image = {
  uri: 'https://w3grocery.dexignzone.com/xhtml/assets/images/background/bg1.png',
};
const slide_image1 = {
  uri: 'http://cdn.tatuza.com/app/food.png',
};
const slide_image2 = {
  uri: 'http://cdn.tatuza.com/app/food_basket.png',
};

export default function Landing({navigation}) {
  React.useLayoutEffect(() => {
    navigation.setOptions({
      tabBarStyle: {display: 'none'},
    });
  }, []);
  return (
    <>
      <Swiper
        style={styles.wrapper}
        showsButtons={false}
        loop={true}
        autoplay={true}>
        <View style={styles.container}>
          <Image source={slide_image1} style={styles.slide_image}></Image>
          <ImageBackground
            source={image}
            resizeMode="cover"
            style={styles.image}>
            <Text style={styles.text}>Best Quality Grocery </Text>
            <Text style={styles.text}>at your doorstep!</Text>
          </ImageBackground>
        </View>
        <View style={styles.container}>
          <Image source={slide_image2} style={styles.slide_image}></Image>
          <ImageBackground
            source={image}
            resizeMode="cover"
            style={styles.image}>
          </ImageBackground>
          <Text style={[styles.text, {fontFamily: 'Oswald-Regular'}]}>Welcome to o</Text>
            {/* <Text style={[styles.text, {fontFamily: 'Oswald-Regular'}]}>Grocery Application</Text> */}
        </View>
      </Swiper>
      <View style={styles.screen}>
        <TouchableOpacity
          //   onPress={buttonClickedHandler}
          style={styles.roundButton1}>
          {/* <Icon name="arrowright" size={40} color="#fff"></Icon> */}
          <Icon
            name="arrow-right"
            size={40}
            color="#fff"
            onPress={() => navigation.navigate('login')}
          />
        </TouchableOpacity>
        
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    color: '#000',
    fontSize: 38,
    // lineHeight: 84,
    fontWeight: 'bold',
    textAlign: 'center',
    // backgroundColor: '#000000c0',
    fontFamily:"Oswald-Regular",
    top: 90,
    margin:5,
    position:'absolute',
  },
  slide_image: {
    maxWidth: '100%',
    width: '70%',
    height: '70%',
    resizeMode: 'contain',
    alignSelf: 'center',
    backgroundColor: 'transparent',
    position: 'absolute',
    zIndex: 44,
    top: 0,
    bottom: 0,
    // left: 0,
    // right: 0,
  },
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    zIndex: 44,
    top: '80%',
    left: '40%',
    bottom: 0,
  },
  roundButton1: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 100,
    backgroundColor: '#a10934',
    position: 'absolute',
    zIndex: 44,
    top: 0,
    bottom: 0,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 5},
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
  },
});
