import React from 'react';
import {
  View,
  ImageBackground,
  Image,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { LOGO_TEXT_WHITE } from '../../assets/images';
import RoundedBtn from '../common/roundedBtn';
import colours from '../../constants/colours';
import { getConfigValue } from '../../constants/appFns';
import { USE_NEW_ONBOARDING } from '../../constants/featureFlags';

class InitialComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      bgImg: null,
      retryCount: 0,
    };
  }

  componentDidMount() {
    StatusBar.setBarStyle('light-content');
    this.loadBackgroundImage();
  }

  loadBackgroundImage = () => {
    try {
      const bgImg = getConfigValue(12);
      console.log('Background image URL:', bgImg);

      if (bgImg) {
        this.setState({ bgImg });
      } else if (this.state.retryCount < 3) {
        // Retry after 1 second if config is not yet loaded
        setTimeout(() => {
          this.setState(
            prevState => ({ retryCount: prevState.retryCount + 1 }),
            () => this.loadBackgroundImage()
          );
        }, 1000);
      }
    } catch (error) {
      console.warn('Failed to load background image:', error);
    }
  }

  onPressGetStarted = () => {
    // Feature flag to switch between old and new onboarding
    if (USE_NEW_ONBOARDING) {
      console.log('Navigating to new OnboardingScreen');
      this.props.navigation.navigate('OnboardingScreen');
    } else {
      console.log('Navigating to old IntroScreen');
      this.props.navigation.navigate('IntroScreen');
    }
    // this.props.navigation.navigate('NearlyThere');
  };

  onPressLogin = () => {
    this.props.navigation.navigate('Login', { showBackBtn: true });
  };

  renderFooter() {
    return (
      <View style={style.footer}>
        <RoundedBtn
          title="Get Started"
          bgColor={colours.teal}
          txtColor={colours.white}
          onPress={() => this.onPressGetStarted()}
          marginBottom={10}
        />
        <RoundedBtn
          title="Log In"
          bgColor={colours.tabTeal}
          borderColor={colours.transparent}
          txtColor={colours.white}
          onPress={() => this.onPressLogin()}
        />
      </View>
    );
  }

  render() {
    const { bgImg } = this.state;

    return (
      <ImageBackground
        source={bgImg ? { uri: bgImg } : null}
        style={[style.imgBg, !bgImg && { backgroundColor: colours.bgTintColor }]}
        imageStyle={{ opacity: 0.2, resizeMode: 'cover' }}
      >
        <View style={style.topTransparent}>
          <Image source={LOGO_TEXT_WHITE} style={style.logo} />
        </View>
        {this.renderFooter()}
      </ImageBackground>
    );
  }
}

const style = StyleSheet.create({
  imgBg: {
    width: '100%',
    height: '100%',
    flex: 1,
    backgroundColor: colours.bgTintColor,
  },
  topTransparent: {
    flex: 0.75,
    justifyContent: 'center',
  },
  footer: {
    flex: 0.25,
  },
  logo: {
    width: 300,
    height: 100,
    alignSelf: 'center',
    marginTop: 100,
  },
});

export default InitialComponent;
