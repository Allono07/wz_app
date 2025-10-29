import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import colours from '../../constants/colours';
import Icon from 'react-native-vector-icons/Feather';

class ArrowBtn extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { bgColor, iconColor, onPress, hideShadow } = this.props;
    return (
      <TouchableOpacity
        style={style.container(bgColor, hideShadow)}
        onPress={() => onPress()}
      >
        <Icon name="arrow-right" size={30} color={iconColor} />
      </TouchableOpacity>
    );
  }
}

const style = StyleSheet.create({
  container: (bgColor, hideShadow) => ({
    backgroundColor: bgColor,
    borderRadius: 30,
    height: 60,
    width: 60,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginBottom: 30,
    marginRight: 30,
    shadowColor: hideShadow ? colours.transparent : colours.emperor,
    shadowOffset: {
      height: hideShadow ? 0 : 3,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 1,

    position: 'absolute',
    bottom: 20,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  }),
});

ArrowBtn.propTypes = {
  bgColor: PropTypes.string,
  iconColor: PropTypes.string,
  onPress: PropTypes.func,
  hideShadow: PropTypes.bool,
};

ArrowBtn.defaultProps = {
  hideShadow: false,
  bgColor: colours.teal,
  iconColor: colours.white,
  onPress: () => {},
};

export default ArrowBtn;
