import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { CALENDER } from '../../../assets/images';

const AdoptImg = (props) => {
  return <Image source={CALENDER} style={style.img} />;
};

const style = StyleSheet.create({
  img: {
    marginTop: 40,
    width: '100%',
    height: 200,
    alignSelf: 'center',
  },
});

export default AdoptImg;
