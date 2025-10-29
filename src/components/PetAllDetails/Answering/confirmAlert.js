import React from 'react';
import { Modal, View, Text } from 'react-native';
import colours from '../../../constants/colours';
import fonts from '../../../constants/fonts';
import RoundedBtn from '../../common/roundedBtn';

const ConfirmAlert = ({ visible, onSubmit, onReview, onclose }) => {
  return (
    <Modal visible={visible} animationType="fade" transparent={true}>
      <View style={style.modalContainer} onTouchEnd={onclose}>
        <View style={style.modalContent}>
          <View style={style.headerView}>
            <Text style={style.title}>Alert</Text>
          </View>
          <Text style={style.message} numberOfLines={0}>
            You will no longer be able to edit your responses once you submit
            this application.
          </Text>
          <RoundedBtn
            title="Review Responses"
            bgColor={colours.transparent}
            txtColor={colours.teal}
            borderColor={colours.teal}
            onPress={onReview}
          />
          <RoundedBtn
            title="Submit"
            bgColor={colours.teal}
            txtColor={colours.white}
            borderColor={colours.teal}
            onPress={onSubmit}
          />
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
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: colours.white,
    borderRadius: 10,
    paddingTop: 30,
    paddingHorizontal: 30,
  },
  headerView: {
    borderBottomColor: colours.teal,
    borderBottomWidth: 2,
    marginBottom: 20,
  },
  title: {
    fontSize: fonts.fSizeFormLabel,
    fontFamily: fonts.fFamilyFormLabel,
    fontWeight: 400,
    color: colours.teal,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  message: {
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.fFamilyFormValue,
    marginBottom: 16,
    color: colours.teal,
    textAlign: 'center',
    maxWidth: '70%',
    lineHeight: 30,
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

export default ConfirmAlert;
