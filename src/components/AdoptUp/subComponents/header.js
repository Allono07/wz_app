import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import colours from '../../../constants/colours';
import fonts from '../../../constants/fonts';
import PropTypes from 'prop-types';

const style = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
  },
  heading: {
    color: colours.txtGrey,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  },
  currentStep: (isWhite) => ({
    color: isWhite ? colours.white : colours.txtGrey,
    fontSize: 18,
    marginRight: 10,
  }),
});

const AdoptionHeader = (props) => {
  const { title, iconColor } = props;
  return (
    <SafeAreaView style={style.container}>
      <Icon
        onPress={() => {
          props.navigation.pop();
        }}
        name={'chevron-left'}
        size={18}
        color={iconColor}
        style={{ padding: 10 }}
      />
      <Text style={style.heading}>{title}</Text>
      {!props.hideStep ? (
        <Text style={style.currentStep(props.isWhite)}>{props.step}/5</Text>
      ) : (
        <View />
      )}
    </SafeAreaView>
  );
};

AdoptionHeader.propTypes = {
  title: PropTypes.string,
  iconColor: PropTypes.string,
};

AdoptionHeader.defaultProps = {
  title: '',
  iconColor: colours.teal,
};

export default AdoptionHeader;
