import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  StatusBar,
  Alert,
} from 'react-native';
import { connect } from 'react-redux';
import ArrowBtn from '../common/arrowBtn';
import RoundedBtn from '../common/roundedBtn';
import colours from '../../constants/colours';
import AdoptionHeader from './subComponents/header';
import StepTitle from './subComponents/title';
import PetName from './subComponents/StepOne/petName';
import PetImage from './subComponents/StepOne/petImage';
import Species from './subComponents/StepOne/species';
import SubSpecies from './subComponents/StepOne/subSpecies';
import Age from './subComponents/StepOne/age';
import DOB from './subComponents/StepOne/dob';
import Gender from './subComponents/StepOne/gender';
import HealthConditions from './subComponents/StepOne/healthConditions';
import SpecialCare from './subComponents/StepOne/specialCare';
import {
  savePetProfileImg,
  createPetAction,
} from '../../actions/speciesActions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppLoader from '../common/appLoader';
import EventEmitter from 'react-native-eventemitter';
import { SafeAreaView } from 'react-native-safe-area-context';
import { resetCreatePetProfileData } from '../../actions/createPetProfile';
import ImageResizer from '@bam.tech/react-native-image-resizer';

class StepOneComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      petProfileImgSuccess: null,
      petProfileImgErr: null,
      createPetActionSuccess: null,
      createPetActionErr: null,
      isOnlyCreatePetFlow: props.route.params?.isOnlyCreatePetFlow,
      isDocFlow: props.route.params?.isDocFlow,
    };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { speciesReducer } = nextProps;
    let {
      loading,
      createPetActionSuccess,
      createPetActionErr,
      petProfileImgSuccess,
      petProfileImgErr,
    } = prevState;
    if (speciesReducer.loading != loading) {
      loading = speciesReducer.loading;
    }
    if (speciesReducer.petProfileImgSuccess != petProfileImgSuccess) {
      petProfileImgSuccess = speciesReducer.petProfileImgSuccess;
    }
    if (speciesReducer.petProfileImgErr != petProfileImgErr) {
      petProfileImgErr = speciesReducer.petProfileImgErr;
    }
    if (speciesReducer.createPetActionSuccess != createPetActionSuccess) {
      createPetActionSuccess = speciesReducer.createPetActionSuccess;
    }
    if (speciesReducer.createPetActionErr != createPetActionErr) {
      createPetActionErr = speciesReducer.createPetActionErr;
    }
    return {
      loading,
      createPetActionSuccess,
      createPetActionErr,
      petProfileImgSuccess,
      petProfileImgErr,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let {
      createPetActionSuccess,
      createPetActionErr,
      petProfileImgSuccess,
      isOnlyCreatePetFlow,
      isDocFlow,
    } = this.state;
    if (
      petProfileImgSuccess &&
      petProfileImgSuccess != prevState.petProfileImgSuccess &&
      isOnlyCreatePetFlow
    ) {
      this.createPetProfile();
    }
    if (
      petProfileImgSuccess &&
      petProfileImgSuccess != prevState.petProfileImgSuccess &&
      isDocFlow
    ) {
      this.createPetProfile();
    }
    if (
      createPetActionSuccess &&
      createPetActionSuccess != prevState.createPetActionSuccess
    ) {
      this.onSuccessProfileCreation(createPetActionSuccess);
    } else if (
      createPetActionErr &&
      createPetActionErr != prevState.createPetActionErr
    ) {
    }
  }

  onSuccessProfileCreation(createPetActionSuccess) {
    EventEmitter.emit('getSavedPets', true);
    if (this.props.route.params?.isDocFlow) {
      const { petName } = this.props.cppReducer;
      this.props.navigation.navigate('MedicineTimeline', {
        isOnlyCreatePetFlow: true,
        petid: createPetActionSuccess.petid,
        petName: petName,
        petImg: this.state.petProfileImgSuccess,
      });
    } else {
      this.props.navigation.navigate('SavedPets');
    }
  }

  hasSubSpeciesOptions = () => {
    const { speciesReducer } = this.props;
    return speciesReducer.subSpecies && speciesReducer.subSpecies.length > 0;
  };

  onNext = () => {
    const { cppReducer, homeReducer } = this.props;

    // Debug logging to see what's missing
    console.log('=== PET PROFILE VALIDATION DEBUG ===');
    console.log('petName:', cppReducer.petName);
    console.log('species:', cppReducer.species);
    console.log('subSpecies:', cppReducer.subSpecies);
    console.log('age:', cppReducer.age);
    console.log('gender:', cppReducer.gender);
    console.log('subSpeciesId:', cppReducer.subSpeciesId);
    console.log('hasSubSpeciesOptions:', this.hasSubSpeciesOptions()); if (!cppReducer.petName || cppReducer.petName.length <= 0) {
      Alert.alert('Missing Field', 'Please enter pet name');
    } else if (!cppReducer.species) {
      Alert.alert('Missing Field', 'Please select species (Dog/Cat)');
    } else if (!cppReducer.subSpecies && this.hasSubSpeciesOptions()) {
      Alert.alert('Missing Field', 'Please select sub species/breed');
    } else if (cppReducer.age === null || cppReducer.age === 0) {
      Alert.alert('Missing Field', 'Please enter pet age');
    } else if (!cppReducer.gender) {
      Alert.alert('Missing Field', 'Please select gender');
    } else {
      console.log('All validations passed - proceeding to next step');
      if (this.state.isOnlyCreatePetFlow) {
        this.checkProfileImg();
      } else {
        if (this.props.route.params?.isDocFlow) {
          this.checkProfileImg();
        } else {
          const { useradoptionflag } = homeReducer;
          if (useradoptionflag) {
            this.props.navigation.navigate('StepsVertical');
          } else {
            this.props.navigation.navigate('StepsHorizontal');
          }
        }
      }
    }
  };

  resizeImg = async (imageUri) => {
    if (!imageUri) return;
    let result = await ImageResizer.createResizedImage(
      imageUri,
      400,
      400,
      'JPEG',
      70,
    );
    return result;
  };

  async checkProfileImg() {
    const { img } = this.props.cppReducer;
    if (img) {
      const imgUri = await this.resizeImg(img);
      this.props.savePetProfileImg(imgUri.uri);
    } else {
      this.createPetProfile();
    }
  }

  createPetProfile = async () => {
    const {
      petName,
      img,
      species,
      subSpeciesId,
      dob,
      age,
      gender,
      healthConditions,
      specialCare,
    } = this.props.cppReducer;
    const { petProfileImgSuccess } = this.state;
    let petid = this.props?.route?.params?.petid;
    let userID = await AsyncStorage.getItem('userId');
    let reqObj = { userID, petImagesURL: [] };
    if (petName) {
      reqObj['petName'] = petName;
    }
    if (img) {
      reqObj['profimageUrl'] = petProfileImgSuccess;
    } else {
      reqObj['profimageUrl'] = '';
    }
    if (species) {
      reqObj['speciesid'] = species.id;
    }
    // Always include subspecies_id field, even if null
    if (subSpeciesId) {
      reqObj['subspecies_id'] = `${subSpeciesId}`;
    } else {
      reqObj['subspecies_id'] = null;
    }
    if (dob) {
      reqObj['dateofBirth'] = dob;
    }
    if (age) {
      reqObj['ageMonths'] = `${age}`;
    }
    if (gender) {
      reqObj['gender'] = gender;
    }
    if (healthConditions) {
      reqObj['knownHealthConditions'] = healthConditions;
    }
    if (specialCare) {
      reqObj['specialCareNeeded'] = specialCare;
    }
    if (petid) {
      reqObj['petid'] = petid;
    }

    console.log('=== CREATE PET PROFILE REQUEST ===');
    console.log('Request object:', reqObj);
    console.log('Serialized request:', JSON.stringify(reqObj));
    console.log('=======================================');

    this.props.createPetAction(JSON.stringify(reqObj));
  };

  render() {
    const { petName } = this.props.cppReducer;
    const { isOnlyCreatePetFlow, loading } = this.state;

    StatusBar.setBarStyle('dark-content');
    return (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        enabled
        keyboardVerticalOffset={Platform.select({ ios: 20, android: 500 })}
      >
        <SafeAreaView style={style.container}>
          <AppLoader loading={loading} />
          <AdoptionHeader
            navigation={this.props.navigation}
            step={1}
            title="Pet Profile"
            hideStep={this.props.route.params?.isDocFlow || isOnlyCreatePetFlow}
          />
          <ScrollView
            bounces={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 100,
              paddingHorizontal: 10,
            }}
            automaticallyAdjustKeyboardInsets
          >
            <StepTitle
              step={1}
              petName={petName}
              petId={this.props?.route?.params?.petid}
            />
            <PetImage />
            <PetName />
            <Species />
            <SubSpecies />
            <Age />
            <Gender />
            <DOB />
            <HealthConditions />
            <SpecialCare />
            <View style={{ height: 40 }} />
          </ScrollView>
          {isOnlyCreatePetFlow ? (
            <RoundedBtn
              title="Save"
              bgColor={colours.teal}
              txtColor={colours.white}
              onPress={() => this.onNext()}
            />
          ) : (
            <ArrowBtn bgColor={colours.teal} onPress={() => this.onNext()} />
          )}
        </SafeAreaView>
      </KeyboardAvoidingView>
    );
  }

  componentWillUnmount() {
    StatusBar.setBarStyle('light-content');
    this.props.resetCreatePetProfileData();
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: colours.white,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};
export const mapDispatchToPros = (dispatch) => ({
  savePetProfileImg: (file) => dispatch(savePetProfileImg(file)),
  createPetAction: (reqObj) => dispatch(createPetAction(reqObj)),
  resetCreatePetProfileData: () => dispatch(resetCreatePetProfileData()),
});

export default connect(mapStateToPros, mapDispatchToPros)(StepOneComponent);
