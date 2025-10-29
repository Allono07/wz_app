import React from 'react';
import {
  FlatList,
  View,
  StyleSheet,
  StatusBar,
  Alert,
  BackHandler,
} from 'react-native';
import AnimalsTab from './animalsTab';
import Header from './header';
import { connect } from 'react-redux';
import LocationPopUp from './locationPopUp';
import { getHomePetsList } from '../../actions/homeActions';
import { getSpecies, getEvents } from '../../actions/speciesActions';
import { getUnseenNotifCount } from '../../actions/notifActions';
import { getSavedPets } from '../../actions/savedPetsActions';
import { getAdopterQs } from '../../actions/questionaireActions';
import { getUserDetails } from '../../actions/userActions';
import EmptyHome from './emptyHome';
import AppLoader from '../common/appLoader';
import PetCard from './petCard';
import EventEmitter from 'react-native-eventemitter';
import colours from '../../constants/colours';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

class HomeComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedTab: 1,
      loading: false,
      deleteSuccess: null,
      deleteErr: null,
      allPets: props.homeReducer?.allallPets ? props.homeReducer?.allPets : [],
      allPetsErr: null,
      page: 0,
      countofPets: null,
      showTintView: false,
      useradoptionflag: false,
      showLocationPopUp: false,
      unseenCount: null,
    };
    this.onEndReachedCalledDuringMomentum = true;
  }

  componentDidMount() {
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButton);
    this.checkLocationPopUp();
    this.callApi();
    this.getUserDetails();
    EventEmitter.on('reloadHomePets', this.handleReloadHomePets);
    const { speciesReducer, questionaireReducer } = this.props;
    if (!speciesReducer.species || speciesReducer.species.length <= 0) {
      this.props.getSpecies();
    }
    if (!speciesReducer.events || speciesReducer.species.length <= 0) {
      this.props.getEvents();
    }
    if (
      !questionaireReducer.adopterQs ||
      questionaireReducer.adopterQs.length <= 0
    ) {
      this.callQsApi();
    }
    this.callNotifApi();
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { homeReducer, notificationReducer } = nextProps;
    let {
      loading,
      deleteSuccess,
      deleteErr,
      allPets,
      allPetsErr,
      countofPets,
      page,
      useradoptionflag,
      unseenCount,
    } = prevState;
    if (homeReducer.loading != loading) {
      loading = homeReducer.loading;
    }
    if (homeReducer.deleteSuccess != deleteSuccess) {
      deleteSuccess = homeReducer.deleteSuccess;
    } else if (homeReducer.deleteErr != deleteErr) {
      deleteErr = homeReducer.deleteErr;
    }
    if (homeReducer.useradoptionflag != useradoptionflag) {
      useradoptionflag = homeReducer.useradoptionflag;
    }
    if (homeReducer.allPets && homeReducer.allPets.length === 0) {
      allPets = [];
    } else if (
      homeReducer.allPets &&
      homeReducer.allPets != allPets &&
      homeReducer.allPets.length > 0
    ) {
      countofPets = homeReducer.countofPets;
      // let ids = new Set(allPets.map((item) => item.petid));
      // let merged = [
      //   ...allPets,
      //   ...homeReducer.allPets.filter((item) => !ids.has(item.petid)),
      // ];
      allPets = homeReducer.allPets;
    } else if (
      homeReducer.allPetsErr &&
      homeReducer.allPetsErr != allPetsErr &&
      page === 0
    ) {
      allPets = [];
      allPetsErr = homeReducer.allPetsErr;
    }
    if (notificationReducer.unseenCount != unseenCount) {
      unseenCount = notificationReducer.unseenCount;
    }
    return {
      loading,
      deleteSuccess,
      deleteErr,
      allPets,
      countofPets,
      useradoptionflag,
      unseenCount,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let { deleteSuccess, deleteErr } = this.state;
    if (deleteSuccess != prevState.deleteSuccess) {
      this.callApi();
    } else if (deleteErr && deleteErr != prevState.deleteErr) {
      //show error message
    }
  }

  handleBackButton = () => {
    return true;
  };

  handleReloadHomePets = (data) => {
    setTimeout(() => {
      Alert.alert('', `${data}`);
    }, 500);
    EventEmitter.emit('getAdoptionListEvent', true);
    this.setState({ allPets: [] }, () => {
      this.props.getHomePetsList(0, 1);
    });
  };

  checkLocationPopUp = async () => {
    let isLocationPopUpSeen = await AsyncStorage.getItem('isLocationPopUpSeen');
    if (!isLocationPopUpSeen) {
      this.setState({ showLocationPopUp: true });
    }
  };

  callApi = () => {
    let species = 1;
    if (this.state.selectedTab === 2) {
      species = 2;
    }
    let page = Math.floor(this.state.allPets?.length / 10);
    this.props.getHomePetsList(page, species);
  };

  getUserDetails = () => {
    this.props.getUserDetails();
    this.props.getSavedPets(0);
  };

  callQsApi = async () => {
    this.props.getAdopterQs();
  };

  callNotifApi() {
    this.props.getUnseenNotifCount();
  }

  onSelectTab = (item) => {
    this.setState({ selectedTab: item.id }, () => {
      this.props.getHomePetsList(0, item.id);
    });
  };

  onClickPetCard = (item) => {
    if (item.isOwnPet) {
      Alert.alert(
        '',
        `You cannot apply for adoption for ${item.petName} as ${item.petName} is currently with you. To make changes please click on manage adoptions in the menu.`
      );
    } else {
      this.props.navigation.navigate('PetAllDetails', {
        petId: item.petid,
      });
    }
  };

  onMenuToggle = (isMenuOpen) => {
    this.setState({ showTintView: isMenuOpen });
  };

  render() {
    const {
      selectedTab,
      loading,
      allPets,
      countofPets,
      showTintView,
      useradoptionflag,
      showLocationPopUp,
      unseenCount,
    } = this.state;
    StatusBar.setBarStyle('dark-content');
    return (
      <SafeAreaView style={style.container} edges={['top']}>
        <AppLoader loading={loading && allPets.length <= 0} />
        <Header
          unseenCount={unseenCount}
          navigation={this.props.navigation}
          onMenuToggle={(aBool) => this.onMenuToggle(aBool)}
          useradoptionflag={useradoptionflag}
        />
        <AnimalsTab onSelectTab={(item) => this.onSelectTab(item)} />
        {allPets && allPets.length > 0 ? (
          <FlatList
            style={style.listStyle}
            contentContainerStyle={style.listContainer}
            data={allPets}
            renderItem={({ item, index }) => {
              return (
                <PetCard
                  item={item}
                  onClickPetCard={(item) => this.onClickPetCard(item)}
                />
              );
            }}
            keyExtractor={(item) => item.petid}
            onMomentumScrollBegin={() => {
              this.onEndReachedCalledDuringMomentum = false;
            }}
            onEndReachedThreshold={0.5}
            onEndReached={({ distanceFromEnd }) => {
              if (!this.onEndReachedCalledDuringMomentum) {
                if (
                  !loading &&
                  allPets &&
                  allPets?.length >= 10 &&
                  allPets?.length < countofPets
                ) {
                  this.callApi();
                }
                this.onEndReachedCalledDuringMomentum = true;
              }
            }}
          />
        ) : (
          <EmptyHome
            animal={selectedTab === 1 ? 'Dogs' : 'Cats'}
            navigation={this.props.navigation}
          />
        )}
        {showTintView && <View style={style.tintView} />}
        {showLocationPopUp && (
          <LocationPopUp
            visible={showLocationPopUp}
            onSubmit={async () => {
              await AsyncStorage.setItem('isLocationPopUpSeen', 'true');
              this.setState({ showLocationPopUp: false });
            }}
          />
        )}
      </SafeAreaView>
    );
  }

  componentWillUnmount() {
    EventEmitter.removeListener('reloadHomePets', this.handleReloadHomePets);
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButton);
  }
}

export const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colours.white,
  },
  listStyle: {
    alignSelf: 'center',
    flex: 0.8,
  },
  listContainer: {
    paddingBottom: 120,
  },
  tintView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getHomePetsList: (page, species) => dispatch(getHomePetsList(page, species)),
  getSpecies: () => dispatch(getSpecies()),
  getEvents: () => dispatch(getEvents()),
  getUnseenNotifCount: () => dispatch(getUnseenNotifCount()),
  getAdopterQs: () => dispatch(getAdopterQs()),
  getUserDetails: () => dispatch(getUserDetails()),
  getSavedPets: (page) => dispatch(getSavedPets(page)),
});

export default connect(mapStateToPros, mapDispatchToPros)(HomeComponent);
