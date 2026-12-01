import React, {Component, useState, useRef} from 'react';
import {
  Text,
  View,
  Animated,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
  FlatList,
} from 'react-native';
import useTheme from '../theme/useTheme';
import useThemedStyles from '../theme/useThemedStyles';
import CircleIconBtn from '../components/CenterButton';
import {useNavigation} from '@react-navigation/native';
// import {TouchableOpacity} from 'react-native-gesture-handler';

const image = {
  uri: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/app/images/category/cms_images/icon/14_1678949221877.png',
};
function getWidth() {
  let width = Dimensions.get('window').width;

  // Horizontal Padding = 20...
  width = width - 80;

  // Total five Tabs...
  return width / 5;
}
const data = [
  {
    id: '1',
    text: 'Results',
  },
  {
    id: '2',
    text: 'Products',
  },
  {
    id: '3',
    text: 'Stores',
  },
];
export default function BottomNavigationBar() {
  const theme = useTheme();
  const style = useThemedStyles(styles);
  const navigation = useNavigation();
  const [disabled, setDisabled] = useState(false);

  const [translateValue] = useState(new Animated.Value(0));
  const [selected, setSelected] = useState(0);

  const onPress = React.useCallback(
    index => {
      setSelected(index);
      Animated.spring(translateValue, {
        toValue: index * 100,
        velocity: 5,
        useNativeDriver: true,
      }).start();
    },
    [translateValue, setSelected],
  );

  const onPressIn = () => {
    Animated.spring(tabOffsetValue, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(tabOffsetValue, {
      toValue: getWidth(),
      useNativeDriver: true,
    }).start();
  };
  const tabOffsetValue = useRef(new Animated.Value(0)).current;

  return (
    <>
      <View style={{flexDirection: 'row', marginTop: 100}}>
        <Animated.View
          style={[
            {
              position: 'absolute',
              backgroundColor: 'black',
              top: 25,
              right: 0,
              bottom: 0,
              left: 15,
              width: 70,
              height: 2,
              borderRadius: 12,
              transform: [{translateX: translateValue}],
            },
          ]}
        />
        <FlatList
          data={data}
          horizontal={true}
          scrollEnabled={false}
          renderItem={({item, index}) => {
            return (
              <TouchableOpacity onPress={() => onPress(index)}>
                <View style={{width: 100, borderRadius: 10}}>
                  <Text
                    style={[
                      {textAlign: 'center'},
                      index === selected ? {color: 'red'} : {color: 'black'},
                    ]}>
                    {item.text}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }}
          keyExtractor={item => item.id}
        />
      </View>

      <SafeAreaView>
        <ScrollView showsHorizontalScrollIndicator={false} horizontal>
          <View style={style.container}>
            <View style={style.category}>
              <TouchableOpacity onPress={onPressIn}>
                <Image source={image} style={style.image} />
              </TouchableOpacity>
              <View style={style.labelFocusedContainer}>
                <Text style={style.labelFocusedStyle}>Home</Text>
              </View>
            </View>

            <View style={style.category}>
              <TouchableOpacity disabled={disabled} onPress={onPressOut}>
                <Image source={image} style={style.image} />
              </TouchableOpacity>
            </View>
            <View style={style.category}>
              <TouchableOpacity onPress={() => navigation.navigate('Orders')}>
                <Image source={image} style={style.image} />
              </TouchableOpacity>
            </View>

            <View style={style.category}>
              <TouchableOpacity
                onPress={() => navigation.navigate('Categories')}>
                <Image source={image} style={style.image} />
              </TouchableOpacity>
            </View>
            <View style={style.category}>
              <TouchableOpacity
                onPress={() => navigation.navigate('Categories')}>
                <Image source={image} style={style.image} />
              </TouchableOpacity>
            </View>
            <View style={style.category}>
              <TouchableOpacity
                onPress={() => navigation.navigate('Categories')}>
                <Image source={image} style={style.image} />
              </TouchableOpacity>
            </View>
            <View style={style.category}>
              <TouchableOpacity
                onPress={() => navigation.navigate('Categories')}>
                <Image source={image} style={style.image} />
              </TouchableOpacity>
            </View>
            <View style={style.category}>
              <TouchableOpacity
                onPress={() => navigation.navigate('Categories')}>
                <Image source={image} style={style.image} />
              </TouchableOpacity>
            </View>
            <View style={style.category}>
              <TouchableOpacity
                onPress={() => navigation.navigate('Categories')}>
                <Image source={image} style={style.image} />
              </TouchableOpacity>
            </View>
            <View
              style={{
                width: 100,
                height: 200,
                backgroundColor: '#ffc107',
                position: 'relative',
                top: 298,
                // Horizontal Padding = 20...
                left: 50,
                borderRadius: 20,
                //transform: [{translateX: tabOffsetValue}],
              }}>
              <Text>A</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
const styles = theme =>
  StyleSheet.create({
    container: {
      zIndex: 100,
      height: 100,
      elevation: 5,
      width: '100%',
      flexDirection: 'row',
      alignItems: 'flex-end',
      top: 0,
      //backgroundColor: theme.colors.WHITE,
    },
    category: {
      flex: 1,
      //backgroundColor: theme.colors.BACKGROUND_GREY,
      //borderWidth:1,
      borderColor: theme.colors.TEXT_DESC,
      marginRight: 15,
      width: 100,
      height: 100,
      //height: 110,
      //elevation: 10,
      justifyContent: 'center',
      alignItems: 'center',
      //borderTopLeftRadius: 10,
      // borderBottomLeftRadius: 10,
    },
    image: {
      width: 40,
      height: 40,
    },
    labelFocusedContainer: {
      // alignItems: 'center',
      // width: '100%',
      // borderBottomWidth: 5,
      // borderBottomColor: '#ffc107',
      // top: 15,
    },
    labelFocusedStyle: {
      textAlign: 'center',
      // marginVertical: 8,
      color: '#ffc107',
      backgroundColor: 'transparent',
      fontSize: 10,
    },
  });
