import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { PLUS, NO_CATS, NO_DOGS } from '../../assets/images';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import { connect } from 'react-redux';
import { resetCreatePetProfileData } from '../../actions/createPetProfile';

class EmptyManageList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      aImg: props.isReq ? NO_CATS : NO_DOGS,
      aStr: props.isReq
        ? 'You have not started any adoption process yet'
        : 'You have not put any pets up for adoption yet',
      btnTxt: props.isReq ? 'Find a pet' : 'Put your pet up for adoption',
    };
  }

  onPress = () => {
    if (this.props.isReq) {
      this.props.navigation.pop();
    } else {
      const { savedPets } = this.props.savedPetsReducer;
      if (savedPets && savedPets.length > 0) {
        this.props.navigation.navigate('SavedPets', {
          isExistingPetForAdoptionFlow: true,
        });
      } else {
        const { useradoptionflag } = this.props.homeReducer;
        if (useradoptionflag) {
          this.props.resetCreatePetProfileData();
          setTimeout(() => {
            this.props.navigation.navigate('StepOne');
          }, 300);
        } else {
          this.props.navigation.navigate('AdoptUpSteps');
        }
      }
    }
  };

  render() {
    const { aImg, aStr, btnTxt } = this.state;
    return (
      <View style={style.container}>
        <Image source={aImg} style={style.img} />
        <Text style={style.txt} numberOfLines={0}>
          {aStr}
        </Text>
        <TouchableOpacity style={style.btn} onPress={() => this.onPress()}>
          <View style={style.plusIcon}>
            <Image source={PLUS} style={style.plusImg} />
          </View>
          <Text style={style.txtFind}>{btnTxt}</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 70,
  },
  img: {
    width: 260,
    height: 260,
    borderRadius: 130,
    marginTop: -100,
  },
  txt: {
    marginVertical: 40,
    fontSize: 18,
    textAlign: 'center',
    color: colours.txtGrey,
    fontFamily: fonts.PoppinsRegular,
  },
  txtFind: {
    fontSize: 16,
    color: colours.teal,
  },
  btn: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  plusIcon: {
    height: 30,
    width: 30,
    borderRadius: 15,
    backgroundColor: colours.teal,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusImg: {
    height: 16,
    width: 16,
    tintColor: colours.white,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};
export const mapDispatchToPros = (dispatch) => ({
  resetCreatePetProfileData: () => dispatch(resetCreatePetProfileData()),
});

export default connect(mapStateToPros, mapDispatchToPros)(EmptyManageList);
