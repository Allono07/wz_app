import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';

class EmptyList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      img: props.img,
      txt: props.txt,
    };
  }

  render() {
    const { img, txt } = this.state;
    return (
      <View style={style.container}>
        <Image source={img} style={style.img} />
        <Text style={style.txt} numberOfLines={0}>
          {txt}
        </Text>
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    width: 40,
    height: 40,
  },
  txt: {
    marginVertical: 40,
    fontSize: 18,
    width: '80%',
    textAlign: 'center',
    color: colours.txtGrey,
    fontFamily: fonts.PoppinsRegular,
  },
});

export default EmptyList;
