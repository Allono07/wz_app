import React from 'react';
import { View, Text, ImageBackground } from 'react-native';
import { BG_DOG_CAT } from '../../assets/images';
import colours from '../../constants/colours';
import ArrowBtn from '../common/arrowBtn';
import StepIndicator from 'react-native-step-indicator';
import { connect } from 'react-redux';
import styles from './styleHorizontal';
import EventEmitter from 'react-native-eventemitter';
import AppHeader from '../common/header';

const labels = [
  '   Pet Profile',
  '   Medical Details',
  "   Pet's Story",
  '   Add Pictures',
  '   Adoption Questionaire',
];

class StepsVerticalComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      currentStep: 0,
    };
  }

  componentDidMount() {
    this.calculateStep();
    let callback = (v) => {
      this.calculateStep();
    };
    EventEmitter.on('updateStep', callback);
  }

  calculateStep() {
    const {
      age,
      isVaccination,
      isDewormed,
      isNeutered,
      story,
      arrImgs,
      arrBasicsQ,
      arrHomeQ,
      arrManageQ,
      isStorySkipped,
      isPhotosSkipped,
      isQsSkipped,
    } = this.props.cppReducer;
    let currentStep = 0;
    if (age) {
      currentStep = 0;
    }
    if (isVaccination != null || isDewormed != null || isNeutered != null) {
      currentStep = 1;
    }
    if (story || isStorySkipped) {
      currentStep = 2;
    }
    if ((arrImgs && arrImgs.length > 0) || isPhotosSkipped) {
      currentStep = 3;
    }
    if (
      (arrBasicsQ && arrBasicsQ.length > 0) ||
      (arrHomeQ && arrHomeQ.length > 0) ||
      (arrManageQ && arrManageQ.length > 0) ||
      isQsSkipped
    ) {
      currentStep = 4;
    }
    this.setState({ currentStep });
  }

  onNext = () => {
    const { currentStep } = this.state;
    if (currentStep == 0) {
      this.props.navigation.navigate('StepTwo');
    } else if (currentStep == 1) {
      this.props.navigation.navigate('StepStory');
    } else if (currentStep == 2) {
      this.props.navigation.navigate('MultiImg');
    } else if (currentStep == 3) {
      this.props.navigation.navigate('AdopterBasics');
    } else {
      this.props.navigation.navigate('Preview');
    }
  };

  renderFooter() {
    return (
      <View style={styles.footer}>
        <ArrowBtn
          bgColor={colours.teal}
          onPress={() => this.onNext()}
          hideShadow
        />
      </View>
    );
  }

  renderStepIndicator(step) {
    const { currentStep } = this.state;
    const { isStorySkipped, isPhotosSkipped, isQsSkipped } =
      this.props.cppReducer;
    let bgColor = colours.white;
    if (currentStep >= step.position) {
      bgColor = colours.tabTeal;
    }
    if (step.position === 2 && isStorySkipped) {
      bgColor = colours.grey;
    } else if (step.position === 3 && isPhotosSkipped) {
      bgColor = colours.grey;
    } else if (step.position === 4 && isQsSkipped) {
      bgColor = colours.grey;
    }
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: bgColor,
          // backgroundColor: step.position !== 1 ? colours.teal : colours.grey,
        }}
      >
        <Text style={{ width: 200 }}> </Text>
      </View>
    );
  }

  render() {
    const { currentStep } = this.state;
    return (
      <ImageBackground
        source={BG_DOG_CAT}
        style={styles.imgBg(0.8)}
        imageStyle={{ opacity: 0.2 }}
      >
        <AppHeader
          navigation={this.props.navigation}
          iconColor={colours.white}
        />
        <View
          style={{
            flex: 1,
            paddingLeft: 40,
            paddingBottom: 100,
          }}
        >
          <StepIndicator
            direction="vertical"
            customStyles={styles.customStylesVertical}
            currentPosition={currentStep}
            labels={labels}
            renderStepIndicator={(step) => this.renderStepIndicator(step)}
          />
        </View>
        {this.renderFooter()}
      </ImageBackground>
    );
  }
}

export const mapStateToPros = (state) => {
  return {
    cppReducer: state.cppReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  setAge: (age) => dispatch(setAge(age)),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(StepsVerticalComponent);
