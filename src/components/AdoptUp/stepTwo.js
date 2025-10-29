import React from 'react';
import { StyleSheet, StatusBar, Alert } from 'react-native';
import colours from '../../constants/colours';
import ArrowBtn from '../common/arrowBtn';
import AdoptionHeader from './subComponents/header';
import { connect } from 'react-redux';
import EventEmitter from 'react-native-eventemitter';
import CheckBoxes from './subComponents/StepTwo/checkBoxes';
import { SafeAreaView } from 'react-native-safe-area-context';

class StepTwoComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  onNext = () => {
    const { isDewormed, isNeutered, isVaccination } = this.props.cppReducer;
    if (isDewormed === null || isNeutered === null || isVaccination === null) {
      Alert.alert('', 'Please fill all mandatory fields');
    } else {
      this.onNavigate();
    }
  };

  onNavigate = () => {
    setTimeout(() => {
      EventEmitter.emit('updateStep', true);
      const { useradoptionflag } = this.props.homeReducer;
      if (useradoptionflag) {
        this.props.navigation.navigate('StepsVertical');
      } else {
        this.props.navigation.navigate('StepsHorizontal');
      }
    }, 500);
  };

  render() {
    StatusBar.setBarStyle('dark-content');
    return (
      <SafeAreaView style={style.container} edges={['top']}>
        <AdoptionHeader
          navigation={this.props.navigation}
          step={2}
          title="Medical Details"
        />
        <CheckBoxes />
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
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({});

export default connect(mapStateToPros, mapDispatchToPros)(StepTwoComponent);
