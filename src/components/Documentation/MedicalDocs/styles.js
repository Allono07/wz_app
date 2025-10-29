import { StyleSheet } from 'react-native';
import colours from '../../../constants/colours';
import fonts from '../../../constants/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  imgView: {
    margin: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colours.white,
    borderRadius: 25,
    height: 50,
    width: 50,
    shadowColor: colours.grey,
    shadowOffset: {
      height: 1,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 1,
  },
  closeView: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginLeft: 40,
    marginTop: -40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colours.teal,
  },
  imgClose: (aColor) => ({
    width: 10,
    height: 10,
    tintColor: aColor,
    padding: 4,
  }),
  txtTitle2: (aColor) => ({
    color: aColor,
    textAlign: 'center',
    fontSize: 10,
    fontFamily: fonts.PoppinsRegular,
  }),
  viewEvents: {
    marginTop: 40,
  },
  rowView: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  txtDate: {
    fontSize: 18, // check font size
    color: colours.txtGrey,
    fontFamily: fonts.PoppinsSemiBold,
  },
  txtHeading: {
    fontSize: 18,
    color: colours.txtGrey,
    fontFamily: fonts.PoppinsRegular,
  },
});
export default styles;
