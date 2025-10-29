import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { connect } from 'react-redux';
import {
  getInterestAnswers,
  respondToInterest,
} from '../../actions/manageAdoptions';
import AppHeader from '../common/header';
import colours from '../../constants/colours';
import {
  TICK,
  CLOSE,
  CHAT,
  RADIO_CHECKED,
  RADIO_UNCHECKED,
} from '../../assets/images';
import styles from '../PetAllDetails/Answering/styles';
import moment from 'moment';
import AppLoader from '../common/appLoader';
import fonts from '../../constants/fonts';
import { StackActions } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { goToHome } from '../../Navigation';

const ICON_SIZE = 18;

class InterestsAnswersComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      userName: props.route?.params?.userName,
      loading: false,
      adoptionStatus: null,
      interestsAnswers: null,
      interestsAnswersErr: null,
      respondToInterest: null,
      respondToInterestErr: null,
      responseBool: null,
    };
  }

  componentDidMount() {
    this.props.getInterestAnswers(this.props.route?.params?.interestid);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { manageAdoptionsReducer } = nextProps;
    let {
      loading,
      adoptionStatus,
      interestsAnswers,
      interestsAnswersErr,
      respondToInterest,
      respondToInterestErr,
    } = prevState;
    if (manageAdoptionsReducer.loading != loading) {
      loading = manageAdoptionsReducer.loading;
    }
    if (manageAdoptionsReducer.adoptionStatus != adoptionStatus) {
      adoptionStatus = manageAdoptionsReducer.adoptionStatus;
    }
    if (manageAdoptionsReducer.interestsAnswers != interestsAnswers) {
      interestsAnswers = manageAdoptionsReducer.interestsAnswers;
    }
    if (manageAdoptionsReducer.interestsAnswersErr != interestsAnswersErr) {
      interestsAnswersErr = manageAdoptionsReducer.interestsAnswersErr;
    }
    if (manageAdoptionsReducer.respondToInterest != respondToInterest) {
      respondToInterest = manageAdoptionsReducer.respondToInterest;
    }
    if (manageAdoptionsReducer.respondToInterestErr != respondToInterestErr) {
      respondToInterestErr = manageAdoptionsReducer.respondToInterestErr;
    }
    return {
      loading,
      adoptionStatus,
      interestsAnswers,
      interestsAnswersErr,
      respondToInterest,
      respondToInterestErr,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let { respondToInterest, respondToInterestErr } = this.state;
    if (respondToInterest && respondToInterest != prevState.respondToInterest) {
      this.goToScreen();
    } else if (
      respondToInterestErr &&
      respondToInterestErr != prevState.respondToInterestErr
    ) {
      Alert.alert('', respondToInterestErr);
    }
  }

  goToScreen() {
    const { userName, responseBool } = this.state;
    if (responseBool) {
      this.props.navigation.navigate('NotifiedScreen', {
        userName: userName,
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

  callRespondApi(aBool) {
    if (aBool) {
      let aObj = {
        adoptinterestid: this.props.route?.params?.interestid,
        approvalflag: aBool,
      };
      this.setState({ responseBool: aBool });
      this.props.respondToInterest(aObj);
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
              approvalflag: aBool,
            };
            this.setState({ responseBool: aBool });
            this.props.respondToInterest(aObj);
          },
        },
      ]);
    }
  }

  onChat = () => {
    const { userName } = this.state;
    let item = {
      userName,
      userImg: this.props.route?.params?.userImgUrl,
    };
    this.props.navigation.navigate('UserChat', {
      item,
      interestId: this.props.route?.params?.interestid,
    });
  };

  renderOptionsQs(item) {
    return (
      <>
        <Text style={styles.txtQs}>{item.adoptionQuestions.question}</Text>
        {item.adoptionAnswers.map((aItem) => {
          return (
            <View style={styles.rowView}>
              <Image
                source={
                  item.adoptionInterestAnswers &&
                  item.adoptionInterestAnswers.adoptionAnswerId === aItem.id
                    ? RADIO_CHECKED
                    : RADIO_UNCHECKED
                }
                style={style.imgRadio}
              />
              <Text style={styles.optionsTitle}>{aItem.value}</Text>
            </View>
          );
        })}
      </>
    );
  }

  renderDateQs(item) {
    return (
      <>
        <Text style={styles.txtQs}>{item.adoptionQuestions.question}</Text>
        <Text style={styles.txtValue}>{moment().format('DD-MM-YYYY')}</Text>
      </>
    );
  }

  renderNumberQs(item) {
    let aTxt = '';
    if (
      item.adoptionInterestAnswers &&
      item.adoptionInterestAnswers.textanswer
    ) {
      aTxt = item.adoptionInterestAnswers.textanswer;
    }
    return (
      <>
        <Text style={styles.txtQs}>
          {item.adoptionQuestions.question}
          {item.mandatory && '*'}
        </Text>
        <TextInput
          editable={false}
          value={aTxt}
          style={styles.input}
          keyboardType="numeric"
          textAlignVertical="top"
          multiline={true}
          underlineColorAndroid="transparent"
        />
      </>
    );
  }

  renderMultiLineTextQs(item) {
    let aTxt = '';
    if (
      item.adoptionInterestAnswers &&
      item.adoptionInterestAnswers.textanswer
    ) {
      aTxt = item.adoptionInterestAnswers.textanswer;
    }
    return (
      <>
        <Text style={styles.txtQs}>{item.adoptionQuestions.question}</Text>
        <TextInput
          editable={false}
          value={aTxt}
          style={styles.multiInput}
          autoCorrect={false}
          textAlignVertical="top"
          multiline={true}
          underlineColorAndroid="transparent"
        />
      </>
    );
  }

  renderTextQs(item) {
    let aTxt = '';
    if (
      item.adoptionInterestAnswers &&
      item.adoptionInterestAnswers.textanswer
    ) {
      aTxt = item.adoptionInterestAnswers.textanswer;
    }
    return (
      <>
        <Text style={styles.txtQs}>{item.adoptionQuestions.question}</Text>
        <TextInput
          editable={false}
          value={aTxt}
          style={styles.input}
          autoCorrect={false}
          onChangeText={(text) => {}}
          textAlignVertical="top"
          multiline={true}
          underlineColorAndroid="transparent"
        />
      </>
    );
  }

  renderQs() {
    const { interestsAnswers } = this.state;
    if (!interestsAnswers) return null;
    return (
      <ScrollView
        bounces={false}
        contentContainerStyle={{ paddingBottom: 300 }}
        showsVerticalScrollIndicator={false}
      >
        {interestsAnswers.map((item) => {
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
        })}
      </ScrollView>
    );
  }

  renderRespondView() {
    const { userName } = this.state;
    return (
      <View style={style.respondView}>
        <Text style={style.txtBold}>Please respond to {userName}</Text>
        <Text style={style.txtUrActions}>
          {userName} will be notified accordingly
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

  renderRespondedView() {
    const { userName } = this.state;
    return (
      <View style={style.respondView}>
        <Text style={style.txtBold}>Awaiting {userName}'s confirmation</Text>
        <Text style={style.txtUrActions}>You have approved {userName}</Text>
        <View style={style.rowView}>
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
    const { adoptionStatus } = this.state;
    return (
      <SafeAreaView style={style.container}>
        <AppLoader loading={this.state.loading} />
        <AppHeader
          title="Application Form"
          navigation={this.props.navigation}
        />
        <View style={{ paddingHorizontal: 20 }}>
          {adoptionStatus !== 'Approved'
            ? this.renderRespondView()
            : this.renderRespondedView()}
          {this.renderQs()}
        </View>
      </SafeAreaView>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: colours.white,
  },
  respondView: {
    backgroundColor: colours.teal,
    borderRadius: 10,
    height: 160,
    padding: 20,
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
  imgRadio: {
    width: 20,
    height: 20,
    tintColor: colours.teal,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getInterestAnswers: (interestid) => dispatch(getInterestAnswers(interestid)),
  respondToInterest: (reqObj) => dispatch(respondToInterest(reqObj)),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(InterestsAnswersComponent);
