import {
  getPetDetails,
  resetPetDetails,
} from '../../actions/petDetailsActions';
import AppLoader from '../common/appLoader';
import {
  setPetId,
  setPetAdoptionId,
  setPetName,
  setGender,
  setAge,
  setDob,
  setImg,
  setHealthConditions,
  setSpecialCare,
  setSpecies,
  setSubSpecies,
  setSubSpeciesId,
  setIsVaccination,
  setIsDewormed,
  setIsNeutered,
  setStory,
  setFilterImages,
  resetCreatePetProfileData,
} from '../../actions/createPetProfile';

import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
  Animated,
} from 'react-native';
import colours from '../../constants/colours';
import { connect } from 'react-redux';
import AdoptionHeader from '../AdoptUp/subComponents/header';
import ArrowBtn from '../common/arrowBtn';
import ImgSliderBox from '../AdoptUp/Preview/imgSliderBox';
import PreviewTabs from '../AdoptUp/Preview/previewTabs';
import DOB from '../AdoptUp/subComponents/StepOne/dob';
import Age from '../AdoptUp/subComponents/StepOne/age';
import Gender from '../AdoptUp/subComponents/StepOne/gender';
import HealthConditions from '../AdoptUp/subComponents/StepOne/healthConditions';
import SpecialCare from '../AdoptUp/subComponents/StepOne/specialCare';
import PetImage from '../AdoptUp/subComponents/StepOne/petImage';
import PetName from '../AdoptUp/subComponents/StepOne/petName';
import Species from '../AdoptUp/subComponents/StepOne/species';
import SubSpecies from '../AdoptUp/subComponents/StepOne/subSpecies';
import CheckBoxes from '../AdoptUp/subComponents/StepTwo/checkBoxes';
import StoryInput from '../AdoptUp/subComponents/StepStory/storyInput';
import fonts from '../../constants/fonts';
import { SafeAreaView } from 'react-native-safe-area-context';

class EditAdoptionPetComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      petId: null,
      petDetails: null,
      petDetailsErr: null,
    };
    this.scaleValue = new Animated.Value(1); // Initial scale value
  }

  startShakeAnimation = () => {
    Animated.sequence([
      Animated.timing(this.scaleValue, {
        toValue: 0.7, // Zoomed in scale
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(this.scaleValue, {
        toValue: 1, // Original scale
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(this.scaleValue, {
        toValue: 0.7, // Zoomed in scale
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(this.scaleValue, {
        toValue: 1, // Original scale
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  componentDidMount() {
    this.props.getPetDetails(this.props.route.params?.item.petid);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { petActionsReducer } = nextProps;
    let { loading, petDetails, petDetailsErr } = prevState;
    if (petActionsReducer.loading != loading) {
      loading = petActionsReducer.loading;
    }
    if (petActionsReducer.petDetails != petDetails) {
      petDetails = petActionsReducer.petDetails;
    }
    if (petActionsReducer.petDetailsErr != petDetailsErr) {
      petDetailsErr = petActionsReducer.petDetailsErr;
    }
    return { loading, petDetails, petDetailsErr };
  }

  componentDidUpdate(prevProps, prevState) {
    let { petDetails, petDetailsErr } = this.state;
    if (petDetails && petDetails != prevState.petDetails) {
      this.setCppReducer();
    } else if (petDetailsErr && petDetailsErr != prevState.petDetailsErr) {
      //   alert(petDetailsErr);
    }
  }

  setCppReducer() {
    const { petDetails } = this.state;
    if (petDetails) {
      const { petprofiledetails, petmedicalSummary, petstory } = petDetails;
      this.props.setPetId(petprofiledetails.petid);
      this.props.setPetAdoptionId(this.props.route.params?.item.adoptionid);
      this.props.setPetName(petprofiledetails.petName);
      this.props.setGender(petprofiledetails.gender);
      if (petprofiledetails.dateOfBirth) {
        this.props.setDob(petprofiledetails.dateOfBirth);
      }
      this.props.setAge(petprofiledetails.ageMonths);
      this.props.setSubSpecies(petprofiledetails.subSpecies.name);
      this.props.setSubSpeciesId(petprofiledetails.subSpecies.id);
      this.props.setSpecies(
        petprofiledetails.subSpecies.species,
        petprofiledetails.subSpecies.name,
      );
      if (petprofiledetails.profimageUrl) {
        this.props.setImg(petprofiledetails.profimageUrl);
      } else {
        this.props.setImg(null);
      }
      if (petprofiledetails.knownHealthConditions) {
        this.props.setHealthConditions(petprofiledetails.knownHealthConditions);
      } else {
        this.props.setHealthConditions(null);
      }
      if (petprofiledetails.specialCareNeeded) {
        this.props.setSpecialCare(petprofiledetails.specialCareNeeded);
      } else {
        this.props.setSpecialCare(null);
      }
      this.props.setFilterImages(petprofiledetails.petImagesURL);
      this.props.setIsVaccination(petmedicalSummary.vaccinated);
      this.props.setIsDewormed(petmedicalSummary.dewormed);
      this.props.setIsNeutered(petmedicalSummary.neutured);
      this.props.setStory(petstory.petstory);
      this.setState({ selectedTab: 0 }, () => {
        setTimeout(() => {
          this.setState({ selectedTab: 1 });
        }, 500);
      });
    }
  }

  onUpdateImg = () => {};

  onNext = () => {
    if (this.props.cppReducer.arrImgs.length <= 0) {
      this.startShakeAnimation();
      Alert.alert('', 'Please add atleast one image ');
    } else {
      this.props.navigation.navigate('AdoptionLoading', {
        adoptionid: this.props.route.params?.item.adoptionid,
      });
    }
  };

  renderStepOne() {
    if (this.state.loading) return null;
    return (
      <>
        <PetName />
        <PetImage />
        <Species />
        <SubSpecies />
        <Gender />
        <Age />
        <DOB />
        <HealthConditions />
        <SpecialCare />
      </>
    );
  }

  renderStepTwo() {
    return <CheckBoxes />;
  }

  renderStepStory() {
    return <StoryInput />;
  }

  render() {
    StatusBar.setBarStyle('dark-content');
    const { selectedTab, loading } = this.state;
    const zoomAnimationStyle = {
      transform: [{ scale: this.scaleValue }],
    };
    return (
      <SafeAreaView style={style.container} edges={['top']}>
        <AppLoader loading={loading} />
        <AdoptionHeader
          navigation={this.props.navigation}
          title="Preview"
          hideStep={true}
        />
        {loading ? null : (
          <ScrollView
            bounces={true}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 100,
              paddingHorizontal: 10,
            }}
          >
            {selectedTab === 1 || selectedTab === 2 || selectedTab === 3 ? (
              <Animated.View style={zoomAnimationStyle}>
                <ImgSliderBox
                  onDeleteImg={(index) => this.onDeleteImg(index)}
                  navigation={this.props.navigation}
                  petId={this.props.route.params?.item.petid}
                />
              </Animated.View>
            ) : null}
            <PreviewTabs
              onChangeTab={(selectedTab) => this.setState({ selectedTab })}
              navigation={this.props.navigation}
              disbaleAdoptQs
            />
            {selectedTab === 1 ? this.renderStepOne() : null}
            {selectedTab === 2 ? this.renderStepTwo() : null}
            {selectedTab === 3 ? this.renderStepStory() : null}
            <View style={{ height: 40 }} />
          </ScrollView>
        )}
        <ArrowBtn bgColor={colours.teal} onPress={() => this.onNext()} />
      </SafeAreaView>
    );
  }

  componentWillUnmount() {
    this.props.resetPetDetails();
    this.props.resetCreatePetProfileData();
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: colours.white,
  },
  stepTwoContainer: {
    flex: 1,
    marginTop: 10,
    padding: 20,
    borderRadius: 20,
  },
  listHeader: {
    marginTop: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  btnSelect: {
    flexDirection: 'row',
  },
  selectTitle: {
    color: colours.white,
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.fFamilyFormValue,
    fontWeight: 'bold',
  },
  iconDown: {
    marginTop: 2,
    marginLeft: 20,
    opacity: 0.4,
  },
  tabView: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  tabBtn: (showBorder) => ({
    marginRight: 20,
    backgroundColor: showBorder ? colours.lightTeal : colours.transparent,
    borderRadius: 20,
  }),
  tabTxt: {
    color: colours.txtYellow,
    paddingVertical: 10,
    paddingHorizontal: 20,
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.PoppinsSemiBold,
  },
  emptyView: {
    flex: 1,
    minHeight: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checksView: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  txtOption: {
    color: colours.teal,
    fontSize: 18,
    fontFamily: fonts.PoppinsRegular,
  },
  btnSkip: {
    alignSelf: 'flex-end',
  },
  imgCheck: {
    width: 20,
    height: 20,
    tintColor: colours.teal,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getPetDetails: (petId) => dispatch(getPetDetails(petId)),
  resetPetDetails: () => dispatch(resetPetDetails()),

  setPetId: (petId) => dispatch(setPetId(petId)),
  setPetAdoptionId: (petAdoptionId) =>
    dispatch(setPetAdoptionId(petAdoptionId)),
  setPetName: (name) => dispatch(setPetName(name)),
  setGender: (gender) => dispatch(setGender(gender)),
  setAge: (age) => dispatch(setAge(age)),
  setDob: (dob) => dispatch(setDob(dob)),
  setImg: (imgPath) => dispatch(setImg(imgPath)),
  setSpecies: (species, subSpecies) =>
    dispatch(setSpecies(species, subSpecies)),
  setSubSpecies: (subSpecies) => dispatch(setSubSpecies(subSpecies)),
  setSubSpeciesId: (subSpeciesId) => dispatch(setSubSpeciesId(subSpeciesId)),
  setHealthConditions: (txt) => dispatch(setHealthConditions(txt)),
  setSpecialCare: (txt) => dispatch(setSpecialCare(txt)),

  setIsVaccination: (bool) => dispatch(setIsVaccination(bool)),
  setIsDewormed: (bool) => dispatch(setIsDewormed(bool)),
  setIsNeutered: (bool) => dispatch(setIsNeutered(bool)),

  setStory: (txt) => dispatch(setStory(txt)),

  setFilterImages: (arrImgs) => dispatch(setFilterImages(arrImgs)),
  resetCreatePetProfileData: () => dispatch(resetCreatePetProfileData()),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros,
)(EditAdoptionPetComponent);
