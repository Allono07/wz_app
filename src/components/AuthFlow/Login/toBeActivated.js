import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Platform,
} from 'react-native';
import { BG_DOG_CAT } from '../../../assets/images';
import colours from '../../../constants/colours';
import styles from '../styles';
import { connect } from 'react-redux';
import { resendLink } from '../../../actions/userActions';
import AppHeader from '../../common/header';

class ToBeActivatedComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
    };
  }

  componentDidMount() {
    const { params } = this.props.route;
    if (params && params.email) {
      this.setState({ email: params.email });
    }
  }

  onPressResend() {
    this.props.resendLink(this.state.email);
  }

  renderDesc() {
    return (
      <View style={styles.body}>
        <Text numberOfLines={0} style={styles.title}>
          Account Needs To Be Activated
        </Text>
        <Text numberOfLines={0} style={[styles.desc(22), { marginTop: 20 }]}>
          Please Check Your Inbox To Activate Your Account
        </Text>
      </View>
    );
  }

  renderResend() {
    return (
      <View style={style.resendView}>
        <Text style={style.txtHave}>
          <Text
            onPress={() => {
              this.onPressResend();
            }}
          >
            Haven't received the email
          </Text>
        </Text>
      </View>
    );
  }

  render() {
    return (
      <ImageBackground
        source={BG_DOG_CAT}
        style={styles.imgBg(0.7)}
        imageStyle={{ opacity: 0.2 }}
      >
        <AppHeader
          navigation={this.props.navigation}
          iconColor={colours.white}
        />
        <View style={styles.topTransparent(0.4)} />
        {this.renderDesc()}
        {this.renderResend()}
      </ImageBackground>
    );
  }
}

const style = StyleSheet.create({
  resendView: {
    marginHorizontal: 10,
    flexDirection: 'row',
    marginBottom: 100,
    justifyContent: 'center',
  },
  txtHave: {
    color: colours.white,
    fontSize: 14,
    marginLeft: 10,
    fontWeight: 'bold',
  },
  txtResend: {
    color: colours.black,
    fontSize: 14,
    marginLeft: 10,
    fontWeight: 'bold',
  },
});

export const mapStateToPros = (state) => {
  return {
    userReducer: state.userReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  resendLink: (email) => dispatch(resendLink(email)),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(ToBeActivatedComponent);
