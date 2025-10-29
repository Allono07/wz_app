import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colours from '../../constants/colours';
import AppHeader from '../common/header';
import Notifications from '../../containers/NotifTab/notifications';
import ChatList from '../../containers/NotifTab/chatList';
import fonts from '../../constants/fonts';
import { SafeAreaView } from 'react-native-safe-area-context';

class NotifTabComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedTab: 0,
    };
  }

  renderTabs() {
    const { selectedTab } = this.state;
    return (
      <View style={style.rowView}>
        <TouchableOpacity
          style={style.tab(selectedTab === 0)}
          onPress={() => this.setState({ selectedTab: 0 })}
        >
          <Text style={style.tabTxt(selectedTab === 0)}>Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={style.tab(selectedTab === 1)}
          onPress={() => this.setState({ selectedTab: 1 })}
        >
          <Text style={style.tabTxt(selectedTab === 1)}>Notifications</Text>
        </TouchableOpacity>
      </View>
    );
  }

  render() {
    return (
      <SafeAreaView style={style.container}>
        <AppHeader navigation={this.props.navigation} />
        {this.renderTabs()}
        {this.state.selectedTab === 0 ? (
          <ChatList
            navigation={this.props.navigation}
            route={this.props.route}
          />
        ) : (
          <Notifications
            navigation={this.props.navigation}
            route={this.props.route}
          />
        )}
      </SafeAreaView>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colours.white,
  },
  rowView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingLeft: 20,
    marginBottom: 20,
  },
  tab: (isSelected) => ({
    backgroundColor: isSelected ? colours.teal : colours.transparent,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  }),
  tabTxt: (isSelected) => ({
    color: isSelected ? colours.white : colours.black,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: fonts.PoppinsRegular,
  }),
});

export default NotifTabComponent;
