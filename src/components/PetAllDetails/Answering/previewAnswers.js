import React from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { connect } from 'react-redux';
import {
  saveAnswers,
  saveAdoptionInterests,
} from '../../../actions/answeringActions';
import styles from './styles';
import ArrowBtn from '../../common/arrowBtn';
import colours from '../../../constants/colours';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import { RADIO_CHECKED, RADIO_UNCHECKED } from '../../../assets/images';
import AppLoader from '../../common/appLoader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppHeader from '../../common/header';

class APreviewComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      petOwnerName: props.route.params.petOwnerName,
      loading: false,
      qsList: props.answeringReducer.qsList,
      qsListErr: null,
      arrBasicsQs: [],
      arrHomeQs: [],
      arrManageQs: [],
      isPickerOpen: false,
      saveAnswers: null,
      saveAnswersErr: null,
    };
  }

  componentDidMount() {
    this.sortAns();
    this.saveAnsInState();
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    let { loading, saveAnswers, saveAnswersErr } = prevState;
    const { answeringReducer } = nextProps;
    if (answeringReducer.loading != loading) {
      loading = answeringReducer.loading;
    }
    if (answeringReducer.saveAnswers != saveAnswers) {
      saveAnswers = answeringReducer.saveAnswers;
    }
    if (answeringReducer.saveAnswersErr != saveAnswersErr) {
      saveAnswersErr = answeringReducer.saveAnswersErr;
    }
    return { loading, saveAnswers, saveAnswersErr };
  }

  componentDidUpdate(prevProps, prevState) {
    let { saveAnswers, saveAnswersErr } = this.state;
    if (saveAnswers && saveAnswers != prevState.saveAnswers) {
      this.goToSuccessScreen(saveAnswers);
    } else if (saveAnswersErr && saveAnswersErr != prevState.saveAnswersErr) {
      Alert.alert('', saveAnswersErr);
    }
  }

  goToSuccessScreen(saveAnswers) {
    this.props.navigation.navigate('SubmitAnsSuccess', {
      imgUrl: saveAnswers.petProfImageUrl,
      petName: saveAnswers.petname,
      userName: saveAnswers.userName,
    });
  }

  sortAns() {
    const { qsList } = this.state;
    let arrBasicsQs = [];
    let arrHomeQs = [];
    let arrManageQs = [];
    qsList.map((item) => {
      if (!!item.adoptionQuestions.questionCategory) {
        if (item.adoptionQuestions.questionCategory === 'Adopter Details') {
          arrBasicsQs.push(item);
        } else if (
          item.adoptionQuestions.questionCategory === 'Adopter Home Details'
        ) {
          arrHomeQs.push(item);
        } else if (
          item.adoptionQuestions.questionCategory === 'Pet Management Details'
        ) {
          arrManageQs.push(item);
        }
      }
    });
    this.setState({ arrBasicsQs, arrHomeQs, arrManageQs });
  }

  saveAnsInState() {
    const { enteredAnswers } = this.props.answeringReducer;
    if (enteredAnswers) {
      Object.keys(enteredAnswers).map((aKey) => {
        this.setState({ [aKey]: enteredAnswers[aKey] });
      });
    }
  }

  showPicker = () => {
    this.setState({ isPickerOpen: true });
  };

  onSelectDate = (dateObj, item) => {
    this.setState({
      selectedDate: dateObj.date,
      isPickerOpen: false,
      [item.adoptionQuestions.id]: moment(dateObj.date).valueOf(),
    });
    this.saveAnsInStore(
      item.adoptionQuestions.id,
      moment(dateObj.date).valueOf()
    );
  };

  onSelectOptions = (option, item) => {
    this.setState({
      [item.adoptionQuestions.id]: option.id,
    });
    this.saveAnsInStore(item.adoptionQuestions.id, option.id);
  };

  saveAnsInStore = (key, value) => {
    let aObj = this.props.answeringReducer.enteredAnswers;
    if (!aObj) {
      aObj = {};
    }
    let merged = {
      ...aObj,
      ...{
        [key]: value,
      },
    };
    this.props.saveAnswers(merged);
  };

  onNext = async () => {
    const { enteredAnswers } = this.props.answeringReducer;
    if (!enteredAnswers) {
      Alert.alert('', 'Please enter answers');
      return;
    }
    const { qsList } = this.state;
    let outArr = [];
    qsList.map((item) => {
      let aObj = {
        question: item.adoptionQuestions.id,
      };
      if (
        item.adoptionQuestions.questionType === 'RADIO BUTTON' ||
        item.adoptionQuestions.questionType === 'RADIO-BUTTON'
      ) {
        aObj.answerId = enteredAnswers[item.adoptionQuestions.id];
      } else {
        aObj.textAnswer = enteredAnswers[item.adoptionQuestions.id];
      }
      outArr.push(aObj);
    });
    let userId = await AsyncStorage.getItem('userId');
    let reqObj = {
      petId: this.props.route.params.petId,
      interestUserId: userId,
      applicationQuestionAnswerData: outArr,
    };
    this.props.saveAdoptionInterests(reqObj);
  };

  renderOptionsQs(item) {
    return (
      <>
        <Text style={styles.txtQs}>
          {item.adoptionQuestions.question}
          {item.mandatory && '*'}
        </Text>
        {item.adoptionAnswers.map((aItem) => {
          return (
            <TouchableOpacity
              style={styles.rowView}
              onPress={() => this.onSelectOptions(aItem, item)}
            >
              <Image
                source={
                  this.state[item.adoptionQuestions.id] === aItem.id
                    ? RADIO_CHECKED
                    : RADIO_UNCHECKED
                }
                style={styles.imgRadio}
              />
              <Text style={styles.optionsTitle}>{aItem.value}</Text>
            </TouchableOpacity>
          );
        })}
      </>
    );
  }

  renderDateQs(item) {
    const { isPickerOpen, selectedDate } = this.state;
    return (
      <>
        <Text style={styles.txtQs}>
          {item.adoptionQuestions.question}
          {item.mandatory && '*'}
        </Text>
        <TouchableOpacity onPress={() => this.showPicker()}>
          <Text style={styles.txtValue}>
            {selectedDate
              ? moment(selectedDate).format('DD-MM-YYYY')
              : 'Select'}
          </Text>
        </TouchableOpacity>
        <DatePickerModal
          locale="en"
          mode="single"
          visible={isPickerOpen}
          onDismiss={() => this.onDismissSingle()}
          date={selectedDate ? new Date(selectedDate) : new Date()}
          onConfirm={(date) => this.onDismissSingle()}
          validRange={{
            endDate: new Date(),
          }}
          onChange={(date) => this.onSelectDate(date, item)}
          saveLabelDisabled={false}
          label="Select date"
          startYear={2000}
          endYear={moment().year()}
        />
      </>
    );
  }

  renderNumberQs(item) {
    return (
      <>
        <Text style={styles.txtQs}>
          {item.adoptionQuestions.question}
          {item.mandatory && '*'}
        </Text>
        <TextInput
          style={styles.input}
          value={this.state[item.adoptionQuestions.id] || ''}
          onChangeText={(text) => {
            this.setState({ [item.adoptionQuestions.id]: text });
            this.saveAnsInStore(item.adoptionQuestions.id, text);
          }}
          keyboardType="numeric"
          textAlignVertical="top"
          multiline={true}
          underlineColorAndroid="transparent"
        />
      </>
    );
  }

  renderMultiLineTextQs(item) {
    return (
      <>
        <Text style={styles.txtQs}>
          {item.adoptionQuestions.question}
          {item.mandatory && '*'}
        </Text>
        <TextInput
          style={styles.multiInput}
          value={this.state[item.adoptionQuestions.id] || ''}
          autoCorrect={false}
          onChangeText={(text) => {
            this.setState({ [item.adoptionQuestions.id]: text });
            this.saveAnsInStore(item.adoptionQuestions.id, text);
          }}
          textAlignVertical="top"
          multiline={true}
          underlineColorAndroid="transparent"
        />
      </>
    );
  }

  renderTextQs(item) {
    return (
      <>
        <Text style={styles.txtQs}>
          {item.adoptionQuestions.question}
          {item.mandatory && '*'}
        </Text>
        <TextInput
          style={styles.input}
          autoCorrect={false}
          value={this.state[item.adoptionQuestions.id] || ''}
          onChangeText={(text) => {
            this.setState({ [item.adoptionQuestions.id]: text });
            this.saveAnsInStore(item.adoptionQuestions.id, text);
          }}
          textAlignVertical="top"
          multiline={true}
          underlineColorAndroid="transparent"
        />
      </>
    );
  }

  renderQs(arr) {
    return (
      <View>
        {arr.map((item) => {
          if (item.adoptionQuestions.questionType === 'TEXT') {
            return this.renderTextQs(item);
          } else if (item.adoptionQuestions.questionType === 'MULTILINE_TEXT') {
            return this.renderMultiLineTextQs(item);
          } else if (item.adoptionQuestions.questionType === 'NUMBER') {
            return this.renderNumberQs(item);
          } else if (item.adoptionQuestions.questionType === 'DATE') {
            return this.renderDateQs(item);
          } else if (
            item.adoptionQuestions.questionType === 'RADIO BUTTON' ||
            item.adoptionQuestions.questionType === 'RADIO-BUTTON'
          ) {
            return this.renderOptionsQs(item);
          }
          return <Text>{item.adoptionQuestions.question}-dummy</Text>;
        })}
      </View>
    );
  }

  render() {
    const { arrBasicsQs, arrHomeQs, arrManageQs, loading, petOwnerName } =
      this.state;
    return (
      <>
        <AppLoader loading={loading} />
        <AppHeader
          navigation={this.props.navigation}
          title="Application Questionaire"
        />
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}
        >
          <Text style={styles.titleWOPadding}>
            What would {petOwnerName} like to know about you?
          </Text>
          {arrBasicsQs.length > 0 && this.renderQs(arrBasicsQs)}
          <Text style={[styles.titleWOPadding, { marginTop: 40 }]}>
            What {petOwnerName} would like to know about your home?
          </Text>
          {arrHomeQs.length > 0 && this.renderQs(arrHomeQs)}
          <Text style={[styles.titleWOPadding, { marginTop: 40 }]}>
            How do you plan to manage the pet?
          </Text>
          {arrManageQs.length > 0 && this.renderQs(arrManageQs)}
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
  saveAnswers: (reqObj) => dispatch(saveAnswers(reqObj)),
  saveAdoptionInterests: (reqObj) => dispatch(saveAdoptionInterests(reqObj)),
});

export default connect(mapStateToPros, mapDispatchToPros)(APreviewComponent);
