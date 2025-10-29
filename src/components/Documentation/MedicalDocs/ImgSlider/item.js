import React from 'react';
import {
  TouchableOpacity,
  Image,
  ImageBackground,
  Dimensions,
  StyleSheet,
} from 'react-native';
import colours from '../../../../constants/colours';
import Dots from 'react-native-dots-pagination';
import { CLOSE } from '../../../../assets/images';

const screenWidth = Dimensions.get('screen').width;

const ImgItem = (props) => {
  const { index, length, item, onDeleteImg } = props;
  return (
    <ImageBackground style={style.img} source={{ uri: item }}>
      <TouchableOpacity
        onPress={() => onDeleteImg(index)}
        style={style.rowView}
      >
        <Image style={style.editIcon} source={CLOSE} />
      </TouchableOpacity>
      {length > 1 && (
        <Dots
          length={length}
          active={index}
          activeColor={colours.white}
          passiveColor={colours.white}
          activeDotHeight={8}
          activeDotWidth={8}
          passiveDotWidth={6}
          passiveDotHeight={6}
        />
      )}
    </ImageBackground>
  );
};

const style = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  img: {
    height: 400,
    marginTop: 20,
    width: screenWidth - 40,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: colours.grey,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  rowView: {
    justifyContent: 'center',
    alignSelf: 'flex-end',
    backgroundColor: colours.white,
    padding: 5,
    marginTop: 10,
    marginRight: 15,
    height: 30,
    width: 30,
    borderRadius: 15,
    alignItems: 'center',
  },
  editIcon: {
    width: 14,
    height: 14,
  },
});

export default ImgItem;
