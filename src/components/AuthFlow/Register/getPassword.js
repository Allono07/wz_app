import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Alert,
  Animated,
  ScrollView,
  Platform,
} from 'react-native';
import { Input } from 'react-native-elements';
import { BG_DOG_CAT } from '../../../assets/images';
import colours from '../../../constants/colours';
import ArrowBtn from '../../common/arrowBtn';
import styles from '../styles';
import Icon from 'react-native-vector-icons/FontAwesome';
import { connect } from 'react-redux';
import { registerUser } from '../../../actions/userActions';
import { getConfigValue } from '../../../constants/appFns';
import AppHeader from '../../common/header';
import AppKeyboardView from '../../common/appKeyboardView';
import AppLoader from '../../common/appLoader';

class GetPasswordComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      name: '',
      pw: '',
      confirmPw: '',
      showPw: false,
      agreeTnc: false,
      loading: false,
      registerSuccess: null,
      registerErr: null,
    };
    this.shakeValue = new Animated.Value(0);
  }

  componentDidMount() {
    if (__DEV__) {
      this.setState({
        pw: 'Arun@123',
        confirmPw: 'Arun@123',
        agreeTnc: true,
        showPw: true,
      });
    }
    const { params } = this.props.route;
    if (params && params.name && params.email) {
      this.setState({ name: params.name, email: params.email });
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    let { loading, registerSuccess, registerErr } = prevState;
    const { userReducer } = nextProps;
    if (userReducer.loading != loading) {
      loading = userReducer.loading;
    }
    if (userReducer.registerSuccess != registerSuccess) {
      registerSuccess = userReducer.registerSuccess;
    }
    if (userReducer.registerErr != registerErr) {
      registerErr = userReducer.registerErr;
    }
    return { loading, registerSuccess, registerErr };
  }

  componentDidUpdate(prevProps, prevState) {
    let { registerSuccess, registerErr } = this.state;
    if (registerSuccess && registerSuccess != prevState.registerSuccess) {
      this.onRegisterSuccess();
    } else if (registerErr && registerErr != prevState.registerErr) {
      Alert.alert('', registerErr);
    }
  }

  startShakeAnimation = () => {
    Animated.sequence([
      Animated.timing(this.shakeValue, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(this.shakeValue, {
        toValue: -10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(this.shakeValue, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(this.shakeValue, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(this.shakeValue, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(this.shakeValue, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  onRegisterSuccess = () => {
    this.props.navigation.navigate('NearlyThere');
  };

  goToTnC = () => {
    let aUrl = getConfigValue('TERMS_OF_SERVICE');
    this.props.navigation.navigate('WebScreen', {
      url: aUrl,
    });
  };

  goToPP = () => {
    let aUrl = getConfigValue('PRIVACY_POLICY');
    this.props.navigation.navigate('WebScreen', {
      url: aUrl,
    });
  };

  onNext = () => {
    const { pw, confirmPw, agreeTnc } = this.state;
    let aPw = pw; //Arun :: Do not trim the password .trim();
    var hasNumber = /\d/;
    if (aPw.length < 6) {
      Alert.alert('', 'Password should contain atleast 6 letters');
      this.startShakeAnimation();
    } else if (!hasNumber.test(aPw)) {
      Alert.alert('', 'Password should contain atleast 1 number');
      this.startShakeAnimation();
    } else if (pw !== confirmPw) {
      Alert.alert('', 'Passwords do not match');
    } else if (!agreeTnc) {
      Alert.alert(
        '',
        'Please agree to the terms and conditions by electing the box below in order to proceed',
      );
    } else {
      this.callApi();
      // this.props.navigation.navigate('NearlyThere', {
      //   name: name,
      //   email: email,
      //   password: aPw,
      // });
    }
  };

  callApi = () => {
    const { email, name, pw } = this.state;
    this.props.registerUser(name, email, pw);
  };

  renderTnC() {
    const { agreeTnc } = this.state;
    return (
      <View style={style.tncView}>
        <Icon
          onPress={() => {
            this.setState({ agreeTnc: !agreeTnc });
          }}
          name={agreeTnc ? 'check-square' : 'square'}
          size={20}
          color={colours.white}
        />
        <Text style={style.txtTnc} numberOfLines={2}>
          <Text>By creating an account, you agree to our </Text>
          <Text style={style.tncUrl} onPress={() => this.goToTnC()}>
            terms of service{' '}
          </Text>
          <Text>and </Text>
          <Text style={style.tncUrl} onPress={() => this.goToPP()}>
            privacy policy
          </Text>
        </Text>
      </View>
    );
  }

  renderPw() {
    const { pw, showPw } = this.state;
    const shakeAnimationStyle = {
      transform: [{ translateX: this.shakeValue }],
    };
    return (
      <>
        <Text numberOfLines={0} style={styles.lblEnterPw}>
          Enter your password
        </Text>
        <Input
          value={pw}
          secureTextEntry={!showPw}
          onChangeText={(pw) => this.setState({ pw })}
          inputStyle={{ color: colours.white, fontSize: 22 }}
          inputContainerStyle={styles.inputBorderStyle}
          rightIcon={
            <Icon
              onPress={() => {
                this.setState({ showPw: !showPw });
              }}
              name={showPw ? 'eye' : 'eye-slash'}
              size={20}
              color={colours.white}
            />
          }
        />
        <Animated.View style={shakeAnimationStyle}>
          <Text numberOfLines={0} style={styles.desc(16)}>
            Password should have a minimum of six characters including atleast
            one number.
          </Text>
        </Animated.View>
      </>
    );
  }

  renderConfirmPw() {
    const { confirmPw, showPw } = this.state;
    return (
      <>
        <Text numberOfLines={0} style={styles.lblEnterPw}>
          Confirm your password
        </Text>
        <Input
          value={confirmPw}
          secureTextEntry={!showPw}
          onChangeText={(confirmPw) => this.setState({ confirmPw })}
          inputStyle={{ color: colours.white, fontSize: 22 }}
          inputContainerStyle={styles.inputBorderStyle}
          rightIcon={
            <Icon
              onPress={() => {
                this.setState({ showPw: !showPw });
              }}
              name={showPw ? 'eye' : 'eye-slash'}
              size={20}
              color={colours.white}
            />
          }
        />
      </>
    );
  }

  renderBody() {
    return (
      <ScrollView style={styles.body} bounces={false}>
        <Text numberOfLines={0} style={styles.title}>
          Account Creation
        </Text>
        {this.renderPw()}
        {this.renderConfirmPw()}
        {this.renderTnC()}
      </ScrollView>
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
        {Platform.OS === 'android' && <View style={{ height: 20 }} />}
        <AppKeyboardView iosPadding={0} androidPadding={0}>
          <AppHeader
            navigation={this.props.navigation}
            iconColor={colours.white}
          />
          {/* <View style={styles.topTransparent(0.05)} /> */}
          {this.renderBody()}
        </AppKeyboardView>
        <ArrowBtn
          bgColor={colours.teal}
          onPress={() => this.onNext()}
          hideShadow
        />
      </ImageBackground>
    );
  }
}

const style = StyleSheet.create({
  tncView: {
    flexDirection: 'row',
  },
  txtTnc: {
    color: colours.white,
    fontSize: 10,
    marginLeft: 10,
    marginTop: 2,
    maxWidth: '90%',
  },
  tncUrl: {
    textDecorationLine: 'underline',
  },
});

export const mapStateToPros = (state) => {
  return {
    userReducer: state.userReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  registerUser: (userName, email, password) =>
    dispatch(registerUser(userName, email, password)),
});

export default connect(mapStateToPros, mapDispatchToPros)(GetPasswordComponent);
