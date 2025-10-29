import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Alert,
  Platform,
} from 'react-native';
import { BG_DOG_CAT } from '../../../assets/images';
import colours from '../../../constants/colours';
import styles from '../styles';
import { connect } from 'react-redux';
import { resetPw } from '../../../actions/userActions';
import AppLoader from '../../common/appLoader';
import AppHeader from '../../common/header';

class ResetOnWayComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      loading: false,
      resetPw: null,
      resetPwErr: null,
    };
  }

  componentDidMount() {
    const { params } = this.props.route;
    if (params && params.email) {
      this.setState({ email: params.email });
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    let { loading, resetPw, resetPwErr } = prevState;
    const { userReducer } = nextProps;
    if (userReducer.loading != loading) {
      loading = userReducer.loading;
    }
    if (userReducer.resetPw != resetPw) {
      resetPw = userReducer.resetPw;
    }
    if (userReducer.resetPwErr != resetPwErr) {
      resetPwErr = userReducer.resetPwErr;
    }
    return { loading, resetPw, resetPwErr };
  }

  componentDidUpdate(prevProps, prevState) {
    let { resetPw, resetPwErr } = this.state;
    if (resetPw && resetPw != prevState.resetPw) {
      Alert.alert('', resetPw.response);
    } else if (resetPwErr && resetPwErr != prevState.resetPwErr) {
      Alert.alert('', resetPwErr);
    }
  }

  onResetSuccess() {
    const { email } = this.state;
    let aEmail = email.trim();
    this.props.navigation.navigate('ResetOnWay', {
      email: aEmail,
    });
  }

  onPressResend() {
    this.props.resetPw(this.state.email);
  }

  renderDesc() {
    return (
      <View style={styles.body}>
        <Text numberOfLines={0} style={styles.title}>
          Hold On Tight! Your Email Is On Its Way
        </Text>
      </View>
    );
  }

  renderResend() {
    return (
      <View style={style.resendView}>
        <Text
          style={style.txtHave}
          onPress={() => {
            this.onPressResend();
          }}
        >
          Haven't received the email{' '}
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
        <AppLoader loading={this.state.loading} />
        {Platform.OS === 'android' && <View style={{ height: 50 }} />}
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
});

export const mapStateToPros = (state) => {
  return {
    userReducer: state.userReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  resetPw: (email) => dispatch(resetPw(email)),
});

export default connect(mapStateToPros, mapDispatchToPros)(ResetOnWayComponent);
