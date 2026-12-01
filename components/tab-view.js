import * as React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  StatusBar,
  Alert,
} from 'react-native';
import {TabView, SceneMap, TabBar} from 'react-native-tab-view';
import InProgress from '../screens/inprogress_order';
import Complete from '../screens/complete_order';
import Cancel from '../screens/cancel_order';
import useTheme from '../theme/useTheme';
import useThemedStyles from '../theme/useThemedStyles';

const FirstRoute = () => (
  <View style={[styles.scene, {backgroundColor: '#ff4081'}]} />
);

const SecondRoute = () => (
  <View style={[styles.scene, {backgroundColor: '#673ab7'}]} />
);

const renderTabBar = props => (
    <TabBar
    {...props}
    renderLabel={({route, color}) => (
      <Text style={{color: '#fff', margin: 8}}>{route.title}</Text>
    )}
    indicatorStyle={{backgroundColor: '#751119'}}
    style={{backgroundColor: '#dc3545'}}
  />
);

// This is our placeholder component for the tabs
// This will be rendered when a tab isn't loaded yet
// You could also customize it to render different content depending on the route
const LazyPlaceholder = ({route}) => (
  <View style={styles.scene}>
    <Text>Loading {route.title}…</Text>
  </View>
);

export default class TabViewExample extends React.Component {
  state = {
    index: 0,
    routes: [
      {key: 'pending', title: 'Pending'},
      {key: 'complete', title: 'Complete'},
      {key: 'cancel', title: 'Cancel'},
    ],
  };

  _handleIndexChange = index => this.setState({index});

  _renderLazyPlaceholder = ({route}) => <LazyPlaceholder route={route} />;

  render() {
    return (
      <TabView
        lazy
        navigationState={this.state}
        renderScene={SceneMap({
          pending: InProgress,
          complete: Complete,
          cancel: Cancel,
        })}
        renderTabBar={renderTabBar}
        renderLazyPlaceholder={this._renderLazyPlaceholder}
        onIndexChange={this._handleIndexChange}
        initialLayout={{width: Dimensions.get('window').width}}
        style={styles.container}
      />
    );
  }
}

const styles = StyleSheet.create({
  container: {
    // marginTop: StatusBar.currentHeight,
    //backgroundColor: '#222',
  },
  scene: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    color: 'yellow',
  },
  tabBar: {
    backgroundColor: '#333',
    borderBottomWidth: 81,
    borderColor: '#222',
  },
  indicatorStyle: {
    backgroundColor: '#000',
    padding: 1.5,
    marginBottom: 82,
    color: '#333',
  },
});
