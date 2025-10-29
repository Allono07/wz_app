import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import RoundedBtn from '../common/roundedBtn';
import { PET_PLACEHOLDER } from '../../assets/images';
import { StackActions } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import { goToHome } from '../../Navigation';

class FinalSuccessComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  onNext() {
    goToHome();
  }

  render() {
    const { params } = this.props.route;
    let aImg = PET_PLACEHOLDER;
    if (params.imgUrl) {
      aImg = { uri: params.imgUrl };
    }
    return (
      <View style={style.container}>
        <View style={style.centerView}>
          <FastImage source={aImg} style={style.img} />
          <Text style={style.txtBold}>
            Thank you for adopting {params.petName}!
          </Text>
          <Text style={style.txt}>
            All of {params.petName}'s medical details have been transferred to
            you (if applicable).
          </Text>
          <Text style={style.txt}>
            We wish you and {params.petName} all the very best
          </Text>
          <RoundedBtn
            title="Got it!"
            bgColor={colours.tabTeal}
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerView: {
    width: '70%',
    minHeight: 200,
    borderRadius: 20,
    backgroundColor: colours.lightTeal,
    alignItems: 'center',
  },
  img: {
    marginTop: -70,
    height: 140,
    width: 140,
    borderRadius: 70,
  },
  txtBold: {
    color: colours.white,
    maxWidth: '80%',
    marginTop: 20,
    marginBottom: 20,
    fontSize: 12,
    fontFamily: fonts.PoppinsSemiBold,
  },
  txt: {
    color: colours.white,
    maxWidth: '80%',
    marginVertical: 10,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  },
});

export default FinalSuccessComponent;
