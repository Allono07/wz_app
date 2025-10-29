import { StyleSheet } from 'react-native';
import colours from '../../../constants/colours';
import fonts from '../../../constants/fonts';

const style = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
    marginLeft: 10,
  },
  heading: {
    color: colours.teal,
    fontSize: 14,
  },
  container: {
    flex: 1,
  },
  title: {
    color: colours.txtGrey,
    fontSize: 22,
    fontFamily: fonts.PoppinsSemiBold,
    paddingHorizontal: 20,
  },
  titleWOPadding: {
    color: colours.txtGrey,
    fontSize: 22,
    fontFamily: fonts.PoppinsSemiBold,
  },
  txtQs: {
    color: colours.txtGrey,
    marginTop: 40,
    fontSize: 18,
    fontFamily: fonts.PoppinsMedium,
  },
  input: {
    marginBottom: 20,
    color: colours.teal,
    borderBottomWidth: 1,
    borderBottomColor: colours.teal,
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.fFamilyFormValue,
  },
  multiInput: {
    marginTop: 20,
    padding: 20,
    paddingTop: 20,
    borderBottomColor: colours.transparent,
    backgroundColor: colours.txtBgTeal2,
    borderBottomWidth: 1,
    height: 150,
    width: '100%',
    borderRadius: 20,
    color: colours.teal,
    fontSize: 16,
    fontFamily: fonts.PoppinsRegular,
  },
  txtValue: {
    color: colours.teal,
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.fFamilyFormValue,
    textDecorationLine: 'underline',
  },
  rowView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 10,
  },
  optionsTitle: {
    color: colours.teal,
    marginLeft: 10,
    marginRight: 50,
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.fFamilyFormValue,
  },
  imgRadio: {
    width: 20,
    height: 20,
    tintColor: colours.teal,
  },
  emptyView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyViewTxt: {
    maxWidth: '80%',
    color: colours.txtGrey,
    fontSize: 16,
    fontFamily: fonts.PoppinsRegular,
  },
});

export default style;
