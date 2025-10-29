import React from 'react';
import {
  View,
  ImageBackground,
  Text,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import RoundedBtn from '../common/roundedBtn';
import colours from '../../constants/colours';
import { BG_DOG_CAT } from '../../assets/images';
import fonts from '../../constants/fonts';
import { StackActions } from '@react-navigation/native';
import AppHeader from '../common/header';

class IntroScreenComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.refSlider = null;
  }

  componentDidMount() {
    StatusBar.setBarStyle('light-content');
  }

  onDone = () => {
    this.props.navigation.navigate('GetName');
  };

  renderStep1() {
    return (
      <View style={style.body}>
        <Text style={style.title}>Your Furever Community</Text>
        <Text style={style.txtDesc}>
          Get ready for an exciting journey of love, joy and making a positive
          impact on the lives of furry friends. Let's find your perfect pet
          companion together.
        </Text>
      </View>
    );
  }

  renderStep2() {
    return (
      <View style={style.body}>
        <Text style={style.title}>Endless Love Through Adoptions</Text>
        <Text style={style.txtDesc}>
          Explore a diverse range of adorable pets waiting for their forever
          homes. Adopt and be a hero, giving them a second chance at happiness
          or find the perfect, loving family for your pet.
        </Text>
      </View>
    );
  }

  renderStep3() {
    return (
      <View style={style.body}>
        <Text style={style.title}>Digital Health Documentation</Text>
        <Text style={style.txtDesc}>
          Ensure your pet's well-being with easy health tracking. From
          vaccinations to regular check-ups, we've got you covered. Join
          Whizkerz now.
        </Text>
      </View>
    );
  }

  renderDoneButton() {
    return (
      <RoundedBtn
        title="Join"
        bgColor={colours.teal}
        txtColor={colours.white}
        onPress={() => this.onDone()}
      />
    );
  }

  render() {
    return (
      <ImageBackground
        source={BG_DOG_CAT}
        style={style.imgBg}
        imageStyle={{ opacity: 0.2 }}
      >
        {Platform.OS === 'android' && <View style={{ height: 20 }} />}
        <AppHeader
          navigation={this.props.navigation}
          iconColor={colours.white}
        />
        <AppIntroSlider
          ref={(component) => {
            this.refSlider = component;
          }}
          renderItem={({ item, index }) => {
            if (index == 0) {
              return this.renderStep1();
            } else if (index == 1) {
              return this.renderStep2();
            } else {
              return this.renderStep3();
            }
          }}
          data={[1, 2, 3]}
          bottomButton
          renderNextButton={() => this.renderDoneButton()}
          renderDoneButton={() => this.renderDoneButton()}
          onDone={() => this.onDone()}
        />
      </ImageBackground>
    );
  }
}

const style = StyleSheet.create({
  imgBg: {
    flex: 1,
    backgroundColor: colours.bgTintColor,

    justifyContent: 'center',
  },
  body: {
    height: '90%',
    marginHorizontal: 10,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  txtHeader: {
    color: colours.white,
  },
  title: {
    color: colours.white,
    marginBottom: 40,
    fontSize: 30,
    fontFamily: fonts.PoppinsSemiBold,
  },
  txtDesc: {
    color: colours.white,
    marginBottom: 40,
    lineHeight: 30,
    fontSize: 22,
    fontFamily: fonts.PoppinsRegular,
  },
  txtDescBold: {
    color: colours.white,
    fontSize: 22,
    fontFamily: fonts.PoppinsSemiBold,
    lineHeight: 30,
  },
});

export default IntroScreenComponent;
