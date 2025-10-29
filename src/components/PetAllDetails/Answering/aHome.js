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
import { saveAnswers } from '../../../actions/answeringActions';
import styles from './styles';
import ArrowBtn from '../../common/arrowBtn';
import colours from '../../../constants/colours';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import { RADIO_CHECKED, RADIO_UNCHECKED } from '../../../assets/images';
import AppHeader from '../../common/header';
import { SafeAreaView } from 'react-native-safe-area-context';

class AHomeComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      petOwnerName: props.route.params.petOwnerName,
      qsList: props.answeringReducer.qsList,
      qsListErr: null,
      arrQs: [],
      isPickerOpen: false,
    };
  }

  componentDidMount() {
    this.sortAns();
  }

  sortAns() {
    const { qsList } = this.state;
    let arrQs = [];
    qsList.map((item) => {
      if (
        !!item.adoptionQuestions.questionCategory &&
        item.adoptionQuestions.questionCategory === 'Adopter Home Details'
      ) {
        arrQs.push(item);
      }
    });
    this.setState({ arrQs });
  }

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

  onNext = () => {
    const { arrQs, petOwnerName } = this.state;
    let isMandatoryEmpty = false;
    arrQs.map((item) => {
      if (item.mandatory && !this.state[item.adoptionQuestions.id]) {
        isMandatoryEmpty = true;
      }
    });
    if (isMandatoryEmpty) {
      Alert.alert('', 'One or more mandatory fields have not been updated.');
    } else {
      this.props.navigation.navigate('AManage', {
        petId: this.props.route.params.petId,
        petOwnerName,
      });
    }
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
          value={this.state[item.adoptionQuestions.id] || ''}
          autoCorrect={false}
          onChangeText={(text) => {
            this.setState({ [item.adoptionQuestions.id]: text });
            this.saveAnsInStore(item.adoptionQuestions.id, text);
          }}
          textAlignVertical="top"
          underlineColorAndroid="transparent"
        />
      </>
    );
  }

  renderQs() {
    const { arrQs } = this.state;
    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={{ paddingBottom: 100, marginHorizontal: 20 }}
      >
        {arrQs.map((item) => {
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
      </ScrollView>
    );
  }

  renderTitle() {
    return (
      <Text style={styles.title}>
        What {this.state.petOwnerName} would like to know about your home?
      </Text>
    );
  }

  renderEmptyList() {
    return (
      <View style={styles.emptyView}>
        <Text style={styles.emptyViewTxt}>
          There are no questions in this category. You can proceed
        </Text>
      </View>
    );
  }

  render() {
    const { arrQs } = this.state;
    return (
      <>
        <SafeAreaView style={styles.container}>
          <AppHeader
            navigation={this.props.navigation}
            title="Application Questionaire"
          />
          {this.renderTitle()}
          {arrQs && arrQs.length > 0 ? this.renderQs() : this.renderEmptyList()}
        </SafeAreaView>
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
});

export default connect(mapStateToPros, mapDispatchToPros)(AHomeComponent);
