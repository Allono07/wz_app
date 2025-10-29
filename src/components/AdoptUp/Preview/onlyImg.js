import React from 'react';
import {
  View,
  Image,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import colours from '../../../constants/colours';
import Dots from 'react-native-dots-pagination';
import { CLOSE, PLUS } from '../../../assets/images';
import PropTypes from 'prop-types';

const screenWidth = Dimensions.get('screen').width;

class OnlyImg extends React.Component {
  constructor(props) {
    super(props);
  }

  renderBtns() {
    const { index, length } = this.props;
    return (
      <View style={style.rowView}>
        {length < 3 ? (
          <TouchableOpacity
            style={style.editBtns}
            onPress={() => this.props.onAddImg()}
          >
            <Image style={style.editIcon} source={PLUS} />
          </TouchableOpacity>
        ) : null}
        <TouchableOpacity
          style={style.editBtns}
          onPress={() => this.props.onDeleteImg(index)}
        >
          <Image style={style.editIcon} source={CLOSE} />
        </TouchableOpacity>
      </View>
    );
  }

  renderDots() {
    const { index, length } = this.props;
    if (length === 1) return null;
    return (
      <View style={style.footer}>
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
      </View>
    );
  }

  render() {
    const { item, imgHeight, hideDelete } = this.props;
    return (
      <View style={style.container(imgHeight)}>
        <ImageBackground
          style={style.img(imgHeight)}
          source={{ uri: item.path ? item.path : item }} // Arun :: sometimes this is opened from local path and sometimes from api response.
        >
          {hideDelete ? null : this.renderBtns()}
          {this.renderDots()}
        </ImageBackground>
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: (imgHeight) => ({
    height: imgHeight + 10,
    // backgroundColor: colours.white,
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

OnlyImg.propTypes = {
  imgHeight: PropTypes.number,
  hideDelete: PropTypes.bool,
};

OnlyImg.defaultProps = {
  imgHeight: 600,
  hideDelete: false,
};

export default OnlyImg;
