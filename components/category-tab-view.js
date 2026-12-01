import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import ScrollableTabView from '@itenl/react-native-scrollable-tabview';

export default function CategoryView() {
    return (
        <ScrollableTabView
          ref={rf => (this.scrollableTabView = rf)}
          mappingProps={{
            //fromRootEst: this.state.est,
          }}
          badges={[
            null,
            [
              <View
                style={{
                  position: 'absolute',
                  zIndex: 100,
                  top: 10,
                  right: 0,
                }}
              >
                <Text>new</Text>
              </View>,
              <View
                style={{
                  position: 'absolute',
                  width: 150,
                  height: 50,
                  zIndex: 100,
                  marginTop: 35,
                  right: 0,
                  opacity: 0.6,
                  backgroundColor: 'pink',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text>Three Tips</Text>
              </View>,
            ],
          ]}
          stacks={[
            {
              screen: One,
              sticky: Sticky,
              tabLabel: 'OneTab',
              tabLabelRender: tabLabel => {
                return `--- ${tabLabel} ---`;
              },
              badge: [<Text>one</Text>, <Text>two</Text>],
              toProps: {
                xx: 123,
              },
            }, {
              screen: ({
                layoutHeight,
                refresh,
                scrollTo,
                toTabView,
                initScreen,
                onRefresh,
                onEndReached,
              }) => {
                // The code is required
                initScreen();
                const [datetime, setDatetime] = useState(Date.now());
                useEffect(() => {
                  setInterval(() => {
                    setDatetime(Date.now());
                  }, 1000);
                }, []);
                onRefresh((toggled) => {
                  toggled(true);
                  alert("onRefresh start");
                  setTimeout(() => {
                    toggled(false);
                    alert("onRefresh stop");
                  }, 3000);
                });
                onEndReached(() => {
                  alert("onEndReached");
                });
                return (
                  <View
                    style={{
                      flex: 1,
                      backgroundColor: "#151723",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Text style={{ color: "#ffffff" }}>
                      Test function component {datetime}
                    </Text>
                  </View>
                );
              },
              tabLabel: "TestFunctionComponent",
            }
          ]}
          tabsStyle={{}}
          tabWrapStyle={{}}
          tabInnerStyle={{}}
          tabActiveOpacity={0.6}
          tabStyle={{}}
          textStyle={{}}
          textActiveStyle={{}}
          tabUnderlineStyle={{}}
          firstIndex={0}
          syncToSticky={true}
          onEndReachedThreshold={0.1}
          onBeforeRefresh={(next, toggled) => {
            toggled();
            next();
          }}
          onBeforeEndReached={next => {
            next();
          }}
          onTabviewChanged={(index, tabLabel, isFirst) => {
            alert(index);
          }}
          header={() => {
            return <View style={{ backgroundColor: 'pink', height: 120 }}></View>;
          }}
          oneTabHidden={true}
          enableCachePage={true}
          carouselProps={{}}
          sectionListProps={{}}
          toHeaderOnTab={true}
          toTabsOnTab={true}
          tabsShown={false}
          fixedTabs={false}
          fixedHeader={false}
          useScroll={false}
          fillScreen={true}
        ></ScrollableTabView>
    );
}

const styles = StyleSheet.create({
    container: {
      marginTop: 30,
    },
    icon: {
      width: 300,
      height: 300,
      alignSelf: 'center',
    },
  });
