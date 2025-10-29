import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  KeyboardAvoidingView,
  ScrollView,
  Alert,
  Animated,
} from 'react-native';
import { connect } from 'react-redux';
import fonts from '../../constants/fonts';
import { Input } from 'react-native-elements';
import colours from '../../constants/colours';
import RoundedBtn from '../common/roundedBtn';
import AppLoader from '../common/appLoader';
import AppHeader from '../common/header';
import { BG_DOG_CAT } from '../../assets/images';
import Icon from 'react-native-vector-icons/FontAwesome';
import { updatePassword } from '../../actions/userActions';
import AsyncStorage from '@react-native-async-storage/async-storage';

class UpdatePasswordComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      pw: '',
      newPw: '',
      confirmPw: '',
      showPw: false,
      updatePw: null,
      updatePwErr: null,
    };
    this.shakeValue = new Animated.Value(0);
  }

  componentDidMount() {
    if (__DEV__) {
      this.setState({
        pw: 'Arun@123',
        newPw: '123123',
        confirmPw: '123123',
        showPw: true,
      });
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { userReducer } = nextProps;
    let { loading, updatePw, updatePwErr } = prevState;
    if (userReducer.loading != loading) {
      loading = userReducer.loading;
    }
    if (userReducer.updatePw != updatePw) {
      updatePw = userReducer.updatePw;
    }
    if (userReducer.updatePwErr != updatePwErr) {
      updatePwErr = userReducer.updatePwErr;
    }
    return { loading, updatePw, updatePwErr };
  }

  componentDidUpdate(prevProps, prevState) {
    let { updatePw, updatePwErr } = this.state;
    if (updatePw != prevState.updatePw) {
      this.props.navigation.navigate('TitleDesc', {
        title: 'Changes Saved',
        desc: updatePw,
      });
    } else if (updatePwErr && updatePwErr != prevState.updatePwErr) {
      Alert.alert('', updatePwErr);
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

  onSave = () => {
    const { pw, newPw, confirmPw } = this.state;
    var hasNumber = /\d/;
    if (newPw.length < 6) {
      this.startShakeAnimation();
      Alert.alert('', 'Password should contain atleast 6 letters');
    } else if (!hasNumber.test(newPw)) {
      this.startShakeAnimation();
      Alert.alert('', 'Password should contain atleast 1 number');
    } else if (newPw !== confirmPw) {
      Alert.alert('', 'Passwords do not match');
    } else {
      this.props.updatePassword(pw, newPw);
    }
  };

  renderHeading() {
    return (
      <View style={style.body}>
        <Text numberOfLines={0} style={style.heading}>
          Update Password
        </Text>
      </View>
    );
  }

  renderTitle(title) {
    return (
      <View style={style.body}>
        <Text numberOfLines={0} style={style.title}>
          {title}
        </Text>
      </View>
    );
  }

  renderDesc() {
    const shakeAnimationStyle = {
      transform: [{ translateX: this.shakeValue }],
    };
    return (
      <View style={style.body}>
        <Animated.View style={shakeAnimationStyle}>
          <Text numberOfLines={0} style={style.desc}>
            Password should have a minimum of six characters including at least
            one number
          </Text>
        </Animated.View>
      </View>
    );
  }

  renderPw() {
    const { pw, showPw } = this.state;
    return (
      <>
        <Input
          value={pw}
          secureTextEntry={!showPw}
          onChangeText={(pw) => this.setState({ pw })}
          inputStyle={{ color: colours.white }}
          inputContainerStyle={style.inputBorderStyle}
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

  renderNewPw() {
    const { newPw, showPw } = this.state;
    return (
      <>
        <Input
          value={newPw}
          secureTextEntry={!showPw}
          onChangeText={(newPw) => this.setState({ newPw })}
          inputStyle={{ color: colours.white }}
          inputContainerStyle={style.inputBorderStyle}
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

  renderConfirmPw() {
    const { confirmPw, showPw } = this.state;
    return (
      <>
        <Input
          value={confirmPw}
          secureTextEntry={!showPw}
          onChangeText={(confirmPw) => this.setState({ confirmPw })}
          inputStyle={{ color: colours.white }}
          inputContainerStyle={[style.inputBorderStyle, { marginBottom: 50 }]}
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

  render() {
    return (
      <ImageBackground
        source={BG_DOG_CAT}
        style={style.imgBg(0.8)}
        imageStyle={{ opacity: 0.2 }}
      >
        <AppLoader loading={this.state.loading} />
        <AppHeader
          navigation={this.props.navigation}
          iconColor={colours.white}
        />
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : null}
          enabled
          keyboardVerticalOffset={Platform.select({ ios: 20, android: 500 })}
        >
          <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
            {this.renderHeading('Current Password')}
            {this.renderTitle('Current Password')}
            {this.renderPw()}
            {this.renderDesc()}
            {this.renderTitle('New Password')}
            {this.renderNewPw()}
            {this.renderTitle('Confirm Password')}
            {this.renderConfirmPw()}
            <RoundedBtn
              title="SAVE"
              bgColor={colours.teal}
              txtColor={colours.white}
              onPress={() => this.onSave()}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </ImageBackground>
    );
  }
}

const style = StyleSheet.create({
  body: {
    marginHorizontal: 30,
  },
  heading: {
    color: colours.white,
    fontSize: 28, // check font size
    marginBottom: 50,
    fontFamily: fonts.PoppinsBold,
  },
  title: {
    color: colours.white,
    fontSize: 24, // check font size
    marginBottom: 20,
    fontFamily: fonts.PoppinsBold,
  },
  desc: {
    color: colours.white,
    fontSize: 18,
    marginBottom: 20,
    fontFamily: fonts.PoppinsRegular,
    width: '90%',
  },
  imgBg: (opacity) => ({
    width: '100%',
    height: '100%',
    flex: 1,
    backgroundColor: opacity === 1 ? colours.transparent : colours.black,
    opacity: 1,
  }),
  topTransparent: (value) => ({
    flex: value,
    marginTop: 50,
  }),
  inputBorderStyle: {
    padding: 10,
    marginHorizontal: 20,
    fontSize: 20,
    height: 60,
    color: colours.white,
    fontWeight: 'bold',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: colours.white,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  updatePassword: (oldPw, newPw) => dispatch(updatePassword(oldPw, newPw)),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(UpdatePasswordComponent);
