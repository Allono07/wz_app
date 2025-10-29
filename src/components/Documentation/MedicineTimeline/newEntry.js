import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Image } from 'react-native';
import colours from '../../../constants/colours';
import fonts from '../../../constants/fonts';
import { PLUS } from '../../../assets/images';

const NewEntryButton = ({ navigation, onlyBtn, petId }) => {
  return (
    <>
      {!onlyBtn ? (
        <Text style={style.title}>You have not added any details yet</Text>
      ) : null}
      <TouchableOpacity
        style={style.button}
        onPress={() => navigation.navigate('EventSelection', { petId: petId })}
      >
        <Text style={style.text}>New Entry</Text>
        <Image style={style.plusIcon} source={PLUS} />
      </TouchableOpacity>
    </>
  );
};

const style = StyleSheet.create({
  button: {
    flexDirection: 'row',
    backgroundColor: colours.txtBgTeal,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    maxWidth: 150,
  },
  title: {
    marginHorizontal: 10,
    fontSize: 22,
    fontFamily: fonts.PoppinsMedium,
    color: colours.txtTeal,
    textAlign: 'center',
    marginTop: 200,
    marginBottom: 20,
  },
  text: {
    marginHorizontal: 10,
    fontSize: 14,
    fontFamily: fonts.PoppinsRegular,
    color: colours.white,
  },
  plusIcon: {
    width: 14,
    height: 14,
    tintColor: colours.white,
  },
});

export default NewEntryButton;
