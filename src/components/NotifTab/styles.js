import { StyleSheet } from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    // paddingHorizontal: 10,
    backgroundColor: colours.white,
  },
  notifView: (isRead) => ({
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    backgroundColor: isRead ? colours.white : colours.txtBgTeal2,
  }),
  chatView: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    backgroundColor: colours.white,
    marginLeft: 14,
  },
  rowView: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'center',
  },
  notifImgView: {
    height: 50,
    width: 50,
    borderRadius: 25,
    overflow: 'hidden',
    backgroundColor: colours.teal,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifImg: {
    width: 40,
    height: 40,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
    backgroundColor: colours.grey,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  userName: {
    fontFamily: fonts.PoppinsMedium,
    fontSize: 16,
    color: colours.txtGrey,
  },
  petName: {
    fontFamily: fonts.PoppinsRegular,
    fontSize: 16,
    color: colours.txtGrey,
    opacity: 0.6,
  },
  message: {
    fontFamily: fonts.PoppinsRegular,
    fontSize: 14,
    marginBottom: 5,
    color: colours.black,
    opacity: 0.6,
  },
  heartIcon: {
    height: 12,
    width: 12,
    tintColor: colours.teal,
  },
  line: {
    marginTop: 10,
    height: 1,
    width: '90%',
    backgroundColor: colours.grey,
    alignSelf: 'center',
  },
  notifContainer: {
    maxWidth: '80%',
    justifyContent: 'center',
    // alignItems: 'center',
  },
  txtNotif: {
    fontFamily: fonts.PoppinsRegular,
    fontSize: 14,
    marginBottom: 5,
    color: colours.txtGrey,
    maxWidth: '95%',
  },
  txtDate: {
    fontFamily: fonts.PoppinsRegular,
    fontSize: 10,
    marginBottom: 5,
    color: colours.txtGrey,
  },
  viewDelete: {
    alignSelf: 'flex-end',
    flex: 1,
    width: 80,
    backgroundColor: colours.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txtDelete: {
    color: colours.white,
    fontSize: 16,
    fontFamily: fonts.PoppinsRegular,
  },
});

export default style;
