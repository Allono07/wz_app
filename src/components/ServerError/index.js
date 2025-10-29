import React from 'react';
import { Text, StyleSheet, ImageBackground } from 'react-native';
import { BG_DOG_CAT } from '../../assets/images';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';

class ServerErrorComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ImageBackground
        source={BG_DOG_CAT}
        style={style.imgBg}
        imageStyle={{ opacity: 0.2 }}
      >
        <Text numberOfLines={0} style={style.title}>
          Server is currently undergoing maintenance.
        </Text>
        <Text numberOfLines={0} style={style.desc}>
          Please try again later.
        </Text>
        <Text numberOfLines={0} style={style.help}>
          Need help: support@whizkerz.com
        </Text>
      </ImageBackground>
    );
  }
}

const style = StyleSheet.create({
  imgBg: {
    flex: 1,
    backgroundColor: colours.black,
    justifyContent: 'center',
  },
  title: {
    color: colours.white,
    fontSize: 22,
    marginBottom: 40,
    fontFamily: fonts.PoppinsRegular,
    textAlign: 'center',
  },
  desc: {
    textAlign: 'center',
    color: colours.white,
    fontSize: 22,
    marginBottom: 160,
    fontFamily: fonts.PoppinsRegular,
  },
  help: {
    textAlign: 'center',
    color: colours.white,
    fontSize: 12,
    fontFamily: fonts.PoppinsSemiBold,
  },
});

export default ServerErrorComponent;
