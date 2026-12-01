import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  Button,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useRef, useCallback, useState} from 'react';
import useTheme from '../theme/useTheme';
import useThemedStyles from '../theme/useThemedStyles';
import Modal from 'react-native-modal';
import Product from './products';

const persons = [
  {
    orderid: '#321DERS-1',
    name: 'Earnest Green',
    orderstatus: 'Pending',
    orderdate: '06/04/2020',
    deliverTo: 'Restaurent',
    total: '500000',
    Order: [
      {
        productid: '1',
        productname: 'Product 1',
        productquantity: '50',
        productimage: '',
      },
    ],
  },
  {
    orderid: '#421DESR-2',
    name: 'Earnest Green',
    orderstatus: 'Pending',
    orderdate: '06/04/2020',
    deliverTo: 'Restaurent',
    total: '500000',
    Order: [
      {
        productid: '1',
        productname: 'Product 1',
        productquantity: '50',
        productimage: '',
      },
    ],
  },
  {
    orderid: '1',
    name: 'Earnest Green',
    orderstatus: 'Pending',
    orderdate: '06/04/2020',
    deliverTo: 'Restaurent',
    total: '500000',
    Order: [
      {
        productid: '1',
        productname: 'Product 1',
        productquantity: '50',
        productimage: '',
      },
    ],
  },
  {
    orderid: '1',
    name: 'Earnest Green',
    orderstatus: 'In Progress',
    orderdate: '06/04/2020',
    deliverTo: 'Restaurent',
    total: '500000',
    Order: [
      {
        productid: '1',
        productname: 'Product 1',
        productquantity: '50',
        productimage: '',
      },
    ],
  },
  {
    orderid: '1',
    name: 'Earnest Green',
    orderstatus: 'In Progress',
    orderdate: '06/04/2020',
    deliverTo: 'Restaurent',
    total: '500000',
    Order: [
      {
        productid: '1',
        productname: 'Product 1',
        productquantity: '50',
        productimage: '',
      },
    ],
  },
  {
    orderid: '1',
    name: 'Earnest Green',
    orderstatus: 'In Progress',
    orderdate: '06/04/2020',
    deliverTo: 'Restaurent',
    total: '500000',
    Order: [
      {
        productid: '1',
        productname: 'Product 1',
        productquantity: '50',
        productimage: '',
      },
    ],
  },
  {
    orderid: '1',
    name: 'Earnest Green',
    orderstatus: 'In Progress',
    orderdate: '06/04/2020',
    deliverTo: 'Restaurent',
    total: '500000',
    Order: [
      {
        productid: '1',
        productname: 'Product 1',
        productquantity: '50',
        productimage: '',
      },
    ],
  },
  {
    orderid: '1',
    name: 'Earnest Green',
    orderstatus: 'In Progress',
    orderdate: '06/04/2020',
    deliverTo: 'Restaurent',
    total: '500000',
    Order: [
      {
        productid: '1',
        productname: 'Product 1',
        productquantity: '50',
        productimage: '',
      },
    ],
  },
  {
    orderid: '1',
    name: 'Earnest Green',
    orderstatus: 'In Progress',
    orderdate: '06/04/2020',
    deliverTo: 'Restaurent',
    total: '500000',
    Order: [
      {
        productid: '1',
        productname: 'Product 1',
        productquantity: '50',
        productimage: '',
      },
    ],
  },
  {
    orderid: '10',
    name: 'Earnest Green',
    orderstatus: 'In Progress',
    orderdate: '06/04/2020',
    deliverTo: 'Restaurent',
    total: '500000',
    Order: [
      {
        productid: '1',
        productname: 'Product 1',
        productquantity: '50',
        productimage: '',
      },
    ],
  },
];
export default function InProgress_Order() {
  const theme = useTheme();
  const style = useThemedStyles(styles);
  const [isModalVisible, setModalVisible] = useState(false);
  const [Oid, setId] = useState();

  const toggleModal = id => {
    setId(id);
    setModalVisible(!isModalVisible);
  };
  return (
    <SafeAreaView style={style.push}>
      <ScrollView>
        <>
          {/* <Button title="Show modal" onPress={toggleModal} /> */}
          <View>
            {/* <Product /> */}
            {persons.map((person, index) => {
              return (
                <View style={[style.container, style.shadowProp]}>
                  <View styles={[style.middle, style.shadowProp]}>
                    <View style={{flex: 1, flexDirection: 'row'}}>
                      <Text style={style.ordertatus}>{person.orderstatus}</Text>
                      <Text style={style.orderdate}>{person.orderdate}</Text>
                    </View>
                    <View style={{flex: 1, flexDirection: 'row'}}>
                      <View style={{flex: 1, flexDirection: 'column'}}>
                        <Text style={style.title}>Order Id</Text>
                        <TouchableOpacity
                          onPress={() => toggleModal(person.orderid)}>
                          <Text style={style.orderdetail}>
                            {person.orderid}
                          </Text>
                        </TouchableOpacity>
                      </View>
                      <View style={{flex: 1, flexDirection: 'column'}}>
                        <Text style={[style.title]}>Deliver To</Text>
                        <Text style={[style.orderdetail]}>
                          {person.deliverTo}
                        </Text>
                      </View>
                      <View style={{flex: 1, flexDirection: 'column'}}>
                        <Text style={[style.title]}>Total Payment</Text>
                        <Text style={[style.orderdetail]}>{person.total}</Text>
                      </View>
                    </View>
                    <View style={style.separator} />
                    <View style={[style.fixToText, style.right]}>
                      <TouchableOpacity
                        style={[style.button, style.right, style.buttonaccept]}>
                        <Text style={style.buttontext}>Accept</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[style.button, style.buttonreject]}>
                        <Text style={style.buttontext}>Decline</Text>
                      </TouchableOpacity>
                    </View>

                    <Text style={style.text}>{person.productname}</Text>
                    <Text style={style.text}>{person.productquantity}</Text>
                  </View>
                </View>
              );
            })}
          </View>

          <Modal
            isVisible={isModalVisible}
            style={{width: '100%', marginLeft: 0, marginBottom: 0}}
            animationIn={'slideInUp'}
            onBackButtonPress={() => {
              setModalVisible(false);
            }}>
            <View
              style={{
                flex: 1,
                width: '100%',
                height: 500,
                position: 'absolute',
                bottom: 0,
              }}>
              <TouchableOpacity
                onPress={() => toggleModal('')}
                style={[style.modal_close]}>
                <Image
                  source={require('../assets/Images/remove.png')}
                  style={{width: 50, height: 50}}
                />
              </TouchableOpacity>
              <SafeAreaView>
                <ScrollView>
                  <Product OrderId={Oid}></Product>
                </ScrollView>
              </SafeAreaView>
            </View>
          </Modal>
          <View style={style.pushbottom} />
        </>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = theme =>
  StyleSheet.create({
    push: {
      top: 0,
    },
    pushbottom: {
      marginBottom: 80,
    },
    right: {
      textAlign: theme.typography.textAlign.TEXT_ALIGN_RIGHT,
    },
    center: {
      textAlign: theme.typography.textAlign.TEXT_ALIGN_CENTER,
    },
    fixToText: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    container: {
      flex: 1,
      justifyContent: 'space-between',
      backgroundColor: '#fff',
      padding: 20,
      margin: 1,
    },
    middle: {
      flex: 1,
      backgroundColor: 'beige',
      borderWidth: 5,
    },
    text: {
      color: theme.colors.TEXT,
      fontSize: theme.typography.size.M,
      letterSpacing: theme.typography.letterSpacing.S,
      textAlign: 'justify',
      //padding: 20,
      // backgroundColor: theme.colors.BACKGROUND,
    },
    shadowProp: {
      shadowColor: '#171717',
      shadowOffset: {width: 2, height: 4},
      shadowOpacity: 0.2,
      shadowRadius: 3,
      elevation: 1,
    },
    ordertatus: {
      fontSize: theme.typography.size.S,
      backgroundColor: theme.colors.INPROGRESS,
      padding: 5,
      color: theme.colors.WHITE,
      width: '20%',
      borderRadius: 4,
      textAlign:'center'
    },
    orderdate: {
      fontSize: theme.typography.size.XS,
      color: theme.colors.TEXT_LIGHT,
      padding: 5,
      width: '80%',
      textAlign: theme.typography.textAlign.TEXT_ALIGN_RIGHT,
    },
    title: {
      top: 15,
      fontSize: theme.typography.size.S,
      fontWeight: theme.typography.fontWeights.W_500,
      width: '100%',
      color: theme.colors.TEXT_GREY,
      // borderWidth:2,
      // borderColor:"#222",
      //backgroundColor: theme.colors.INPROGRESS,
      textAlign: theme.typography.textAlign.TEXT_LEFT,
    },
    orderdetail: {
      top: 15,
      fontSize: theme.typography.size.S,
      fontWeight: theme.typography.fontWeights.W_500,
      width: '100%',
      color: theme.colors.TEXT_DARK,
      //backgroundColor: theme.colors.INPROGRESS,
      textAlign: theme.typography.textAlign.LEFT,
    },
    separator: {
      top: 25,
      borderWidth: 2,
      borderColor: theme.colors.BACKGROUND_GREY,
      width: '100%',
      color: theme.colors.BACKGROUND_GREY,
    },
    button: {
      width: '50%',
      top: 45,
      backgroundColor: theme.colors.INPROGRESS,
      padding: 5,
      color: theme.colors.WHITE,
      margin: 1,
    },
    buttontext: {
      color: theme.colors.WHITE,
      fontSize: theme.typography.size.M,
      textAlign: theme.typography.textAlign.TEXT_ALIGN_CENTER,
    },
    buttonaccept: {
      backgroundColor: theme.colors.COMPLETE,
    },
    buttonreject: {backgroundColor: theme.colors.CANCEL},
    modal_close: {
      position: 'absolute',
      top: -60,
      zIndex: 99999,
      width: 100,
      height: 30,
      left: '40%',
      color: '#fff',
    },
  });
