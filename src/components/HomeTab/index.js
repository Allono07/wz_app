import React from 'react';
import {
  AnimatedTabBarNavigator,
  TabElementDisplayOptions,
} from 'react-native-animated-nav-tab-bar';
import Home from '../../containers/Home';
import { Image, StyleSheet, View } from 'react-native';
import { TAB_HOME, TAB_DOC } from '../../assets/images';
import colours from '../../constants/colours';
import Icon from 'react-native-vector-icons/FontAwesome';
import Documentation from '../../containers/Documentation';
import ProfileDummy from '../../containers/Profile/profileDummy';
import Friends from '../../containers/Friends';
import { connect } from 'react-redux';

const Tabs = AnimatedTabBarNavigator();

class HomeTabComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() { }

  renderImg(focused, img) {
    return (
      <View style={style.iconView(focused)}>
        <Image source={img} style={style.img(focused)} />
      </View>
    );
  }

  renderUserImg(focused) {
    // const userImg = this.props?.userReducer?.userObj?.profimageurl;
    // if (userImg) {
    //   return (
    //     <View style={style.iconView(focused)}>
    //       <Image source={{ uri: userImg }} style={style.userImg} />
    //     </View>
    //   );
    // }
    return (
      <View style={style.iconView(focused)}>
        <Icon
          name={'user'}
          size={20}
          color={focused ? colours.tabTeal : colours.white}
        />
      </View>
    );
  }

  render() {
    return (
      <Tabs.Navigator
        tabBarOptions={{
          activeBackgroundColor: colours.transparent,
          tabStyle: {
            backgroundColor: colours.tabTeal,
            width: '80%',
            height: 60,
            alignSelf: 'center',
          },
        }}
        appearance={{
          shadow: true,
          floating: true,
          whenActiveShow: TabElementDisplayOptions.ICON_ONLY,
          whenInactiveShow: TabElementDisplayOptions.ICON_ONLY,
        }}
      >
        <Tabs.Screen
          name="H"
          component={Home}
          options={{
            tabBarIcon: ({ focused }) => this.renderImg(focused, TAB_HOME),
          }}
        />
        <Tabs.Screen
          name="D"
          enabled={false}
          component={Documentation}
          options={{
            tabBarIcon: ({ focused }) => this.renderImg(focused, TAB_DOC),
          }}
        />
        <Tabs.Screen
          name="F"
          component={Friends}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={style.iconView(focused)}>
                <Icon
                  name={'users'}
                  size={20}
                  color={focused ? colours.tabTeal : colours.white}
                />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="P"
          component={ProfileDummy}
          onPress={() => { }}
          options={{
            tabBarIcon: ({ focused }) => this.renderUserImg(focused),
          }}
        />
      </Tabs.Navigator>
    );
  }
}

const style = StyleSheet.create({
  iconView: (isFocussed) => ({
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: isFocussed ? colours.white : colours.transparent,
    justifyContent: 'center',
    alignItems: 'center',
  }),
  img: (isFocussed) => ({
    width: 20,
    height: 20,
    tintColor: isFocussed ? colours.tabTeal : colours.white,
  }),
  userImg: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({});

export default connect(mapStateToPros, mapDispatchToPros)(HomeTabComponent);
