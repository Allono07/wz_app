import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  StatusBar,
} from 'react-native';
import { BG_DOG_CAT } from '../../assets/images';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import { connect } from 'react-redux';
import {
  createPetForAdoption,
  savePetProfileImg,
  savePetImages,
  editPetForAdoption,
} from '../../actions/speciesActions';
import { resetCreatePetProfileData } from '../../actions/createPetProfile';
import EventEmitter from 'react-native-eventemitter';
import { goToHome } from '../../Navigation';
import ImageResizer from '@bam.tech/react-native-image-resizer';

class AdoptionLoadingComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      createPetSuccess: null,
      createPetErr: null,
      editPetSuccess: null,
      editPetErr: null,
      petProfileImgSuccess: null,
      petProfileImgErr: null,
      petImagesSuccess: null,
      petImagesErr: null,
    };
  }

  componentDidMount() {
    StatusBar.setHidden(true);
    this.checkProfileImg();
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { speciesReducer } = nextProps;
    let {
      createPetSuccess,
      createPetErr,
      petProfileImgSuccess,
      petProfileImgErr,
      petImagesSuccess,
      petImagesErr,
      editPetSuccess,
      editPetErr,
    } = prevState;
    if (speciesReducer.createPetSuccess != createPetSuccess) {
      createPetSuccess = speciesReducer.createPetSuccess;
    }
    if (speciesReducer.createPetErr != createPetErr) {
      createPetErr = speciesReducer.createPetErr;
    }
    if (speciesReducer.editPetSuccess != editPetSuccess) {
      editPetSuccess = speciesReducer.editPetSuccess;
    }
    if (speciesReducer.editPetErr != editPetErr) {
      editPetErr = speciesReducer.editPetErr;
    }
    if (speciesReducer.petProfileImgSuccess != petProfileImgSuccess) {
      petProfileImgSuccess = speciesReducer.petProfileImgSuccess;
    }
    if (speciesReducer.petProfileImgErr != petProfileImgErr) {
      petProfileImgErr = speciesReducer.petProfileImgErr;
    }
    if (speciesReducer.petImagesSuccess != petImagesSuccess) {
      petImagesSuccess = speciesReducer.petImagesSuccess;
    }
    if (speciesReducer.petImagesErr != petImagesErr) {
      petImagesErr = speciesReducer.petImagesErr;
    }
    return {
      createPetSuccess,
      createPetErr,
      petProfileImgSuccess,
      petProfileImgErr,
      petImagesSuccess,
      petImagesErr,
      editPetSuccess,
      editPetErr,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let {
      createPetSuccess,
      createPetErr,
      petProfileImgSuccess,
      petProfileImgErr,
      petImagesSuccess,
      petImagesErr,
      editPetSuccess,
      editPetErr,
    } = this.state;
    if (createPetSuccess && createPetSuccess != prevState.createPetSuccess) {
      this.props.resetCreatePetProfileData();
      this.onSuccessfulCreation(createPetSuccess);
    }
    if (editPetSuccess && editPetSuccess != prevState.editPetSuccess) {
      this.props.resetCreatePetProfileData();
      this.onSuccessfulCreation(editPetSuccess);
    }
    if (
      petProfileImgSuccess &&
      petProfileImgSuccess != prevState.petProfileImgSuccess
    ) {
      this.checkPetImages();
    }
    if (petImagesSuccess && petImagesSuccess != prevState.petImagesSuccess) {
      this.createPetProfile();
    }
    if (createPetErr && createPetErr != prevState.createPetErr) {
      this.props.resetCreatePetProfileData();
      this.goToErrorScreen(createPetErr);
    }
    if (petProfileImgErr && petProfileImgErr != prevState.petProfileImgErr) {
      this.goToErrorScreen(petProfileImgErr);
    }
    if (petImagesErr && petImagesErr != prevState.petImagesErr) {
      this.goToErrorScreen(petImagesErr);
    }
  }

  goToErrorScreen(msg) {
    StatusBar.setHidden(false);
    this.props.navigation.navigate('ErrorScreen', {
      msg: msg ? msg : 'Oops! Something is wrong here!',
    });
  }

  onSuccessfulCreation = (data) => {
    EventEmitter.emit('reloadHomePets', data);
    goToHome();
  };

  checkProfileImg() {
    const { img } = this.props.cppReducer;
    if (img) {
      this.props.savePetProfileImg(img);
    } else {
      this.checkPetImages();
    }
  }

  resizeImages = async (imageArray) => {
    try {
      const resizedImages = await Promise.all(
        imageArray.map(async (aItem) => {
          const resizedImageUri = await ImageResizer.createResizedImage(
            aItem.imageUri,
            aItem.width,
            aItem.height,
            'JPEG',
            70,
          );
          return resizedImageUri;
        }),
      );

      return resizedImages;
    } catch (error) {
      console.error('Error resizing images:', error);
      return [];
    }
  };

  checkPetImages() {
    const { arrImgs } = this.props.cppReducer;
    if (arrImgs && arrImgs.length > 0) {
      let aArr = [];
      let bArr = [];
      arrImgs.map((item) => {
        // aArr.push({ img: item.path ? item.path : item });
        let aObj = {
          imageUri: item.path ? item.path : item,
          width: item.width ? item.width : 400,
          height: item.height ? item.height : 400,
        };
        bArr.push(aObj);
      });
      this.resizeImages(bArr).then((resizedImageArray) => {
        resizedImageArray.map((aItem) => {
          aArr.push({ img: aItem.uri });
        });
        console.log('Resized images:', resizedImageArray, aArr);
        this.props.savePetImages(aArr);
      });
    } else {
      this.createPetProfile();
    }
  }

  createPetProfile = async () => {
    const {
      petId,
      petAdoptionId,
      petName,
      img,
      species,
      subSpeciesId,
      dob,
      age,
      gender,
      healthConditions,
      specialCare,
      isVaccination,
      isDewormed,
      isNeutered,
      story,
      arrBasicsQ,
      arrHomeQ,
      arrManageQ,
    } = this.props.cppReducer;
    const { petProfileImgSuccess, petImagesSuccess } = this.state;

    let reqObj = {};
    let petProfileDetails = {};
    let petMedicalDetails = {};
    let petStoryDetails = {};
    let petMedicalEvents = [];
    let adoptionQuestionsSelected = [];
    if (petName) {
      petProfileDetails['petName'] = petName;
    }
    if (img) {
      petProfileDetails['profimageUrl'] = petProfileImgSuccess;
    } else {
      petProfileDetails['profimageUrl'] = '';
    }
    if (species) {
      petProfileDetails['species'] = species.id;
    }
    if (subSpeciesId) {
      petProfileDetails['subspecies_id'] = `${subSpeciesId}`;
    }
    if (dob) {
      petProfileDetails['dateofBirth'] = dob;
    }
    if (age) {
      petProfileDetails['ageMonths'] = `${age}`;
    }
    if (gender) {
      petProfileDetails['gender'] = gender;
    }
    if (healthConditions) {
      petProfileDetails['knownHealthConditions'] = healthConditions;
    }
    if (specialCare) {
      petProfileDetails['specialCareNeeded'] = specialCare;
    }
    if (isVaccination != null || isDewormed != null || isNeutered != null) {
      petMedicalDetails = {
        vaccinated: isVaccination,
        dewormed: isDewormed,
        neutured: isNeutered,
      };
    }
    if (story) {
      petStoryDetails['petstory'] = story;
    }
    if (petImagesSuccess) {
      petProfileDetails['petImagesURL'] = petImagesSuccess;
    }
    if (arrBasicsQ && arrHomeQ && arrManageQ) {
      let arrAll = [...arrBasicsQ, ...arrHomeQ, ...arrManageQ];
      adoptionQuestionsSelected = arrAll;
    }
    if (petAdoptionId) {
      reqObj = {
        petid: petId,
        petAdoptionId: petAdoptionId,
        petProfileDetails,
        petMedicalDetails,
        petMedicalEvents,
        petStoryDetails,
        petPutForAdoption: true,
      };
      this.props.editPetForAdoption(JSON.stringify(reqObj));
    } else if (petId) {
      reqObj = {
        petid: petId,
        petProfileDetails,
        petMedicalDetails,
        petMedicalEvents,
        petStoryDetails,
        adoptionQuestionsSelected,
        petPutForAdoption: true,
      };
      this.props.createPetForAdoption(JSON.stringify(reqObj));
    } else {
      reqObj = {
        petProfileDetails,
        petMedicalDetails,
        petMedicalEvents,
        petStoryDetails,
        adoptionQuestionsSelected,
        petPutForAdoption: true,
      };
      this.props.createPetForAdoption(JSON.stringify(reqObj));
    }
  };

  renderTitle() {
    return (
      <Text numberOfLines={0} style={style.title}>
        Hold On Tight
      </Text>
    );
  }

  renderDesc() {
    const { petAdoptionId, petName } = this.props.cppReducer;
    return (
      <Text numberOfLines={0} style={style.desc}>
        {petAdoptionId
          ? `Saving all the changes that you have made`
          : `Getting ${petName} all set to get adopted!`}
      </Text>
    );
  }

  render() {
    StatusBar.setBarStyle('light-content');
    return (
      <ImageBackground
        source={BG_DOG_CAT}
        style={style.imgBg(0.7)}
        imageStyle={{ opacity: 0.2 }}
      >
        <View style={style.topTransparent(0.4)} />
        {this.renderTitle()}
        {this.renderDesc()}
      </ImageBackground>
    );
  }

  componentWillUnmount() {
    StatusBar.setHidden(false);
  }
}

const style = StyleSheet.create({
  title: {
    color: colours.white,
    fontSize: 30,
    marginBottom: 20,
    fontFamily: fonts.PoppinsSemiBold,
    textAlign: 'center',
  },
  desc: {
    textAlign: 'center',
    color: colours.white,
    fontSize: 22,
    fontFamily: fonts.PoppinsRegular,
    maxWidth: '80%',
  },
  imgBg: (opacity) => ({
    width: '100%',
    height: '100%',
    flex: 1,
    backgroundColor: opacity === 1 ? colours.transparent : colours.black,
    opacity: 1,
    alignItems: 'center',
  }),
  topTransparent: (value) => ({
    flex: value,
  }),
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  createPetForAdoption: (reqObj) => dispatch(createPetForAdoption(reqObj)),
  editPetForAdoption: (reqObj) => dispatch(editPetForAdoption(reqObj)),
  savePetProfileImg: (file) => dispatch(savePetProfileImg(file)),
  savePetImages: (files) => dispatch(savePetImages(files)),
  resetCreatePetProfileData: () => dispatch(resetCreatePetProfileData()),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros,
)(AdoptionLoadingComponent);
