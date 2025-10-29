import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import { BG_DOG_CAT, PLUS } from '../../assets/images';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import { resetCreatePetProfileData } from '../../actions/createPetProfile';
import { connect } from 'react-redux';

class DocumentationComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButton);
  }

  handleBackButton = () => {
    return true;
  };

  onAddPet = () => {
    this.props.resetCreatePetProfileData();

    this.props.navigation.navigate('StepOne', { isDocFlow: true });
  };

  renderTitle() {
    return (
      <View style={style.body}>
        <Text numberOfLines={0} style={style.title}>
          Document Your Pet's Medical Details
        </Text>
      </View>
    );
  }

  renderBtn() {
    return (
      <View style={style.btnView}>
        <TouchableOpacity
          style={style.iconPlus}
          onPress={() => this.onAddPet()}
        >
          <Image style={style.editIcon} source={PLUS} />
        </TouchableOpacity>
        <Text style={style.txt} numberOfLines={0}>
          Add your first pet
        </Text>
      </View>
    );
  }

  render() {
    return (
      <ImageBackground
        source={BG_DOG_CAT}
        style={style.imgBg}
        imageStyle={{ opacity: 0.2 }}
      >
        {this.renderTitle()}
        {this.renderBtn()}
      </ImageBackground>
    );
  }

  componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButton);
  }
}

const style = StyleSheet.create({
  body: {
    margin: 30,
  },
  title: {
    color: colours.white,
    fontSize: 30,
    marginBottom: 20,
    fontFamily: fonts.PoppinsSemiBold,
    marginTop: 120,
    marginBottom: 150,
    width: '90%',
  },
  btnView: {
    alignItems: 'center',
  },
  iconPlus: {
    backgroundColor: colours.teal,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 20,
    height: 40,
    width: 40,
  },
  txt: {
    marginTop: 10,
    fontSize: 18,
    textAlign: 'center',
    color: colours.white,
    fontFamily: fonts.PoppinsRegular,
  },
  imgBg: {
    width: '100%',
    height: '100%',
    flex: 1,
    backgroundColor: colours.black,
  },
  editIcon: {
    width: 14,
    height: 14,
    tintColor: colours.white,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  resetCreatePetProfileData: () => dispatch(resetCreatePetProfileData()),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros,
)(DocumentationComponent);
