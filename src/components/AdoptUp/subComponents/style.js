import { StyleSheet } from 'react-native';
import colours from '../../../constants/colours';
import fonts from '../../../constants/fonts';

const style = StyleSheet.create({
  subTitle: {
    marginTop: 40,
    color: colours.txtGrey,
    fontSize: 18,
    fontFamily: fonts.PoppinsMedium,
  },
  inputStyle: {
    marginTop: 20,
    fontSize: 18,
    fontFamily: fonts.PoppinsRegular,
    color: colours.teal,
  },
  inputView: {
    marginTop: 20,
    padding: 20,
    paddingTop: 10,
    borderBottomWidth: 1,
    height: 100,
    borderRadius: 20,
    fontSize: 16,
    fontFamily: fonts.PoppinsRegular,
    color: colours.teal,
    borderBottomColor: colours.transparent,
    backgroundColor: colours.txtBgTeal2,
  },
});

export default style;
