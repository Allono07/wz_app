import React from 'react';
import { View, Text, Image, StyleSheet, Platform } from 'react-native';
import { NO_CATS } from '../../assets/images';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import RoundedBtn from '../common/roundedBtn';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppHeader from '../common/header';

class SelectQsPlaceholderComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  onNext = async () => {
    await AsyncStorage.setItem('isAQOpened', 'true');
    this.props.navigation.navigate('AdoptionQuestionaire', {
      isFirstTimeAndHideEditBtn: true,
    });
  };

  renderImg() {
    return <Image source={NO_CATS} style={style.imgBg} />;
  }

  renderTxt() {
    return (
      <Text style={style.txt}>
        Select questions for the potential adopter of your pet
      </Text>
    );
  }

  render() {
    return (
      <View style={style.container}>
        {Platform.OS === 'android' && <View style={{ height: 50 }} />}
        <AppHeader navigation={this.props.navigation} />
        <View style={style.body}>
          {this.renderImg()}
          {this.renderTxt()}
          <RoundedBtn
            title="Get Started"
            bgColor={colours.teal}
            txtColor={colours.white}
            onPress={() => this.onNext()}
          />
        </View>
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colours.white,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  imgBg: {
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  txt: {
    fontSize: 18,
    fontFamily: fonts.PoppinsRegular,
    color: colours.txtGrey,
    maxWidth: '80%',
    marginTop: 40,
    marginBottom: 50,
  },
});

export default SelectQsPlaceholderComponent;
