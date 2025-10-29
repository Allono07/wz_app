import React from 'react';
import { TouchableOpacity, Image, StyleSheet } from 'react-native';
import colours from '../../../constants/colours';
import { PLUS } from '../../../assets/images';

class AddBtn extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  render() {
    return (
      <TouchableOpacity
        style={style.contianer}
        onPress={() => this.props.onPress()}
      >
        <Image source={PLUS} style={style.plusImg} />
      </TouchableOpacity>
    );
  }
}

const style = StyleSheet.create({
  contianer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colours.white,
    borderRadius: 20,
    height: 40,
    width: 40,

    shadowColor: colours.grey,
    shadowOffset: {
      height: 1,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 1,
  },
  plusImg: {
    height: 16,
    width: 16,
    tintColor: colours.teal,
  },
});

export default AddBtn;
