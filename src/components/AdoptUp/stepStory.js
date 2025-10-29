import React from 'react';
import {
  Alert,
  Text,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { connect } from 'react-redux';
import colours from '../../constants/colours';
import AdoptionHeader from './subComponents/header';
import StoryInput from './subComponents/StepStory/storyInput';
import StepTitle from './subComponents/title';
import ArrowBtn from '../common/arrowBtn';
import EventEmitter from 'react-native-eventemitter';
import { skipStoryStep } from '../../actions/createPetProfile';
import fonts from '../../constants/fonts';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('screen').height;

class StepStoryComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  onSkip = () => {
    this.props.skipStoryStep();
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

  onNext = () => {
    const { cppReducer, homeReducer } = this.props;
    let aStory = '';
    if (cppReducer.story) {
      aStory = cppReducer.story.trim();
    }
    if (aStory.length <= 0) {
      Alert.alert('', 'Please add story');
    } else {
      EventEmitter.emit('updateStep', true);
      const { useradoptionflag } = homeReducer;
      if (useradoptionflag) {
        this.props.navigation.navigate('StepsVertical');
      } else {
        this.props.navigation.navigate('StepsHorizontal');
      }
    }
  };

  render() {
    const { cppReducer } = this.props;
    StatusBar.setBarStyle('dark-content');
    return (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        enabled
        keyboardVerticalOffset={Platform.select({ ios: 20, android: 500 })}
      >
        <SafeAreaView style={style.container} edges={['top']}>
          <AdoptionHeader
            navigation={this.props.navigation}
            step={3}
            title="Pet's Story"
          />
          <TouchableOpacity style={style.btnSkip} onPress={() => this.onSkip()}>
            <Text style={style.txtSkip}>Skip</Text>
          </TouchableOpacity>
          <ScrollView
            bounces={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 10 }}
          >
            <StepTitle step={3} petName={cppReducer.petName} />
            <StoryInput />
          </ScrollView>
          <ArrowBtn bgColor={colours.teal} onPress={() => this.onNext()} />
        </SafeAreaView>
      </KeyboardAvoidingView>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: colours.white,
  },
  title: {
    color: colours.teal,
    fontSize: 14,
    marginTop: 20,
  },
  input: {
    marginTop: 20,
    padding: 20,
    borderBottomColor: colours.transparent,
    borderBottomWidth: 1,
    backgroundColor: colours.txtBg,
    height: screenHeight * 0.5,
    borderRadius: 20,
  },
  btnSkip: {
    alignSelf: 'flex-end',
  },
  txtSkip: {
    fontWeight: '500',
    marginRight: 10,
    fontSize: 16,
    fontFamily: fonts.PoppinsMedium,
    color: colours.teal,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  skipStoryStep: () => dispatch(skipStoryStep()),
});

export default connect(mapStateToPros, mapDispatchToPros)(StepStoryComponent);
