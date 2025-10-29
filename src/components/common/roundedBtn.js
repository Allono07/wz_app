import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';

class RoundedBtn extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const {
      bgColor,
      btnHeight,
      txtColor,
      title,
      onPress,
      borderColor,
      fontSize,
      marginBottom,
    } = this.props;
    return (
      <TouchableOpacity
        style={style.container(bgColor, btnHeight, borderColor, marginBottom)}
        onPress={() => onPress()}
      >
        <Text style={style.title(txtColor, fontSize)}>{title}</Text>
      </TouchableOpacity>
    );
  }
}

const style = StyleSheet.create({
  container: (bgColor, btnHeight, borderColor, marginBottom) => ({
    backgroundColor: bgColor,
    borderColor: borderColor,
    borderWidth: 2,
    borderRadius: 25,
    overflow: 'hidden',
    height: btnHeight,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: marginBottom,
  }),
  title: (txtColor, fontSize) => ({
    color: txtColor,
    fontSize: fontSize,
    fontFamily: fonts.PoppinsRegular,
    paddingHorizontal: 30,
  }),
});

RoundedBtn.propTypes = {
  title: PropTypes.string,
  bgColor: PropTypes.string,
  borderColor: PropTypes.string,
  btnHeight: PropTypes.number,
  fontSize: PropTypes.number,
  txtColor: PropTypes.string,
  onPress: PropTypes.func,
  marginBottom: PropTypes.number,
};

RoundedBtn.defaultProps = {
  title: '',
  bgColor: colours.teal,
  borderColor: colours.teal,
  btnHeight: 50,
  fontSize: 18,
  txtColor: colours.white,
  onPress: () => {},
  marginBottom: 20,
};

export default RoundedBtn;
