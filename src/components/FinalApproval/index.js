import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { connect } from 'react-redux';
import { doFinalApproval } from '../../actions/manageAdoptions';
import AppHeader from '../common/header';
import colours from '../../constants/colours';
import { TICK, CLOSE, CHAT } from '../../assets/images';
import AppLoader from '../common/appLoader';
import fonts from '../../constants/fonts';
import { StackActions } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  getPetDetails,
  resetPetDetails,
} from '../../actions/petDetailsActions';
import PreviewTabs from '../AdoptUp/Preview/previewTabs';
import ImgSliderBox from '../AdoptUp/Preview/imgSliderBox';
import PP from '../PetAllDetails/pp';
import Medical from '../PetAllDetails/medical';
import Story from '../PetAllDetails/story';
import { goToHome } from '../../Navigation';

const ICON_SIZE = 18;

class FinalApprovalComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      userName: props.route?.params?.userName,
      loading: false,
      finalApprResponse: null,
      finalApprErr: null,
      responseBool: null,
      petDetails: null,
      petDetailsErr: null,
      selectedTab: 1,
    };
  }

  componentDidMount() {
    this.props.getPetDetails(this.props.route?.params?.petId);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { manageAdoptionsReducer, petActionsReducer } = nextProps;
    let {
      loading,
      finalApprResponse,
      finalApprErr,
      petDetails,
      petDetailsErr,
    } = prevState;
    if (manageAdoptionsReducer.loading != loading) {
      loading = manageAdoptionsReducer.loading;
      if (!loading) {
        if (petActionsReducer.loading != loading) {
          loading = petActionsReducer.loading;
        }
      }
    }
    if (manageAdoptionsReducer.finalApprResponse != finalApprResponse) {
      finalApprResponse = manageAdoptionsReducer.finalApprResponse;
    }
    if (manageAdoptionsReducer.finalApprErr != finalApprErr) {
      finalApprErr = manageAdoptionsReducer.finalApprErr;
    }
    if (petActionsReducer.petDetails != petDetails) {
      petDetails = petActionsReducer.petDetails;
    }
    if (petActionsReducer.petDetailsErr != petDetailsErr) {
      petDetailsErr = petActionsReducer.petDetailsErr;
    }
    return {
      loading,
      finalApprResponse,
      finalApprErr,
      petDetails,
      petDetailsErr,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let { finalApprResponse } = this.state;
    if (finalApprResponse && finalApprResponse != prevState.finalApprResponse) {
      this.goToScreen();
    }
  }

  goToScreen() {
    const { userName, responseBool } = this.state;
    if (responseBool) {
      this.props.navigation.navigate('FinalSuccess', {
        petName: this.props.route?.params?.petName,
        imgUrl: this.props.route?.params?.imgUrl,
      });
    } else {
      Alert.alert('', `${userName} has been notified`, [
        {
          text: 'Okay',
          onPress: () => {
            goToHome();
          },
        },
      ]);
    }
  }

  onChat = () => {
    const { userName } = this.state;
    let item = {
      userName,
      userImg: this.props.route?.params?.imgUrl,
    };
    this.props.navigation.navigate('UserChat', {
      item,
      interestId: this.props.route?.params?.interestid,
    });
  };

  callRespondApi(aBool) {
    if (aBool) {
      let aObj = {
        adoptinterestid: this.props.route?.params?.interestid,
        confirmflag: aBool,
      };
      this.setState({ responseBool: aBool });
      this.props.doFinalApproval(aObj);
    } else {
      Alert.alert('', 'Are you sure you want to reject this request?', [
        {
          text: 'Cancel',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'YES',
          onPress: () => {
            let aObj = {
              adoptinterestid: this.props.route?.params?.interestid,
              confirmflag: aBool,
            };
            this.setState({ responseBool: aBool });
            this.props.doFinalApproval(aObj);
          },
        },
      ]);
    }
  }

  renderRespondView() {
    return (
      <View style={style.respondView}>
        <Text style={style.txtBold}>Your request has been approved!</Text>
        <Text style={style.txtUrActions}>
          Please confirm {this.props.route?.params.petName}'s adoption
        </Text>
        <View style={style.rowView}>
          <TouchableOpacity
            style={style.iconRound}
            onPress={() => this.callRespondApi(true)}
          >
            <Image source={TICK} style={style.img(ICON_SIZE)} />
          </TouchableOpacity>
          <TouchableOpacity
            style={style.iconRound}
            onPress={() => this.callRespondApi(false)}
          >
            <Image source={CLOSE} style={style.img(ICON_SIZE - 4)} />
          </TouchableOpacity>
          <TouchableOpacity
            style={style.iconRound}
            onPress={() => this.onChat()}
          >
            <Image source={CHAT} style={style.img(ICON_SIZE + 2)} />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  render() {
    const { loading, selectedTab, petDetails } = this.state;
    let imgArr = [];
    let petprofiledetails, petmedicalSummary, petstory;
    if (petDetails) {
      petprofiledetails = petDetails.petprofiledetails;
      petmedicalSummary = petDetails.petmedicalSummary;
      petstory = petDetails.petstory;
      imgArr = petDetails.petprofiledetails.petImagesURL;
    }
    if (!petDetails) return null;
    return (
      <SafeAreaView style={style.container}>
        <AppLoader loading={loading} />
        <AppHeader
          title="Application Form"
          navigation={this.props.navigation}
        />
        {this.renderRespondView()}
        <ScrollView
          bounces={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={style.scrollView}
        >
          <ImgSliderBox arrImgs={imgArr} hideDelete />
          <PreviewTabs
            onChangeTab={(selectedTab) => this.setState({ selectedTab })}
            disbaleAdoptQs
          />
          {selectedTab === 1 && petprofiledetails && (
            <PP petprofiledetails={petprofiledetails} />
          )}
          {selectedTab === 2 && petmedicalSummary && (
            <Medical petmedicalSummary={petmedicalSummary} />
          )}
          {selectedTab === 3 && petstory && <Story petstory={petstory} />}
        </ScrollView>
      </SafeAreaView>
    );
  }

  componentWillUnmount() {
    this.props.resetPetDetails();
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colours.white,
  },
  scrollView: {
    paddingBottom: 100,
    marginTop: 20,
    paddingHorizontal: 20,
  },
  respondView: {
    backgroundColor: colours.teal,
    borderRadius: 10,
    height: 160,
    padding: 20,
    marginHorizontal: 20,
  },
  txtBold: {
    color: colours.white,
    fontSize: 16,
    fontFamily: fonts.PoppinsSemiBold,
    marginBottom: 20,
  },
  txtUrActions: {
    color: colours.white,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
    marginBottom: 20,
  },
  rowView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  iconRound: {
    height: ICON_SIZE * 2,
    width: ICON_SIZE * 2,
    borderRadius: ICON_SIZE,
    backgroundColor: colours.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  img: (iconSize) => ({
    height: iconSize,
    width: iconSize,
    tintColor: colours.teal,
  }),
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  doFinalApproval: (reqObj) => dispatch(doFinalApproval(reqObj)),
  getPetDetails: (petId) => dispatch(getPetDetails(petId)),
  resetPetDetails: () => dispatch(resetPetDetails()),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(FinalApprovalComponent);
