import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import RoundedBtn from '../common/roundedBtn';
import { PET_PLACEHOLDER } from '../../assets/images';
import { StackActions } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import { goToHome } from '../../Navigation';

class NotifiedComponent extends React.Component {
  constructor(props) {
    super(props);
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
          <Text style={style.txt}>
            A final confirmation will be needed by {params.userName} to close
            this adoption. You will be notified once {params.userName} responds.
          </Text>

          <RoundedBtn
            title="Got it!"
            bgColor={colours.tabTeal}
            txtColor={colours.white}
            onPress={() => goToHome()}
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
    minHeight: 300,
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
  txt: {
    color: colours.white,
    width: '80%',
    marginTop: 20,
    marginBottom: 60,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  },
});

export default NotifiedComponent;
