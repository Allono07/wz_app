import { StyleSheet, Dimensions } from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';

const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  txtLabel: {
    marginTop: 30,
    marginRight: 40,
    marginBottom: 10,
    fontSize: 18,
    fontFamily: fonts.PoppinsMedium,
    color: colours.txtGrey,
  },
  txtValue: {
    marginBottom: 10,
    fontSize: 18,
    fontFamily: fonts.PoppinsRegular,
    color: colours.teal,
  },
  txtValueBg: {
    marginBottom: 10,
    fontSize: 18,
    fontFamily: fonts.PoppinsRegular,
    color: colours.teal,
    height: 120,
    borderRadius: 10,
    backgroundColor: colours.txtBgTeal2,
    overflow: 'hidden',
    paddingTop: 10,
    padding: 10,
  },
  txtValueUnderline: {
    marginBottom: 10,
    color: colours.teal,
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.fFamilyFormValue,
    textDecorationLine: 'underline',
  },
  imgView: {
    height: 60,
    width: 60,
    borderRadius: 30,
    backgroundColor: colours.teal,
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    height: 40,
    width: 40,
    tintColor: colours.white,
  },

  //Medical
  stepTwoContainer: {
    flex: 1,
    backgroundColor: colours.teal,
    marginTop: 20,
    padding: 20,
    borderRadius: 20,
    minHeight: 250,
  },
  tabView: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  tabBtn: (showBorder) => ({
    marginRight: 20,
    backgroundColor: showBorder ? colours.lightTeal : colours.transparent,
    borderRadius: 20,
  }),
  tabTxt: {
    color: colours.txtYellow,
    paddingVertical: 10,
    paddingHorizontal: 20,
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.PoppinsSemiBold,
  },
  emptyView: {
    flex: 1,
    minHeight: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },

  //story
  imgBg: {
    width: '100%',
    alignItems: 'flex-end',
    opacity: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  storyInput: {
    marginTop: 20,
    padding: 20,
    borderBottomColor: colours.transparent,
    backgroundColor: colours.transparent,
    borderBottomWidth: 1,
    height: screenHeight * 0.7,
    width: '100%',
    borderRadius: 20,
    color: colours.teal,
    fontFamily: fonts.PoppinsRegular,
    fontSize: 16,
  },
});

export default styles;
