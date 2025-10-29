import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import colours from '../../../../constants/colours';
import { PET_PLACEHOLDER } from '../../../../assets/images';
import { openPicker } from '@baronha/react-native-multiple-image-picker';
import { connect } from 'react-redux';
import { setImg } from '../../../../actions/createPetProfile';
import FastImage from 'react-native-fast-image';

class PetImage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      img: props.cppReducer.img ? props.cppReducer.img : null,
    };
  }

  onPicker = async () => {
    try {
      const response = await openPicker({
        selectedAssets: this.state.img,
        singleSelectedMode: true,
        isExportThumbnail: true,
        usedCameraButton: true,
        selectedColor: colours.teal,
        mediaType: 'image',
        isPreview: false,
      });
      this.setState({ img: response.path }, () => {
        this.props.setImg(this.state.img);
      });
    } catch (e) {
      console.log(e.code, e.message);
    }
  };

  onDelete = (value) => {
    const data = images.filter(
      (item) =>
        item?.localIdentifier &&
        item?.localIdentifier !== value?.localIdentifier
    );
    setImages(data);
  };

  render() {
    let aImg = PET_PLACEHOLDER;
    const { img } = this.state;
    if (img) {
      aImg = { uri: img };
    }
    return (
      <View style={style.container}>
        <TouchableOpacity onPress={() => this.onPicker()}>
          <FastImage source={aImg} style={style.imgBg} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => this.onPicker()} style={style.icon}>
          <Icon name={'pencil'} size={16} color={colours.teal} />
        </TouchableOpacity>
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  imgBg: {
    marginTop: 40,
    flex: 1,
    width: 160,
    height: 160,
    borderRadius: 80,
    alignSelf: 'center',
  },
  icon: {
    backgroundColor: colours.white,
    height: 30,
    width: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -40,
    marginTop: 50,
  },
});

export const mapStateToPros = (state) => {
  return {
    cppReducer: state.cppReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  setImg: (imgPath) => dispatch(setImg(imgPath)),
});

export default connect(mapStateToPros, mapDispatchToPros)(PetImage);
