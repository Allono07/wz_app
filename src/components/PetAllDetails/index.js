import React from 'react';
import { Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { connect } from 'react-redux';
import AppLoader from '../common/appLoader';
import {
  getPetDetails,
  resetPetDetails,
} from '../../actions/petDetailsActions';
import AppHeader from '../common/header';
import ImgSliderBox from '../AdoptUp/Preview/imgSliderBox';
import PreviewTabs from '../AdoptUp/Preview/previewTabs';
import PP from './pp';
import Medical from './medical';
import Story from './story';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import { SafeAreaView } from 'react-native-safe-area-context';

class PetAllDetailsComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      petId: null,
      petDetails: null,
      petDetailsErr: null,
      selectedTab: 1,
    };
  }

  componentDidMount() {
    const { params } = this.props.route;
    if (params && params.petId) {
      this.setState({ petId: params.petId }, () => {
        this.props.getPetDetails(this.state.petId);
      });
    }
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

  onNext = () => {
    this.props.navigation.navigate('ABasics', {
      petId: this.state.petId,
      petOwnerName: this.state.petDetails.petprofiledetails.petOwnerName,
    });
  };

  renderFooter() {
    const { petDetails } = this.state;
    if (!petDetails) return null;
    let isDisabled = petDetails.isAlreadyApplied;
    return (
      <TouchableOpacity
        style={style.footerView(isDisabled)}
        onPress={() => this.onNext()}
        disabled={isDisabled}
      >
        <Text style={style.btnTitle}>
          {isDisabled ? 'You Have Already Applied' : 'Start Adoption'}
        </Text>
      </TouchableOpacity>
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
        <AppHeader title="Preview" navigation={this.props.navigation} />
        {loading ? null : (
          <>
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
            {this.renderFooter()}
          </>
        )}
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
    paddingBottom: 20,
    backgroundColor: colours.white,
  },
  scrollView: {
    paddingBottom: 100,
    paddingHorizontal: 20,
  },
  footerView: (isDisabled) => ({
    backgroundColor: isDisabled ? colours.txtGrey : colours.teal,
    borderRadius: 25,
    overflow: 'hidden',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 20,
  }),
  btnTitle: {
    color: colours.white,
    fontSize: 18,
    fontFamily: fonts.PoppinsRegular,
    paddingHorizontal: 30,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getPetDetails: (petId) => dispatch(getPetDetails(petId)),
  resetPetDetails: () => dispatch(resetPetDetails()),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(PetAllDetailsComponent);
