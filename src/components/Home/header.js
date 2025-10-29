import React from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import colours from '../../constants/colours';
import { Menu } from 'react-native-paper';
import {
  CHAT,
  CHAT_DOT,
  MENU,
  MENU_MANAGE,
  MENU_PET_PROFILE,
  MENU_Q,
} from '../../assets/images';
import { connect } from 'react-redux';
import fonts from '../../constants/fonts';
import AsyncStorage from '@react-native-async-storage/async-storage';

const width = Dimensions.get('screen').width;

class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isMenuVisible: false,
      useradoptionflag: props.useradoptionflag,
      unseenCount: props.unseenCount,
    };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    let { useradoptionflag, unseenCount } = prevState;
    if (nextProps.useradoptionflag != useradoptionflag) {
      useradoptionflag = nextProps.useradoptionflag;
    }
    if (nextProps.unseenCount != unseenCount) {
      unseenCount = nextProps.unseenCount;
    }
    return { useradoptionflag, unseenCount };
  }

  goToAdoptUp = () => {
    this.setState({ isMenuVisible: false }, async () => {
      this.props.onMenuToggle(false);
      if (this.state.useradoptionflag) {
        this.props.navigation.navigate('ManageAdoptions');
      } else {
        this.props.navigation.navigate('StartAdoption');
      }
    });
  };

  goToQs = async () => {
    let isAQOpened = await AsyncStorage.getItem('isAQOpened');
    if (isAQOpened) {
      this.props.navigation.navigate('AdoptionQuestionaire');
    } else {
      this.props.navigation.navigate('SelectQsPlaceholder');
    }
  };

  renderLocation() {
    return (
      <View style={style.viewLocation}>
        <Icon
          onPress={() => {}}
          name={'map-marker'}
          size={20}
          color={colours.emperor}
        />
        <Text style={style.txtLocation}>Bangalore</Text>
      </View>
    );
  }

  renderLeadingIcon(src) {
    return <Image source={src} style={style.menuIcon} />;
  }

  renderRightView() {
    const { isMenuVisible, unseenCount } = this.state;
    return (
      <View style={style.viewRight}>
        <TouchableOpacity
          onPress={() => this.props.navigation.navigate('NotifTab')}
          style={style.iconCircle}
        >
          <Image source={unseenCount ? CHAT_DOT : CHAT} style={style.img} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            this.setState({ isMenuVisible: true }, () => {
              this.props.onMenuToggle(true);
            })
          }
          style={style.iconCircle}
        >
          <Image source={MENU} style={style.img} />
        </TouchableOpacity>
        <Menu
          visible={isMenuVisible}
          onDismiss={() =>
            this.setState({ isMenuVisible: false }, () => {
              this.props.onMenuToggle(false);
            })
          }
          anchor={{ x: width, y: 60 }}
          contentStyle={{ borderRadius: 10, backgroundColor: colours.white }}
          style={{ marginTop: 40, marginLeft: -40 }}
        >
          <Menu.Item
            titleStyle={style.titleStyle}
            leadingIcon={() => this.renderLeadingIcon(MENU_MANAGE)}
            onPress={() => this.goToAdoptUp()}
            title="Manage adoptions"
          />
          <Menu.Item
            titleStyle={style.titleStyle}
            leadingIcon={() => this.renderLeadingIcon(MENU_Q)}
            onPress={() => {
              this.setState({ isMenuVisible: false }, () => {
                this.props.onMenuToggle(false);
                this.goToQs();
              });
            }}
            title="Adoption Questionaire"
          />
          <Menu.Item
            titleStyle={style.titleStyle}
            leadingIcon={() => this.renderLeadingIcon(MENU_PET_PROFILE)}
            onPress={() => {
              this.setState({ isMenuVisible: false }, () => {
                this.props.onMenuToggle(false);
                this.props.navigation.navigate('SavedPets', {
                  isOnlyCreatePetFlow: true,
                });
              });
            }}
            title="Pet Profile"
          />
        </Menu>
      </View>
    );
  }

  render() {
    return (
      <View style={style.container}>
        {this.renderLocation()}
        {this.renderRightView()}
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 10,
    backgroundColor: colours.headerBg,
    paddingHorizontal: 20,
    height: 50,
    borderRadius: 30,
    alignItems: 'center',
  },
  viewLocation: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 16,
  },
  txtLocation: {
    marginLeft: 10,
    color: colours.emperor,
    fontSize: 16, // check font size\
    height: 40,
  },
  viewRight: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconCircle: {
    marginTop: 4,
    marginLeft: 10,
    height: 30,
    width: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colours.white,
  },
  img: {
    height: 16,
    width: 16,
    tintColor: colours.emperor,
  },
  titleStyle: {
    color: colours.txtGrey,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
    marginLeft: -10,
    marginTop: -4,
  },
  menuIcon: {
    height: 20,
    width: 20,
    tintColor: colours.teal,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({});

export default connect(mapStateToPros, mapDispatchToPros)(Header);
