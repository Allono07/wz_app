import React from 'react';
import {
  View,
  Image,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import colours from '../../../constants/colours';
import Dots from 'react-native-dots-pagination';
import { CLOSE } from '../../../assets/images';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';

const screenWidth = Dimensions.get('screen').width;

class ImgItem extends React.Component {
  constructor(props) {
    super(props);
  }

  renderDots() {
    const { index, length } = this.props;
    if (length === 1) return null;
    return (
      <Dots
        length={length}
        active={index}
        activeColor={colours.white}
        passiveColor={colours.white}
        activeDotHeight={8}
        activeDotWidth={8}
        passiveDotWidth={6}
        passiveDotHeight={6}
      />
    );
  }

  renderBtns() {
    const { index, length } = this.props;
    return (
      <View style={style.rowView}>
        {length > 1 ? (
          <TouchableOpacity
            style={style.editBtns}
            onPress={() => this.props.onDeleteImg(index)}
          >
            <Image style={style.editIcon} source={CLOSE} />
          </TouchableOpacity>
        ) : null}
      </View>
    );
  }

  render() {
    const { item, imgHeight, hideDelete, onPress } = this.props;
    return (
      <TouchableWithoutFeedback
        style={style.container(imgHeight)}
        onPress={() => onPress(item)}
      >
        <View>
          <FastImage
            style={style.img(imgHeight)}
            source={{ uri: item }}
            resizeMode={FastImage.resizeMode.cover}
            children={hideDelete ? null : this.renderBtns()}
          />
          <View style={style.footer}>{this.renderDots()}</View>
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

const style = StyleSheet.create({
  container: (imgHeight) => ({
    height: imgHeight,
  }),
  img: (imgHeight) => ({
    height: imgHeight,
    width: screenWidth - 40,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: colours.grey,
  }),
  rowView: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginRight: 15,
  },
  editBtns: {
    width: 30,
    height: 30,
    backgroundColor: colours.white,
    borderRadius: 15,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    marginRight: 10,
  },
  editIcon: {
    width: 14,
    height: 14,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
});

ImgItem.propTypes = {
  imgHeight: PropTypes.number,
  hideDelete: PropTypes.bool,
  onPress: PropTypes.func,
};

ImgItem.defaultProps = {
  imgHeight: 400,
  hideDelete: false,
  onPress: () => {},
};

export default ImgItem;
