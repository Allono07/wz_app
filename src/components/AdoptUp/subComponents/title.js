import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colours from '../../../constants/colours';
import fonts from '../../../constants/fonts';

const style = StyleSheet.create({
  rowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    marginTop: 20,
    fontSize: 22,
    fontFamily: fonts.PoppinsSemiBold,
    color: colours.txtGrey,
  },
  currentStep: {
    fontSize: 20,
    marginTop: 20,
    color: colours.teal,
  },
  txtOptional: {
    fontSize: 14,
    marginTop: 20,
    color: colours.teal,
  },
});

const StepTitle = (props) => {
  const { step, petName, petId } = props;
  const renderOne = () => {
    return (
      <View style={style.rowView}>
        <Text style={style.title} numberOfLines={0}>
          {petId && petName
            ? `${petName}'s Profile`
            : `Let's Create Your Pet's Profile`}
          {/* Let's Create Your Pet's Profile */}
        </Text>
      </View>
    );
  };

  const renderTwo = () => {
    return (
      <View style={style.rowView}>
        <Text style={style.title} numberOfLines={0}>
          <Text style={{ color: colours.txtGrey }}>What is the </Text>
          <Text style={{ color: colours.yetxtGreyllow, fontWeight: 'bold' }}>
            medical {'\n'} status
          </Text>
          <Text style={{ color: colours.teal }}> of Simba?</Text>
        </Text>
        <Text style={style.currentStep}>2/4</Text>
      </View>
    );
  };

  const renderThree = () => {
    return (
      <View>
        <Text style={style.title} numberOfLines={0}>
          What is {petName}'s story?
        </Text>
      </View>
    );
  };

  const renderAdopterOne = () => {
    return (
      <View>
        <Text style={style.title} numberOfLines={0}>
          What would you like to know about the potential adopter?
        </Text>
      </View>
    );
  };

  const renderAdopterTwo = () => {
    return (
      <View>
        <Text style={style.title} numberOfLines={0}>
          What would you like to know about the adopter's home?
        </Text>
      </View>
    );
  };

  const renderAdopterThree = () => {
    return (
      <View>
        <Text style={style.title} numberOfLines={0}>
          What would you like to know about how the adopter plans to manage the
          pet?
        </Text>
      </View>
    );
  };

  if (step === 1) {
    return renderOne();
  } else if (step === 2) {
    return renderTwo();
  } else if (step === 3) {
    return renderThree();
  } else if (step === 11) {
    return renderAdopterOne();
  } else if (step === 12) {
    return renderAdopterTwo();
  } else if (step === 13) {
    return renderAdopterThree();
  }
  return <></>;
};

export default StepTitle;
