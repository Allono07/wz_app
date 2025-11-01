import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { StackActions } from '@react-navigation/native';
import { connect } from 'react-redux';
import { getBaseUrl } from '../../actions/gitActions';
import { getBaseConfig } from '../../actions/splashAction';
import AsyncStorage from '@react-native-async-storage/async-storage';
import OnboardingService from '../../utils/onboardingService';
import colours from '../../constants/colours';
import { LOGO_TEXT_TEAL } from '../../assets/images';
import { goToHome } from '../../Navigation';

class SplashScreenComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      baseUrl: null,
      baseConfig: null,
    };
  }

  async componentDidMount() {
    console.log('SplashScreen mounted');
    // Check if we already have a baseUrl
    const existingUrl = await AsyncStorage.getItem('baseUrl');
    console.log('Existing baseUrl:', existingUrl);

    if (__DEV__) {
      // this.props.getBaseUrl();
      this.setProdUrl();
    } else {
      this.setProdUrl();
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { gitReducer, splashReducer } = nextProps;
    let { baseUrl, baseConfig } = prevState;
    if (gitReducer.gitResponse && gitReducer.gitResponse != baseUrl) {
      baseUrl = gitReducer.gitResponse;
    }
    if (splashReducer.baseConfig && splashReducer.baseConfig != baseConfig) {
      baseConfig = splashReducer.baseConfig;
    }
    return { baseUrl, baseConfig };
  }

  componentDidUpdate(prevProps, prevState) {
    let { baseUrl, baseConfig } = this.state;
    console.log('componentDidUpdate - Current State:', {
      baseUrl,
      baseConfig,
      prevBaseUrl: prevState.baseUrl,
      prevBaseConfig: prevState.baseConfig,
      reducerState: this.props.splashReducer
    });

    if (baseUrl != prevState.baseUrl) {
      console.log('baseUrl changed, calling getConfigs');
      this.getConfigs();
    }
    if (baseConfig != prevState.baseConfig) {
      console.log('baseConfig changed, calling onNavigate');
      this.onNavigate();
    }
  }

  setProdUrl = async () => {
    console.log('Setting prod URL...');
    // Replace the URL below with your ngrok URL (including the trailing slash)
    await AsyncStorage.setItem('baseUrl', 'https://icily-shoeless-deidra.ngrok-free.dev');
    console.log('Base URL set, getting configs...');
    this.getConfigs();
  };

  getConfigs = () => {
    console.log('Calling getBaseConfig...');
    this.props.getBaseConfig();
  };

  onNavigate = async () => {
    console.log('Starting navigation...');
    let userId = await AsyncStorage.getItem('userId');
    let hasSeenOnboarding = await OnboardingService.hasCompletedOnboarding();
    console.log('UserId from storage:', userId);
    console.log('HasSeenOnboarding from storage:', hasSeenOnboarding);

    if (userId) {
      console.log('Navigating to Home');
      goToHome();
    } else if (!hasSeenOnboarding) {
      console.log('Navigating to Onboarding screen');
      this.props.navigation.dispatch(StackActions.replace('OnboardingScreen'));
    } else {
      console.log('Navigating to Initial screen');
      // this.props.navigation.dispatch(StackActions.replace('NearlyThere'));
      this.props.navigation.dispatch(StackActions.replace('Initial'));
    }
  };

  render() {
    return (
      <View style={styles.container}>
        <Image source={LOGO_TEXT_TEAL} style={styles.img} />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colours.white,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  img: {
    width: '70%',
    height: 160,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
});

const mapStateToPros = (aReducer) => {
  return aReducer;
};

const mapDispatchToPros = (dispatch) => ({
  getBaseUrl: () => dispatch(getBaseUrl()),
  getBaseConfig: () => dispatch(getBaseConfig()),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros,
)(SplashScreenComponent);
