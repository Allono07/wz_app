import { StyleSheet } from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';

const style = StyleSheet.create({
  imgBg: (opacity) => ({
    width: '100%',
    height: '100%',
    flex: 1,
    backgroundColor: colours.bgTintColor,
  }),
  topTransparent: (value) => ({
    flex: value,
  }),
  body: {
    marginHorizontal: 30,
    flex: 0.7,
  },
  title: {
    color: colours.white,
    fontSize: 30,
    marginBottom: 20,
    fontFamily: fonts.PoppinsSemiBold,
  },
  desc: (fontSize) => ({
    color: colours.white,
    fontSize: fontSize,
    fontFamily: fonts.PoppinsRegular,
    marginBottom: 20,
    lineHeight: 30,
    minHeight: 60,
  }),
  inputStyle: (fontSize) => ({
    marginTop: 20,
    minHeight: 60,
    fontSize: fontSize,
    color: colours.white,
    fontFamily: fonts.PoppinsSemiBold,
  }),
  lblEmail: {
    color: colours.white,
    fontSize: 30,
    fontFamily: fonts.PoppinsSemiBold,
    marginTop: 20,
  },
  lblEnterPw: {
    color: colours.white,
    fontSize: 22,
    fontFamily: fonts.PoppinsSemiBold,
    marginTop: 10,
    minHeight: 60,
  },
  txtForgotPw: {
    color: colours.white,
    fontSize: 24,
    fontWeight: 'bold',
  },
  inputBorderStyle: {
    paddingTop: 10,
    paddingHorizontal: 10,
    marginTop: 20,
    marginLeft: -10,
    fontSize: 20,
    height: 60,
    color: colours.white,
    fontWeight: 'bold',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: colours.white,
  },
});

export default style;
