import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
  Animated,
} from 'react-native';
import colours from '../../../constants/colours';
import { connect } from 'react-redux';
import AdoptionHeader from '../subComponents/header';
import ArrowBtn from '../../common/arrowBtn';
import ImgSliderBox from './imgSliderBox';
import PreviewTabs from './previewTabs';
import DOB from '../subComponents/StepOne/dob';
import Age from '../subComponents/StepOne/age';
import Gender from '../subComponents/StepOne/gender';
import HealthConditions from '../subComponents/StepOne/healthConditions';
import SpecialCare from '../subComponents/StepOne/specialCare';
import PetImage from '../subComponents/StepOne/petImage';
import PetName from '../subComponents/StepOne/petName';
import Species from '../subComponents/StepOne/species';
import SubSpecies from '../subComponents/StepOne/subSpecies';
import StoryInput from '../subComponents/StepStory/storyInput';
import PreviewPref from './previewPref';
import fonts from '../../../constants/fonts';
import CheckBoxes from '../subComponents/StepTwo/checkBoxes';
import { SafeAreaView } from 'react-native-safe-area-context';

class PreviewComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedTab: 1,
      arrBasicsQ: [],
      arrHomeQ: [],
      arrManageQ: [],
      isVaccinated: props.cppReducer.isVaccination,
      isDewormed: props.cppReducer.isDewormed,
      isNeutered: props.cppReducer.isNeutered,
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

  onChangeTab = (selectedTab) => {
    this.setState({ selectedTab });
  };

  onDeleteImg = (index) => {};

  onPrefChanged = (arrBasicsQ, arrHomeQ, arrManageQ) => {
    this.setState({ arrBasicsQ, arrHomeQ, arrManageQ });
  };

  onNext = () => {
    if (this.props.cppReducer.arrImgs.length <= 0) {
      this.startShakeAnimation();
      Alert.alert('', 'Please add atleast one image ');
    } else {
      this.props.navigation.navigate('PointsToEnsure');
    }
  };

  renderStepOne() {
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
    const { selectedTab, arrBasicsQ, arrHomeQ, arrManageQ } = this.state;
    const zoomAnimationStyle = {
      transform: [{ scale: this.scaleValue }],
    };
    return (
      <SafeAreaView style={style.container} edges={['top']}>
        <AdoptionHeader
          navigation={this.props.navigation}
          title="Preview"
          hideStep={true}
        />
        <ScrollView
          bounces={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 10 }}
        >
          <Animated.View style={zoomAnimationStyle}>
            <ImgSliderBox
              onDeleteImg={(index) => this.onDeleteImg(index)}
              navigation={this.props.navigation}
            />
          </Animated.View>
          <PreviewTabs
            onChangeTab={(selectedTab) => this.onChangeTab(selectedTab)}
            navigation={this.props.navigation}
          />
          {selectedTab === 1 ? this.renderStepOne() : null}
          {selectedTab === 2 ? this.renderStepTwo() : null}
          {selectedTab === 3 ? this.renderStepStory() : null}
          {selectedTab === 4 ? (
            <PreviewPref
              arrBasicsQ={arrBasicsQ}
              arrHomeQ={arrHomeQ}
              arrManageQ={arrManageQ}
              onPrefChanged={(arrBasics, arrHome, arrManage) =>
                this.onPrefChanged(arrBasics, arrHome, arrManage)
              }
            />
          ) : null}
          <View style={{ height: 40 }} />
        </ScrollView>
        <ArrowBtn bgColor={colours.teal} onPress={() => this.onNext()} />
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

export const mapDispatchToPros = (dispatch) => ({});

export default connect(mapStateToPros, mapDispatchToPros)(PreviewComponent);
