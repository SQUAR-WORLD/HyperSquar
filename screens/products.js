import React, {useState} from 'react';
import {
  View,
  TextInput,
  SafeAreaView,
  ScrollView,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import useTheme from '../theme/useTheme';
import useThemedStyles from '../theme/useThemedStyles';
// import { TextInput } from 'react-native-paper';
// import {Image} from 'react-native-svg';

const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: 'First Item',
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: 'Second Item',
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: 'Third Item',
  },
];

const Item = ({item, onPress, backgroundColor, textColor}) => (
  <TouchableOpacity onPress={onPress} style={[styles.item, {backgroundColor}]}>
    <Text style={[styles.title, {color: textColor}]}>{item.title}</Text>
  </TouchableOpacity>
);

function Product({OrderId}) {
  const theme = useTheme();
  const style = useThemedStyles(styles);

  const [selectedId, setSelectedId] = useState();
  const [number, onChangeNumber] = React.useState('');
  const renderItem = ({item}) => {
    const backgroundColor = item.id === selectedId ? '#6e3b6e' : '#f9c2ff';
    const color = item.id === selectedId ? 'white' : 'black';

    return (
      <Item
        item={item}
        onPress={() => setSelectedId(item.id)}
        backgroundColor={backgroundColor}
        textColor={color}
      />
    );
  };

  return (
    <View>
      <SafeAreaView>
        <ScrollView>
          <View style={style.container}>
            <View style={style.product}>
              {/* <Image source={require('./my-icon.png')} /> */}
              <View style={style.left}>
                <Image
                  source={{
                    uri: 'https://askbootstrap.com/preview/grofar/img/cart/g1.png',
                  }}
                  style={style.image}
                />
              </View>
              <View style={style.right}>
                <Text style={style.heading}>Bread - {OrderId}</Text>
                <Text style={style.unit}>1/kg</Text>
                <Text style={style.price}>Rs. 200</Text>
                <View style={style.flex}>
                  <Text style={style.quantity}>Qty - 1000</Text>
                  <TextInput
                    style={style.input}
                    onChangeText={onChangeNumber}
                    value={number}
                    placeholder="Quantity"
                    keyboardType="numeric"
                  />
                  <TouchableOpacity style={[style.button]}>
                    <Image
                      source={require('../assets/Images/yes_purple.png')}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* <Text>This is child component {id}</Text> */}
            </View>
            <View style={style.product}>
              {/* <Image source={require('./my-icon.png')} /> */}
              <View style={style.left}>
                <Image
                  source={{
                    uri: 'https://askbootstrap.com/preview/grofar/img/cart/g1.png',
                  }}
                  style={style.image}
                />
              </View>
              <View style={style.right}>
                <Text style={style.heading}>Bread</Text>
                <Text style={style.unit}>1/kg</Text>
                <Text style={style.price}>Rs. 200</Text>
                <View style={style.flex}>
                  <Text style={style.quantity}>Qty - 1000</Text>
                  <TextInput
                    style={style.input}
                    onChangeText={onChangeNumber}
                    value={number}
                    placeholder="Quantity"
                    keyboardType="numeric"
                  />
                  <TouchableOpacity style={[style.button]}>
                    <Image
                      source={require('../assets/Images/yes_purple.png')}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* <Text>This is child component {id}</Text> */}
            </View>
            <View style={style.product}>
              {/* <Image source={require('./my-icon.png')} /> */}
              <View style={style.left}>
                <Image
                  source={{
                    uri: 'https://askbootstrap.com/preview/grofar/img/cart/g1.png',
                  }}
                  style={style.image}
                />
              </View>
              <View style={style.right}>
                <Text style={style.heading}>Bread</Text>
                <Text style={style.unit}>1/kg</Text>
                <Text style={style.price}>Rs. 200</Text>
                <View style={style.flex}>
                  <Text style={style.quantity}>Qty - 1000</Text>
                  <TextInput
                    style={style.input}
                    onChangeText={onChangeNumber}
                    value={number}
                    placeholder="Quantity"
                    keyboardType="numeric"
                  />
                  <TouchableOpacity style={[style.button]}>
                    <Image
                      source={require('../assets/Images/yes_purple.png')}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* <Text>This is child component {id}</Text> */}
            </View>
            <View style={style.product}>
              {/* <Image source={require('./my-icon.png')} /> */}
              <View style={style.left}>
                <Image
                  source={{
                    uri: 'https://askbootstrap.com/preview/grofar/img/cart/g1.png',
                  }}
                  style={style.image}
                />
              </View>
              <View style={style.right}>
                <Text style={style.heading}>Bread</Text>
                <Text style={style.unit}>1/kg</Text>
                <Text style={style.price}>Rs. 200</Text>
                <View style={style.flex}>
                  <Text style={style.quantity}>Qty - 1000</Text>
                  <TextInput
                    style={style.input}
                    onChangeText={onChangeNumber}
                    value={number}
                    placeholder="Quantity"
                    keyboardType="numeric"
                  />
                  <TouchableOpacity style={[style.button]}>
                    <Image
                      source={require('../assets/Images/yes_purple.png')}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* <Text>This is child component {id}</Text> */}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
    // <SafeAreaView style={styles.container}>
    //   <FlatList
    //     data={DATA}
    //     renderItem={renderItem}
    //     keyExtractor={item => item.id}
    //     extraData={selectedId}
    //   />
    // </SafeAreaView>
  );
}

const styles = theme =>
  StyleSheet.create({
    flex: {
      flex: 1,
      //justifyContent: 'space-between',
      flexDirection: 'row',
    },
    container: {
      flex: 1,
      justifyContent: 'space-between',

      margin: 1,
    },
    left: {
      width: '30%',
      //backgroundColor: 'green',
    },
    right: {
      width: '70%',
      //backgroundColor: '#ffc107',
    },
    product: {
      padding: 5,
      //      padding: 20,
      backgroundColor: '#fff',
      //   marginVertical: 8,
      //   marginHorizontal: 16,
      height: 150,
      borderRadius: 5,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.TEXT_LIGHT,
      flexDirection: 'row',
    },
    image: {
      flex: 1,
      width: 100,
      height: 100,
      padding: 4,
      resizeMode: 'contain',
    },
    heading: {
      //top: 15,
      fontSize: theme.typography.size.L,
      fontWeight: theme.typography.fontWeights.W_700,
      width: '100%',
      color: theme.colors.TEXT_DARK,
      // borderWidth:2,
      // borderColor:"#222",
      //backgroundColor: theme.colors.INPROGRESS,
      textAlign: theme.typography.textAlign.TEXT_LEFT,
    },
    unit: {
      margin: 5,
    },
    price: {
      margin: 5,
      color: theme.colors.TEXT_DARK,
      fontWeight: theme.typography.fontWeights.W_700,
    },
    quantity: {
      marginLeft: 5,
      fontWeight: theme.typography.fontWeights.W_500,
      width: '30%',
      top: 10,
      //backgroundColor: theme.colors.INPROGRESS,
    },
    input: {
      height: 40,
      marginLeft: 12,
      marginRight: 12,
      borderWidth: 1,
      padding: 10,
      borderRadius: 5,
      borderColor: theme.colors.TEXT_DARK,
      right: 0,
      width: 100,
    },
    button: {
      top: 5,
    },
  });

export default Product;
