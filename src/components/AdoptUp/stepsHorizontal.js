import React from 'react';
import { View, Text, ImageBackground, StatusBar } from 'react-native';
import { BG_DOG_CAT } from '../../assets/images';
import colours from '../../constants/colours';
import ArrowBtn from '../common/arrowBtn';
import StepIndicator from 'react-native-step-indicator';
import { connect } from 'react-redux';
import styles from './styleHorizontal';
import EventEmitter from 'react-native-eventemitter';
import AppHeader from '../common/header';

const labels = [
  `Pet${'\n'}Profile`,
  `Medical${'\n'}Details`,
  `Pet's${'\n'}Story`,
  `Add${'\n'}Pictures`,
  `Adoption${'\n'}Questions`,
];

class StepsHorizontalComponent extends React.Component {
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

  renderStepZero() {
    const { petName } = this.props.cppReducer;
    return (
      <>
        <Text numberOfLines={0} style={styles.title}>
          Update {petName}'s Medical Details
        </Text>
        {/* check font size */}
        <Text numberOfLines={0} style={styles.desc}>
          Sharing accurate health information will help in finding the most
          suitable family.
        </Text>
        <Text numberOfLines={0} style={styles.desc}>
          Please ensure the pet is neutered once they cross a year as you plan
          to put the pet up for adoption.
        </Text>
      </>
    );
  }

  renderStepOne() {
    const { petName } = this.props.cppReducer;
    return (
      <>
        <Text numberOfLines={0} style={styles.title}>
          Update {petName}'s Story
        </Text>
        <Text numberOfLines={0} style={styles.desc}>
          A powerful story will
          <Text style={{ fontWeight: 'bold' }}> increase</Text> the chances of
          getting the perfect family for {petName}
        </Text>
        <Text numberOfLines={0} style={styles.desc}>
          Write away!
        </Text>
      </>
    );
  }

  renderStepTwo() {
    return (
      <>
        <Text numberOfLines={0} style={styles.title}>
          Add Heartwarming Pictures
        </Text>
        <Text numberOfLines={0} style={styles.desc}>
          A picture is worth a thousand words...
        </Text>
      </>
    );
  }

  renderStepThree() {
    return (
      <>
        <Text numberOfLines={0} style={styles.title}>
          Update Your Adoption Questionaire
        </Text>
        <Text numberOfLines={0} style={styles.desc}>
          Select questions that will help you find the perfect pet parents!
        </Text>
        <Text numberOfLines={0} style={styles.desc}>
          These questions will be saved so that you can
          <Text style={{ fontWeight: 'bold' }}> reuse</Text> them in the future
        </Text>
      </>
    );
  }

  renderStepFour() {
    const { petName } = this.props.cppReducer;
    return (
      <>
        <Text numberOfLines={0} style={styles.title}>
          Let's Do One Last Review...
        </Text>
        <Text numberOfLines={0} style={styles.desc}>
          You can now review all the details and put {petName} for{' '}
          <Text style={{ fontWeight: 'bold' }}> adoption</Text>
        </Text>
      </>
    );
  }

  renderBody() {
    const { currentStep } = this.state;
    if (currentStep == 0) {
      return this.renderStepZero();
    } else if (currentStep == 1) {
      return this.renderStepOne();
    } else if (currentStep == 2) {
      return this.renderStepTwo();
    } else if (currentStep == 3) {
      return this.renderStepThree();
    } else {
      return this.renderStepFour();
    }
  }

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
        }}
      >
        <Text style={{ width: 200 }}> </Text>
      </View>
    );
  }

  render() {
    const { currentStep } = this.state;
    StatusBar.setBarStyle('light-content');
    return (
      <>
        <ImageBackground
          source={BG_DOG_CAT}
          style={styles.imgBg(0.8)}
          imageStyle={{ opacity: 0.2 }}
        >
          <AppHeader
            navigation={this.props.navigation}
            iconColor={colours.white}
          />
          <StepIndicator
            customStyles={styles.customStyles}
            currentPosition={currentStep}
            labels={labels}
            renderStepIndicator={(step) => this.renderStepIndicator(step)}
          />
          <View style={styles.body}>{this.renderBody()}</View>
        </ImageBackground>
        {this.renderFooter()}
      </>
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
)(StepsHorizontalComponent);
