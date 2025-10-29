import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  StatusBar,
  Platform,
} from 'react-native';
import { BG_DOG_CAT } from '../../assets/images';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import PropTypes from 'prop-types';
import RoundedBtn from '../common/roundedBtn';
import { goToHome } from '../../Navigation';

class TitleDescComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  onNext = () => {
    goToHome();
  };

  renderTitle() {
    const { params } = this.props.route;
    return (
      <View style={style.body}>
        <Text numberOfLines={0} style={style.title}>
          {params.title}
        </Text>
      </View>
    );
  }

  renderDesc() {
    const { params } = this.props.route;
    return (
      <View style={style.body}>
        <Text numberOfLines={0} style={style.desc}>
          {params.desc}
        </Text>
      </View>
    );
  }

  render() {
    StatusBar.setBarStyle('light-content');
    return (
      <ImageBackground
        source={BG_DOG_CAT}
        style={style.imgBg}
        imageStyle={{ opacity: 0.2 }}
      >
        {this.renderTitle()}
        {this.renderDesc()}
        <RoundedBtn
          title="Got it!"
          bgColor={colours.teal}
          txtColor={colours.white}
          onPress={() => this.onNext()}
        />
      </ImageBackground>
    );
  }

  componentWillUnmount() {
    StatusBar.setBarStyle('dark-content');
  }
}

const style = StyleSheet.create({
  body: {
    marginLeft: 30,
  },
  title: {
    color: colours.white,
    fontSize: 30,
    fontFamily: fonts.PoppinsSemiBold,
    marginTop: 200,
    marginBottom: 20,
  },
  desc: {
    color: colours.white,
    fontSize: 22,
    fontFamily: fonts.PoppinsRegular,
    width: '90%',
    marginBottom: Platform.OS === 'android' ? '80%' : '100%',
  },
  imgBg: {
    width: '100%',
    height: '100%',
    backgroundColor: colours.black,
  },
});

TitleDescComponent.propTypes = {
  title: PropTypes.string,
  desc: PropTypes.string,
};

TitleDescComponent.defaultProps = {
  title: '',
  desc: '',
};

export default TitleDescComponent;
