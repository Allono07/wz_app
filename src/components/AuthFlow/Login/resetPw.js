import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import { Input } from 'react-native-elements';
import { BG_DOG_CAT } from '../../../assets/images';
import colours from '../../../constants/colours';
import styles from '../styles';
import RoundedBtn from '../../common/roundedBtn';
import { connect } from 'react-redux';
import { resetPw } from '../../../actions/userActions';
import AppLoader from '../../common/appLoader';
import AppHeader from '../../common/header';
import AppKeyboardView from '../../common/appKeyboardView';

class ResetPwComponent extends React.Component {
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
    if (__DEV__) {
      this.setState({
        email: 'mobile@whizkerz.com',
      });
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
      this.onResetSuccess();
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

  onPressSend = () => {
    const { email } = this.state;
    let aEmail = email.trim();
    if (!aEmail || aEmail.length <= 0) {
      Alert.alert('', 'Please enter your email');
    } else {
      this.callApi();
    }
  };

  callApi = () => {
    const { email } = this.state;
    this.props.resetPw(email);
  };

  renderEmail() {
    const { email } = this.state;
    return (
      <>
        <Text numberOfLines={0} style={[styles.lblEmail, { marginTop: 50 }]}>
          Enter your email
        </Text>
        <Input
          value={email}
          onChangeText={(email) => this.setState({ email })}
          inputStyle={{ color: colours.white }}
          inputContainerStyle={styles.inputBorderStyle}
        />
        <Text numberOfLines={0} style={styles.desc(16)}>
          We will be sending you a link to reset your password to the email you
          have shared above.
        </Text>
      </>
    );
  }

  renderBody() {
    return (
      <View style={styles.body}>
        <Text numberOfLines={0} style={styles.title}>
          Reset Password
        </Text>
        {this.renderEmail()}
      </View>
    );
  }

  renderAndroidView() {
    return (
      <ScrollView style={{ marginTop: 50 }}>
        <AppHeader
          navigation={this.props.navigation}
          iconColor={colours.white}
        />
        {this.renderBody()}
        <View style={{ height: 100 }} />
        <RoundedBtn
          title="Send"
          bgColor={colours.teal}
          txtColor={colours.white}
          onPress={() => this.onPressSend()}
        />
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
        {Platform.OS === 'android' ? (
          this.renderAndroidView()
        ) : (
          <>
            <AppKeyboardView>
              <AppHeader
                navigation={this.props.navigation}
                iconColor={colours.white}
              />
              <View style={styles.topTransparent(0.2)} />
              {this.renderBody()}
            </AppKeyboardView>
            <RoundedBtn
              title="Send"
              bgColor={colours.teal}
              txtColor={colours.white}
              onPress={() => this.onPressSend()}
            />
          </>
        )}
      </ImageBackground>
    );
  }
}

export const mapStateToPros = (state) => {
  return {
    userReducer: state.userReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  resetPw: (email) => dispatch(resetPw(email)),
});

export default connect(mapStateToPros, mapDispatchToPros)(ResetPwComponent);
