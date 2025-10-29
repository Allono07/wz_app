import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  StatusBar,
  Platform,
  Alert,
  ScrollView,
} from 'react-native';
import { Input } from 'react-native-elements';
import { BG_DOG_CAT } from '../../../assets/images';
import colours from '../../../constants/colours';
import styles from '../styles';
import RoundedBtn from '../../common/roundedBtn';
import Icon from 'react-native-vector-icons/FontAwesome';
import { connect } from 'react-redux';
import { loginUser } from '../../../actions/userActions';
import AppLoader from '../../common/appLoader';
import AppHeader from '../../common/header';
import AsyncStorage from '@react-native-async-storage/async-storage';
import fonts from '../../../constants/fonts';
import { getConfigValue } from '../../../constants/appFns';
import { goToHome } from '../../../Navigation';

class LoginComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      email: '',
      pw: '',
      showPw: false,
      agreeTnc: false,
      login: null,
      loginErr: null,
    };
  }

  componentDidMount() {
    StatusBar.setBarStyle('light-content');
    if (Platform.OS === 'android') {
      StatusBar.setTranslucent(true);
    }
    if (__DEV__) {
      this.setState({
        email: 'mobile@whizkerz.com',
        pw: '123123',
        email: 'annamalai.arun007@gmail.com',
        pw: 'Arun@123',
        // email: 'gokul.kuthati@gmail.com',
        // pw: 'updated',
        // email: 'anushkaelsa@gmail.com',
        // pw: 'manchester22',
        agreeTnc: true,
        showPw: true,
      });
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    let { loading, login, loginErr } = prevState;
    const { userReducer } = nextProps;
    if (userReducer.loading != loading) {
      loading = userReducer.loading;
    }
    if (userReducer.login != login) {
      login = userReducer.login;
    }
    if (userReducer.loginErr != loginErr) {
      loginErr = userReducer.loginErr;
    }
    return { loading, login, loginErr };
  }

  componentDidUpdate(prevProps, prevState) {
    let { login, loginErr } = this.state;
    if (login && login != prevState.login) {
      this.saveUserDetails();
    } else if (loginErr && loginErr != prevState.loginErr) {
      Alert.alert('', loginErr);
    }
  }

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

  saveUserDetails = async () => {
    const { login } = this.state;
    await AsyncStorage.setItem('userId', `${login.userId}`);
    await AsyncStorage.setItem('sessionid', login.sessionid);
    goToHome();
  };

  onPressLogin = () => {
    const { email, pw, agreeTnc } = this.state;
    let aPw = pw; //Arun :: Do not trim the password .trim();
    let aEmail = email.trim();
    if (!aEmail || aEmail.length <= 0) {
      Alert.alert('', 'Please enter your email');
    } else if (aPw.length < 6) {
      Alert.alert('', 'Password should contain atleast 6 letters');
    } else if (!agreeTnc) {
      Alert.alert(
        '',
        'Please agree to the terms and conditions by electing the box below in order to proceed',
      );
    } else {
      this.callApi();
    }
  };

  callApi = () => {
    const { email, pw } = this.state;
    this.props.loginUser(email, pw);
  };

  renderEmail() {
    const { email } = this.state;
    return (
      <>
        <Text numberOfLines={0} style={styles.lblEnterPw}>
          Username (Email ID)
        </Text>
        <Input
          value={email}
          onChangeText={(email) => this.setState({ email })}
          inputStyle={{ color: colours.white }}
          inputContainerStyle={styles.inputBorderStyle}
          autoCorrect={false}
        />
      </>
    );
  }

  renderPw() {
    const { pw, showPw } = this.state;
    return (
      <>
        <Text numberOfLines={0} style={styles.lblEnterPw}>
          Password
        </Text>
        <Input
          value={pw}
          secureTextEntry={!showPw}
          onChangeText={(pw) => this.setState({ pw })}
          inputStyle={{ color: colours.white }}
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
        <Text style={style.txtTnc}>
          <Text>I agree to the </Text>
          <Text style={style.tncUrl} onPress={() => this.goToTnC()}>
            Terms of Use{' '}
          </Text>
          <Text>and </Text>
          <Text style={style.tncUrl} onPress={() => this.goToPP()}>
            Privacy Policy{' '}
          </Text>
          <Text>of Whizkerz</Text>
        </Text>
      </View>
    );
  }

  renderBody() {
    return (
      <View style={styles.body}>
        <Text numberOfLines={0} style={styles.title}>
          Login
        </Text>
        {this.renderEmail()}
        {this.renderPw()}
        {this.renderTnC()}
      </View>
    );
  }

  renderForgotPw() {
    return (
      <View style={style.forgotView}>
        <Text style={style.txtForgotPw}>
          <Text
            onPress={() => {
              this.props.navigation.navigate('ResetPw');
            }}
          >
            Forgot Password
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
        <AppLoader loading={this.state.loading} />

        {this.props.route.params?.showBackBtn ? (
          <>
            {Platform.OS === 'android' && <View style={{ height: 50 }} />}
            <AppHeader
              navigation={this.props.navigation}
              iconColor={colours.white}
            />
          </>
        ) : null}
        <View style={styles.topTransparent(0.2)} />
        <ScrollView style={{ paddingTop: Platform.OS === 'ios' ? 60 : 0 }}>
          {this.renderBody()}
          <RoundedBtn
            title="Log In"
            bgColor={colours.teal}
            txtColor={colours.white}
            onPress={() => this.onPressLogin()}
          />
          {this.renderForgotPw()}
        </ScrollView>
      </ImageBackground>
    );
  }
}

const style = StyleSheet.create({
  tncView: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'flex-start',
  },
  forgotView: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'center',
  },
  txtTnc: {
    color: colours.white,
    fontSize: 10,
    marginLeft: 10,
    marginTop: 2,
  },
  tncUrl: {
    textDecorationLine: 'underline',
  },
  txtForgotPw: {
    color: colours.white,
    fontSize: 14,
    fontFamily: fonts.PoppinsSemiBold,
  },
});

export const mapStateToPros = (state) => {
  return {
    userReducer: state.userReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  loginUser: (email, password) => dispatch(loginUser(email, password)),
});

export default connect(mapStateToPros, mapDispatchToPros)(LoginComponent);
