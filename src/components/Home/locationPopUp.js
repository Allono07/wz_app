import React from 'react';
import { Modal, View, Text } from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import RoundedBtn from '../common/roundedBtn';

const LocationPopUp = ({ visible, onSubmit }) => {
  return (
    <Modal visible={visible} animationType="fade" transparent={true}>
      <View style={style.modalContainer}>
        <View style={style.modalContent}>
          <Text style={style.message} numberOfLines={0}>
            Great news, Bangalore pet lovers! Whizkerz is here to bring joy to
            your furry friends! {'\n'}
            As of now, our services are exclusively available only in Bangalore.
            We're working hard to expand to other cities soon!
            {'\n'}
            {'\n'}
            Stay tuned and make the most of our app in Bangalore
          </Text>
          <View
            style={{
              alignSelf: 'flex-end',
              justifyContent: 'flex-end',
            }}
          >
            <RoundedBtn
              title="Ok"
              bgColor={colours.tabTeal}
              txtColor={colours.white}
              borderColor={colours.teal}
              onPress={onSubmit}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const style = {
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalContent: {
    backgroundColor: colours.teal,
    borderRadius: 10,
    paddingTop: 30,
    paddingHorizontal: 30,
  },

  message: {
    fontSize: 14,
    fontFamily: fonts.PoppinsRegular,
    marginBottom: 16,
    color: colours.white,
    lineHeight: 30,
    textAlign: 'left',
    maxWidth: '80%',
  },
  closeButton: {
    backgroundColor: colours.teal,
    borderRadius: 10,
    padding: 8,
  },
  closeButtonText: {
    color: colours.white,
    fontWeight: 'bold',
    fontSize: fonts.fSizeFormLabel,
    fontWeight: fonts.fFamilyFormLabel,
  },
};

export default LocationPopUp;
