import React from 'react';
import {
  View,
  Image,
  Dimensions,
  Alert,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { FlatListSlider } from 'react-native-flatlist-slider';
import OnlyImg from './onlyImg';
import { connect } from 'react-redux';
import {
  setFilterImages,
  setRawImages,
} from '../../../actions/createPetProfile';
import { PET_PLACEHOLDER, PLUS } from '../../../assets/images';
import colours from '../../../constants/colours';
import EventEmitter from 'react-native-eventemitter';

const screenWidth = Dimensions.get('screen').width;
const IMG_HEIGHT = 450;

class ImgSliderBox extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      arrImgs: props.arrImgs ? props.arrImgs : props.cppReducer.arrImgs,
    };
  }

  componentDidMount() {
    let callback = (v) => {
      this.resetImgs();
    };
    EventEmitter.on('updateEditImgs', callback);
  }

  resetImgs = () => {
    this.setState({ arrImgs: [] }, () => {
      this.setState({
        arrImgs: this.props.cppReducer.arrImgs,
      });
    });
  };

  onDeleteImg = (index) => {
    Alert.alert('Delete Image', 'Are you sure you want to remove this image?', [
      {
        text: 'Cancel',
        onPress: () => {},
        style: 'cancel',
      },
      {
        text: 'YES',
        onPress: () => {
          let { arrImgs } = this.state;
          let rawImgs = this.props.cppReducer.arrRawImgs;
          arrImgs.splice(index, 1);
          rawImgs.splice(index, 1);
          this.setState({ arrImgs }, () => {
            this.props.setFilterImages(arrImgs);
            this.props.setRawImages(rawImgs);
          });
        },
      },
    ]);
  };

  onAddImg = () => {
    if (this.props.petId) {
      this.props.navigation.navigate('MultiImg', {
        arrImgs: this.state.arrImgs,
        isEditAdoptPetFlow: true,
        petId: this.props.petId,
      });
    } else {
      const { cppReducer } = this.props;
      const { arrRawImgs } = cppReducer;
      this.props.navigation.navigate('MultiImg', {
        arrImgs: arrRawImgs,
      });
    }
  };

  renderSlider() {
    const { arrImgs } = this.state;
    if (!arrImgs || arrImgs.length <= 0) return null;
    return (
      <FlatListSlider
        data={arrImgs}
        local
        width={screenWidth - 40}
        height={IMG_HEIGHT}
        separatorWidth={20}
        timer={5000}
        component={
          <OnlyImg
            length={arrImgs.length}
            onDeleteImg={(index) => this.onDeleteImg(index)}
            onAddImg={() => this.onAddImg()}
            imgHeight={IMG_HEIGHT}
            navigation={this.props.navigation}
            hideDelete={this.props.hideDelete}
          />
        }
        indicatorActiveWidth={10}
        autoscroll={false}
        indicator={false}
        loop={false}
      />
    );
  }

  renderEmptyImg() {
    return (
      <ImageBackground style={style.img(IMG_HEIGHT)} source={PET_PLACEHOLDER}>
        <TouchableOpacity
          style={style.editBtns}
          onPress={() => this.onAddImg()}
        >
          <Image style={style.editIcon} source={PLUS} />
        </TouchableOpacity>
      </ImageBackground>
    );
  }

  render() {
    const { arrImgs } = this.state;
    return (
      <View>
        {arrImgs.length > 0 ? this.renderSlider() : this.renderEmptyImg()}
      </View>
    );
  }
}

const style = StyleSheet.create({
  img: (imgHeight) => ({
    height: imgHeight,
    width: screenWidth - 40,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: colours.grey,
    alignItems: 'flex-end',
    marginRight: 15,
  }),
  editIcon: {
    width: 14,
    height: 14,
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
});

export const mapStateToPros = (state) => {
  return {
    cppReducer: state.cppReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  setFilterImages: (arrImgs) => dispatch(setFilterImages(arrImgs)),
  setRawImages: (arrImgs) => dispatch(setRawImages(arrImgs)),
});

export default connect(mapStateToPros, mapDispatchToPros)(ImgSliderBox);
