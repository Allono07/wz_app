import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import {
  TICK_CIRCLE,
  TICK_CIRCLE_CHECKED,
  MANDATORY_CIRCLE,
  MANDATORY_CIRCLE_CHECKED,
} from '../../../assets/images';
import { addOrRemove } from '../../../constants/appFns';
import StepTitle from '../../AdoptUp/subComponents/title';
import styles from './styles';
import colours from '../../../constants/colours';
import ArrowBtn from '../../common/arrowBtn';
import { connect } from 'react-redux';
import {
  setAdopterBasicsQ,
  skipQsStep,
} from '../../../actions/createPetProfile';
import EventEmitter from 'react-native-eventemitter';
import Popover from 'react-native-popover-view';
import AsyncStorage from '@react-native-async-storage/async-storage';

class BasicDetails extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      questions: [],
      arrNeeded: [],
      arrMandatory: [],
      isPopOverVisible: false,
    };
  }

  componentDidMount() {
    this.checkFirstTime();
    this.getQs();
  }

  async checkFirstTime() {
    let isAQPopUpOpened = await AsyncStorage.getItem('isAQPopUpOpened');
    if (isAQPopUpOpened) {
      this.setState({ isPopOverVisible: false });
    } else {
      this.setState({ isPopOverVisible: true });
    }
  }

  async onPopoverClose() {
    await AsyncStorage.setItem('isAQPopUpOpened', 'true');
    await AsyncStorage.setItem('isAQOpened', 'true');
    this.setState({ isPopOverVisible: false });
  }

  getQs() {
    const { questionaireReducer } = this.props;
    if (
      questionaireReducer.adopterQs &&
      questionaireReducer.adopterQs.length > 0
    ) {
      const { adopterQs } = questionaireReducer;
      let questions = [];
      let arrNeeded = [];
      let arrMandatory = [];
      adopterQs.map((item) => {
        if (item.category === 'Adopter Details') {
          questions.push(item);
          if (item.selected) {
            arrNeeded.push(item.questionid);
          }
          if (item.mandatory) {
            arrMandatory.push(item.questionid);
          }
        }
      });
      this.setState({ questions, arrNeeded, arrMandatory });
    }
  }

  onNext = () => {
    this.setFinalArr();
    this.props.navigation.navigate('AdopterHome');
  };

  setFinalArr = () => {
    const { questions, arrNeeded, arrMandatory } = this.state;
    let arrResult = [];
    questions.map((item) => {
      let aObj = item;
      if (arrNeeded.includes(item.questionid)) {
        aObj.selected = true;
      } else {
        aObj.selected = false;
      }
      if (arrMandatory.includes(item.questionid)) {
        aObj.mandatory = true;
      } else {
        aObj.mandatory = false;
      }
      arrResult.push(aObj);
    });
    this.props.setAdopterBasicsQ(arrResult);
  };

  onNeeded = (item, index) => {
    let { arrMandatory } = this.state;
    let arrNeeded = addOrRemove(this.state.arrNeeded, item.questionid);
    this.setState({ arrNeeded });
    var index = arrMandatory.indexOf(item.questionid);
    if (index > -1) {
      arrMandatory.splice(index, 1);
      this.setState({ arrMandatory });
    }
  };

  onMandatory = (item, index) => {
    let arrMandatory = addOrRemove(this.state.arrMandatory, item.questionid);
    this.setState({ arrMandatory });
  };

  renderPopOver(item, index) {
    const { arrMandatory } = this.state;
    return (
      <Popover
        isVisible={this.state.isPopOverVisible}
        placement="top"
        popoverStyle={{ padding: 10 }}
        onRequestClose={() => {
          this.onPopoverClose();
        }}
        from={
          <TouchableOpacity onPress={() => this.onMandatory(item, index)}>
            <Image
              source={
                arrMandatory.includes(item.questionid)
                  ? MANDATORY_CIRCLE_CHECKED
                  : MANDATORY_CIRCLE
              }
              style={styles.img}
            />
          </TouchableOpacity>
        }
      >
        <Text style={{color: colours.txtGrey}}>Mark as a mandatory question</Text>
      </Popover>
    );
  }

  renderItem(item, index) {
    const { arrNeeded, arrMandatory } = this.state;
    return (
      <View style={styles.rowView} key={index.toString()}>
        <View>
          <Text style={styles.title}>{item.question}</Text>
          {item.options ? (
            <Text style={styles.txtOptions}>
              Options:{' '}
              {item.options.map((oItem, oIndex) => {
                return (
                  <Text key={oIndex.toString()}>
                    {oItem}
                    {oIndex !== item.options.length - 1 ? ',' : ''}{' '}
                  </Text>
                );
              })}
            </Text>
          ) : null}
        </View>
        <View style={styles.optionsView}>
          <TouchableOpacity onPress={() => this.onNeeded(item, index)}>
            <Image
              source={
                arrNeeded.includes(item.questionid)
                  ? TICK_CIRCLE_CHECKED
                  : TICK_CIRCLE
              }
              style={styles.img}
            />
          </TouchableOpacity>
          {arrNeeded.includes(item.questionid) ? (
            index === 0 ? (
              this.renderPopOver(item, index)
            ) : (
              <TouchableOpacity onPress={() => this.onMandatory(item, index)}>
                <Image
                  source={
                    arrMandatory.includes(item.questionid)
                      ? MANDATORY_CIRCLE_CHECKED
                      : MANDATORY_CIRCLE
                  }
                  style={styles.img}
                />
              </TouchableOpacity>
            )
          ) : null}
        </View>
      </View>
    );
  }

  renderList() {
    const { questions } = this.state;
    return (
      <>
        {questions.map((item, index) => {
          return this.renderItem(item, index);
        })}
      </>
    );
  }

  render() {
    return (
      <>
        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        >
          <StepTitle step={11} />
          <View style={styles.container}>{this.renderList()}</View>
        </ScrollView>
        <ArrowBtn bgColor={colours.teal} onPress={() => this.onNext()} />
      </>
    );
  }
}

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  setAdopterBasicsQ: (arrQs) => dispatch(setAdopterBasicsQ(arrQs)),
  skipQsStep: () => dispatch(skipQsStep()),
});

export default connect(mapStateToPros, mapDispatchToPros)(BasicDetails);
