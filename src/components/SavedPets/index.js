import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Alert,
  FlatList,
  Platform,
} from 'react-native';
import { connect } from 'react-redux';
import colours from '../../constants/colours';
import Icon from 'react-native-vector-icons/FontAwesome';
import {
  setPetId,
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
  resetCreatePetProfileData,
} from '../../actions/createPetProfile';
import { deletePetProfile, getSavedPets } from '../../actions/savedPetsActions';
import { SwipeListView } from 'react-native-swipe-list-view';
import EmptySavedPets from './emptyList';
import AppLoader from '../common/appLoader';
import { calculateAge } from '../../constants/appFns';
import fonts from '../../constants/fonts';
import { StackActions } from '@react-navigation/native';
import { PET_PLACEHOLDER, PLUS } from '../../assets/images';
import EventEmitter from 'react-native-eventemitter';
import { SafeAreaView } from 'react-native-safe-area-context';
import FastImage from 'react-native-fast-image';
import { goToHome } from '../../Navigation';

class SavedPetsComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      deleteSuccess: null,
      deleteErr: null,
      savedPets: props.savedPetsReducer?.savedPets
        ? props.savedPetsReducer?.savedPets
        : [],
      savedPetsErr: null,
      page: 0,
      countofPets: props.savedPetsReducer?.countofPets,
      isOnlyCreatePetFlow: props?.route?.params?.isOnlyCreatePetFlow, // Arun :: From Pet Profile
      isDocFlow: props?.route?.params?.isDocFlow, // Arun :: Home Tab for Documentation
      isFirstAdoptionWithExistingPet:
        props?.route?.params?.isFirstAdoptionWithExistingPet, // Arun :: Manage adoptions first time with exisitng pet
      isExistingPetForAdoptionFlow:
        props?.route?.params?.isExistingPetForAdoptionFlow, // Arun :: Home Tab for Documentation
    };
    this.onEndReachedCalledDuringMomentum = true;
  }

  componentDidMount() {
    this.callApi();
    const { savedPets, isExistingPetForAdoptionFlow } = this.state;
    if (savedPets && savedPets.length > 0 && isExistingPetForAdoptionFlow) {
      this.checkAllPetsForAdoption();
    }
    EventEmitter.on('getSavedPets', () => {
      this.callApi();
    });
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { savedPetsReducer } = nextProps;
    let {
      loading,
      deleteSuccess,
      deleteErr,
      savedPets,
      savedPetsErr,
      countofPets,
      page,
    } = prevState;
    if (savedPetsReducer.loading != loading) {
      loading = savedPetsReducer.loading;
    }
    if (savedPetsReducer.deleteSuccess != deleteSuccess) {
      deleteSuccess = savedPetsReducer.deleteSuccess;
    }
    if (savedPetsReducer.deleteErr != deleteErr) {
      deleteErr = savedPetsReducer.deleteErr;
    }
    if (savedPetsReducer.savedPets && savedPetsReducer.savedPets.length > 0) {
      if (savedPetsReducer.savedPets != savedPets) {
        countofPets = savedPetsReducer.countofPets;
        savedPets = savedPetsReducer.savedPets;
      }
    } else {
      savedPets = [];
    }

    if (
      savedPetsReducer.savedPetsErr &&
      savedPetsReducer.savedPetsErr != savedPetsErr &&
      page === 0
    ) {
      savedPets = [];
      savedPetsErr = savedPetsReducer.savedPetsErr;
    }
    return { loading, deleteSuccess, deleteErr, savedPets, countofPets };
  }

  componentDidUpdate(prevProps, prevState) {
    let { savedPets, deleteSuccess, deleteErr } = this.state;
    if (savedPets && savedPets.length != prevState.savedPets.length) {
      if (savedPets.length > 0) {
        // this.checkAllPetsForAdoption();
      }
    }
    if (deleteSuccess && deleteSuccess != prevState.deleteSuccess) {
      this.callApi();
    } else if (deleteErr && deleteErr != prevState.deleteErr) {
      //show error message
    }
  }

  checkAllPetsForAdoption() {
    const { isExistingPetForAdoptionFlow, savedPets } = this.state;
    if (isExistingPetForAdoptionFlow) {
      const allKeysAreTrue = savedPets.every(
        (obj) => obj['alreadyOnAdoptionList'] === true,
      );
      if (allKeysAreTrue) {
        this.props.navigation.dispatch(StackActions.replace('StepOne'));
      }
    }
  }

  onBack = () => {
    const { isExistingPetForAdoptionFlow, isFirstAdoptionWithExistingPet } =
      this.state;
    if (isExistingPetForAdoptionFlow || isFirstAdoptionWithExistingPet) {
      this.props.navigation.pop();
    } else {
      goToHome();
    }
  };

  onAddPet = () => {
    this.props.resetCreatePetProfileData();
    setTimeout(() => {
      const { isDocFlow, isOnlyCreatePetFlow, isFirstAdoptionWithExistingPet } =
        this.state;
      if (isDocFlow) {
        this.props.navigation.navigate('StepOne', { isDocFlow: true });
      } else if (isOnlyCreatePetFlow) {
        this.props.navigation.navigate('StepOne', {
          isOnlyCreatePetFlow: true,
        });
      } else if (isFirstAdoptionWithExistingPet) {
        this.props.navigation.navigate('StepOne');
      } else {
        const { useradoptionflag } = this.props.homeReducer;
        if (useradoptionflag) {
          this.props.navigation.navigate('StepOne');
        } else {
          this.props.navigation.navigate('AdoptUpSteps');
        }
      }
    }, 300);
  };

  callApi = () => {
    let page = Math.floor(this.state.savedPets?.length / 10);
    this.props.getSavedPets(page);
  };

  onPressItem = (item) => {
    this.props.resetCreatePetProfileData();
    const {
      isDocFlow,
      isOnlyCreatePetFlow,
      isExistingPetForAdoptionFlow,
      isFirstAdoptionWithExistingPet,
    } = this.state;
    this.props.setPetId(item.petid);
    this.props.setPetName(item.petName.trim());
    this.props.setGender(item.gender);
    if (item.dateOfBirth) {
      this.props.setDob(item.dateOfBirth);
    }
    this.props.setAge(item.ageMonths);
    if (item.subSpecies) {
      this.props.setSubSpecies(item.subSpecies.name);
      this.props.setSubSpeciesId(item.subSpecies.id);
      if (item.subSpecies.species) {
        this.props.setSpecies(item.subSpecies.species, item.subSpecies.name);
      }
    }
    if (item.profimageUrl) {
      this.props.setImg(item.profimageUrl);
    } else {
      this.props.setImg(null);
    }
    if (item.knownHealthConditions) {
      this.props.setHealthConditions(item.knownHealthConditions);
    } else {
      this.props.setHealthConditions(null);
    }
    if (item.specialCareNeeded) {
      this.props.setSpecialCare(item.specialCareNeeded);
    } else {
      this.props.setSpecialCare(null);
    }
    if (isDocFlow) {
      this.props.navigation.navigate('MedicineTimeline', {
        isOnlyCreatePetFlow: true,
        petid: item.petid,
        petName: item.petName.trim(),
        petImg: item.profimageUrl,
      });
    } else if (isOnlyCreatePetFlow) {
      this.props.navigation.navigate('StepOne', {
        isOnlyCreatePetFlow: true,
        petid: item.petid,
      });
    } else if (isExistingPetForAdoptionFlow) {
      this.props.navigation.navigate('StepsVertical', {
        isOnlyCreatePetFlow: true,
        petid: item.petid,
      });
    } else if (isFirstAdoptionWithExistingPet) {
      this.props.navigation.navigate('StepsVertical', {
        petid: item.petid,
      });
    }
  };

  onDeleteItem = (item) => {
    Alert.alert(
      'Delete Profile',
      'Are you sure you want to delete this pet profile?',
      [
        {
          text: 'Cancel',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: () => {
            this.props.deletePetProfile(item.item.petid);
          },
        },
      ],
    );
  };

  renderTitle() {
    const { isDocFlow, isExistingPetForAdoptionFlow, savedPets } = this.state;
    return (
      <View style={style.titleView}>
        <Text style={style.txtTitle}>
          {isDocFlow || isExistingPetForAdoptionFlow
            ? 'Choose Pet Profile'
            : 'Pet profile'}
        </Text>
        {savedPets && savedPets.length > 0 && (
          <TouchableOpacity
            style={style.iconPlus}
            onPress={() => this.onAddPet()}
          >
            <Image style={style.plusIcon} source={PLUS} />
          </TouchableOpacity>
        )}
      </View>
    );
  }

  renderItem(item, index) {
    let aAge = calculateAge(item.ageMonths);
    let aImg = PET_PLACEHOLDER;
    if (item.profimageUrl) {
      aImg = { uri: item.profimageUrl };
    }
    return (
      <TouchableWithoutFeedback onPress={() => this.onPressItem(item)}>
        <View style={style.itemView}>
          <FastImage source={aImg} style={style.img} />
          <View>
            <Text style={style.txtName}>{item.petName}</Text>
            <Text style={style.txtDetails}>
              {item.subSpecies.name}, {item.gender}
            </Text>
            <Text style={style.txtDetails}>{aAge}</Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }

  renderSwipeList() {
    const { savedPets, countofPets, loading, isDocFlow } = this.state;
    return (
      <SwipeListView
        contentContainerStyle={{
          paddingBottom: isDocFlow ? 100 : 20,
          marginLeft: 10,
        }}
        disableRightSwipe
        disableLeftSwipe={isDocFlow}
        data={savedPets}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => this.renderItem(item, index)}
        keyExtractor={(item) => item.id}
        renderHiddenItem={(data, rowMap) => {
          if (isDocFlow) return null;
          return (
            <TouchableOpacity
              style={style.viewDelete}
              onPress={() => this.onDeleteItem(data)}
            >
              <Text style={style.txtDelete}>Delete</Text>
            </TouchableOpacity>
          );
        }}
        leftOpenValue={0}
        rightOpenValue={-75}
        onMomentumScrollBegin={() => {
          this.onEndReachedCalledDuringMomentum = false;
        }}
        onEndReachedThreshold={0.1}
        onEndReached={({ distanceFromEnd }) => {
          if (!this.onEndReachedCalledDuringMomentum) {
            if (!loading && savedPets?.length < countofPets) {
              this.callApi();
            }
            this.onEndReachedCalledDuringMomentum = true;
          }
        }}
      />
    );
  }

  renderFlatList() {
    const { savedPets, isExistingPetForAdoptionFlow, loading, countofPets } =
      this.state;
    return (
      <FlatList
        style={{ marginLeft: 10 }}
        data={savedPets}
        bounces={false}
        renderItem={({ item, index }) => {
          if (isExistingPetForAdoptionFlow && item.alreadyOnAdoptionList)
            return null;
          return this.renderItem(item, index);
        }}
        keyExtractor={(item) => item.id}
        onMomentumScrollBegin={() => {
          this.onEndReachedCalledDuringMomentum = false;
        }}
        onEndReachedThreshold={0.1}
        onEndReached={({ distanceFromEnd }) => {
          if (!this.onEndReachedCalledDuringMomentum) {
            if (!loading && savedPets?.length < countofPets) {
              this.callApi();
            }
            this.onEndReachedCalledDuringMomentum = true;
          }
        }}
      />
    );
  }

  renderList() {
    const { isExistingPetForAdoptionFlow, isDocFlow } = this.state;
    if (isDocFlow || isExistingPetForAdoptionFlow) {
      return this.renderFlatList();
    }
    return this.renderSwipeList();
  }

  renderEmptyList() {
    const { loading } = this.state;
    if (loading) return null;
    return <EmptySavedPets onAdd={() => this.onAddPet()} />;
  }

  render() {
    const { savedPets, loading } = this.state;
    return (
      <SafeAreaView style={style.container} edges={['top']}>
        <AppLoader loading={loading} />
        {Platform.OS === 'android' && <View style={{ height: 20 }} />}
        <Icon
          onPress={() => {
            this.onBack();
          }}
          name={'chevron-left'}
          size={18}
          style={{ marginBottom: 20, padding: 10 }}
          color={colours.teal}
        />
        {this.renderTitle()}
        {savedPets && savedPets.length > 0
          ? this.renderList()
          : this.renderEmptyList()}
      </SafeAreaView>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: colours.white,
  },
  titleView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 10,
  },
  txtTitle: {
    color: colours.txtGrey,
    fontFamily: fonts.PoppinsSemiBold,
    fontSize: 22,
    marginBottom: 20,
  },
  txtName: {
    color: colours.txtGrey,
    fontSize: 16,
    fontFamily: fonts.PoppinsSemiBold,
    marginBottom: 4,
  },
  txtDetails: {
    color: colours.txtGrey,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
    marginBottom: 4,
  },
  iconPlus: {
    backgroundColor: colours.teal,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 20,
    height: 40,
    width: 40,
    marginTop: -5,
  },
  itemView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: colours.white,
    overflow: 'hidden',
  },
  img: {
    height: 80,
    width: 80,
    borderRadius: 40,
    marginRight: 20,
    backgroundColor: colours.grey,
  },
  viewDelete: {
    alignSelf: 'flex-end',
    flex: 0.8,
    width: 80,
    backgroundColor: colours.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txtDelete: {
    color: colours.white,
    fontSize: 16,
    fontFamily: fonts.PoppinsRegular,
  },
  plusIcon: {
    width: 14,
    height: 14,
    tintColor: colours.white,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  setPetId: (petId) => dispatch(setPetId(petId)),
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
  deletePetProfile: (petId) => dispatch(deletePetProfile(petId)),
  getSavedPets: (page) => dispatch(getSavedPets(page)),
  resetCreatePetProfileData: () => dispatch(resetCreatePetProfileData()),
});

export default connect(mapStateToPros, mapDispatchToPros)(SavedPetsComponent);
