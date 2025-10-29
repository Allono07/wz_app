import { StyleSheet, Dimensions } from 'react-native';
import colours from '../../../constants/colours';
import fonts from '../../../constants/fonts';

const screenWidth = Dimensions.get('screen').width;

const style = StyleSheet.create({
  container: {
    marginTop: 40,
  },
  rowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  optionsView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  title: {
    color: colours.txtGrey,
    width: screenWidth - 120,
    fontSize: 18,
    fontFamily: fonts.PoppinsRegular,
  },
  txtOptions: {
    color: colours.txtGrey,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  },
  img: {
    height: 24,
    width: 24,
    tintColor: colours.teal,
    marginRight: 10,
  },
  btnSkip: {
    alignSelf: 'flex-end',
  },
  txtSkip: {
    fontWeight: '500',
    marginRight: 10,
    fontSize: 18, // check font size
    color: colours.teal,
  },
});

export default style;
