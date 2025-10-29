import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import StepTitle from '../AdoptUp/subComponents/title';
import { connect } from 'react-redux';
import styles from '../AdopterPreference/subComponents/styles';
import {
  TICK_CIRCLE,
  TICK_CIRCLE_CHECKED,
  MANDATORY_CIRCLE,
  MANDATORY_CIRCLE_CHECKED,
  PENCIL,
} from '../../assets/images';
import { addOrRemove } from '../../constants/appFns';
import { getAdopterQs, saveAdopterQs } from '../../actions/questionaireActions';
import AppLoader from '../common/appLoader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import { SafeAreaView } from 'react-native-safe-area-context';
import Popover from 'react-native-popover-view';
import AppHeader from '../common/header';

class AdoptionQuestionaireComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      isEditable: false,
      arrBasicsQs: [],
      arrBasicsNeeded: [],
      arrBasicsMandatory: [],
      arrHomeQs: [],
      arrHomeNeeded: [],
      arrHomeMandatory: [],
      arrManageQs: [],
      arrManageNeeded: [],
      arrManageMandatory: [],
      isPopOverVisible: false,
    };
  }

  componentDidMount() {
    this.getQs();
    this.checkFirstTime();
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { questionaireReducer } = nextProps;
    let { loading, saveQs, saveQsErr } = prevState;
    if (questionaireReducer.loading != loading) {
      loading = questionaireReducer.loading;
    }
    if (questionaireReducer.saveQs != saveQs) {
      saveQs = questionaireReducer.saveQs;
    }
    if (questionaireReducer.saveQsErr != saveQsErr) {
      saveQsErr = questionaireReducer.saveQsErr;
    }
    return {
      loading,
      saveQs,
      saveQsErr,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let { saveQs, saveQsErr } = this.state;
    if (saveQs && saveQs != prevState.saveQs) {
      this.callQsApi();
      this.props.navigation.pop();
    } else if (saveQsErr && saveQsErr != prevState.saveQsErr) {
      // show error
    }
  }

  async checkFirstTime() {
    let isAQPopUpOpened = await AsyncStorage.getItem('isAQPopUpOpened');
    let isFirstTimeAndHideEditBtn =
      this.props.route?.params?.isFirstTimeAndHideEditBtn;
    if (isAQPopUpOpened) {
      this.setState({ isPopOverVisible: false });
    } else {
      this.setState({ isPopOverVisible: true });
    }
    if (isFirstTimeAndHideEditBtn) {
      this.setState({ isEditable: true });
    }
  }

  async onPopoverClose() {
    await AsyncStorage.setItem('isAQPopUpOpened', 'true');
    this.setState({ isPopOverVisible: false });
  }

  onEditClick = () => {
    this.setState({ isEditable: true });
  };

  callQsApi = async () => {
    this.props.getAdopterQs();
  };

  saveQsApi = async (adoptionQuestionsSelected) => {
    this.props.saveAdopterQs({ adoptionQuestionsSelected });
  };

  getQs() {
    const { questionaireReducer } = this.props;
    if (
      questionaireReducer.adopterQs &&
      questionaireReducer.adopterQs.length > 0
    ) {
      const { adopterQs } = questionaireReducer;
      let arrBasicsQs = [];
      let arrBasicsNeeded = [];
      let arrBasicsMandatory = [];
      let arrHomeQs = [];
      let arrHomeNeeded = [];
      let arrHomeMandatory = [];
      let arrManageQs = [];
      let arrManageNeeded = [];
      let arrManageMandatory = [];
      adopterQs.map((item) => {
        if (item.category === 'Adopter Details') {
          arrBasicsQs.push(item);
          if (item.selected) {
            arrBasicsNeeded.push(item.questionid);
          }
          if (item.mandatory) {
            arrBasicsMandatory.push(item.questionid);
          }
        }
        if (item.category === 'Adopter Home Details') {
          arrHomeQs.push(item);
          if (item.selected) {
            arrHomeNeeded.push(item.questionid);
          }
          if (item.mandatory) {
            arrHomeMandatory.push(item.questionid);
          }
        }
        if (item.category === 'Pet Management Details') {
          arrManageQs.push(item);
          if (item.selected) {
            arrManageNeeded.push(item.questionid);
          }
          if (item.mandatory) {
            arrManageMandatory.push(item.questionid);
          }
        }
      });
      this.setState({
        arrBasicsQs,
        arrBasicsNeeded,
        arrBasicsMandatory,
        arrHomeQs,
        arrHomeNeeded,
        arrHomeMandatory,
        arrManageQs,
        arrManageNeeded,
        arrManageMandatory,
      });
    }
  }

  onSave() {
    let adoptionQuestionsSelected = [];
    const {
      arrBasicsQs,
      arrBasicsNeeded,
      arrBasicsMandatory,
      arrHomeQs,
      arrHomeNeeded,
      arrHomeMandatory,
      arrManageQs,
      arrManageNeeded,
      arrManageMandatory,
    } = this.state;
    arrBasicsQs.map((item) => {
      let aObj = {
        questionid: item.questionid,
      };
      if (arrBasicsNeeded.includes(item.questionid)) {
        aObj['selected'] = true;
      } else {
        aObj['selected'] = false;
      }
      if (arrBasicsMandatory.includes(item.questionid)) {
        aObj['mandatory'] = true;
      } else {
        aObj['mandatory'] = false;
      }
      adoptionQuestionsSelected.push(aObj);
    });
    arrHomeQs.map((item) => {
      let aObj = {
        questionid: item.questionid,
      };
      if (arrHomeNeeded.includes(item.questionid)) {
        aObj['selected'] = true;
      } else {
        aObj['selected'] = false;
      }
      if (arrHomeMandatory.includes(item.questionid)) {
        aObj['mandatory'] = true;
      } else {
        aObj['mandatory'] = false;
      }
      adoptionQuestionsSelected.push(aObj);
    });
    arrManageQs.map((item) => {
      let aObj = {
        questionid: item.questionid,
      };
      if (arrManageNeeded.includes(item.questionid)) {
        aObj['selected'] = true;
      } else {
        aObj['selected'] = false;
      }
      if (arrManageMandatory.includes(item.questionid)) {
        aObj['mandatory'] = true;
      } else {
        aObj['mandatory'] = false;
      }
      adoptionQuestionsSelected.push(aObj);
    });
    this.saveQsApi(adoptionQuestionsSelected);
  }

  onNeeded = (item, index) => {
    let arrManageNeeded = addOrRemove(
      this.state.arrManageNeeded,
      item.questionid
    );
    this.setState({ arrManageNeeded });
    let { arrManageMandatory } = this.state;
    var index = arrManageMandatory.indexOf(item.questionid);
    if (index > -1) {
      arrManageMandatory.splice(index, 1);
      this.setState({ arrManageMandatory });
    }
  };

  onMandatory = (item, index) => {
    let arrManageMandatory = addOrRemove(
      this.state.arrManageMandatory,
      item.questionid
    );
    this.setState({ arrManageMandatory });
  };

  onHomeNeeded = (item, index) => {
    let arrHomeNeeded = addOrRemove(this.state.arrHomeNeeded, item.questionid);
    this.setState({ arrHomeNeeded });
    let { arrHomeMandatory } = this.state;
    var index = arrHomeMandatory.indexOf(item.questionid);
    if (index > -1) {
      arrHomeMandatory.splice(index, 1);
      this.setState({ arrHomeMandatory });
    }
  };

  onHomeMandatory = (item, index) => {
    let arrHomeMandatory = addOrRemove(
      this.state.arrHomeMandatory,
      item.questionid
    );
    this.setState({ arrHomeMandatory });
  };

  onBasicsMandatory = (item, index) => {
    let arrBasicsMandatory = addOrRemove(
      this.state.arrBasicsMandatory,
      item.questionid
    );
    this.setState({ arrBasicsMandatory });
  };

  onBasicsNeeded = (item, index) => {
    let { arrBasicsMandatory } = this.state;
    let arrBasicsNeeded = addOrRemove(
      this.state.arrBasicsNeeded,
      item.questionid
    );
    this.setState({ arrBasicsNeeded });
    var index = arrBasicsMandatory.indexOf(item.questionid);
    if (index > -1) {
      arrBasicsMandatory.splice(index, 1);
      this.setState({ arrBasicsMandatory });
    }
  };

  renderManageItem(item, index) {
    const { arrManageNeeded, arrManageMandatory, isEditable } = this.state;
    return (
      <View style={styles.rowView}>
        <View>
          <Text style={styles.title} numberOfLines={0}>
            {item.question}
          </Text>
          {item.options ? (
            <Text style={styles.txtOptions}>
              Options:{' '}
              {item.options.map((oItem, index) => {
                return (
                  <Text>
                    {oItem}
                    {index !== item.options.length - 1 ? ',' : ''}{' '}
                  </Text>
                );
              })}
            </Text>
          ) : null}
        </View>
        <View style={styles.optionsView}>
          <TouchableOpacity
            onPress={() => this.onNeeded(item, index)}
            disabled={!isEditable}
          >
            <Image
              source={
                arrManageNeeded.includes(item.questionid)
                  ? TICK_CIRCLE_CHECKED
                  : TICK_CIRCLE
              }
              style={styles.img}
            />
          </TouchableOpacity>
          {arrManageNeeded.includes(item.questionid) ? (
            <TouchableOpacity
              onPress={() => this.onMandatory(item, index)}
              disabled={!isEditable}
            >
              <Image
                source={
                  arrManageMandatory.includes(item.questionid)
                    ? MANDATORY_CIRCLE_CHECKED
                    : MANDATORY_CIRCLE
                }
                style={styles.img}
              />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    );
  }

  renderManageList() {
    const { arrManageQs } = this.state;
    return (
      <>
        {arrManageQs.map((item, index) => {
          return this.renderManageItem(item, index);
        })}
      </>
    );
  }

  renderHomeItem(item, index) {
    const { arrHomeNeeded, arrHomeMandatory, isEditable } = this.state;
    return (
      <View style={styles.rowView}>
        <View>
          <Text style={styles.title}>{item.question}</Text>
          {item.options ? (
            <Text style={styles.txtOptions}>
              Options:{' '}
              {item.options.map((oItem, index) => {
                return (
                  <Text>
                    {oItem}
                    {index !== item.options.length - 1 ? ',' : ''}{' '}
                  </Text>
                );
              })}
            </Text>
          ) : null}
        </View>
        <View style={styles.optionsView}>
          <TouchableOpacity
            onPress={() => this.onHomeNeeded(item, index)}
            disabled={!isEditable}
          >
            <Image
              source={
                arrHomeNeeded.includes(item.questionid)
                  ? TICK_CIRCLE_CHECKED
                  : TICK_CIRCLE
              }
              style={styles.img}
            />
          </TouchableOpacity>
          {arrHomeNeeded.includes(item.questionid) ? (
            <TouchableOpacity
              onPress={() => this.onHomeMandatory(item, index)}
              disabled={!isEditable}
            >
              <Image
                source={
                  arrHomeMandatory.includes(item.questionid)
                    ? MANDATORY_CIRCLE_CHECKED
                    : MANDATORY_CIRCLE
                }
                style={styles.img}
              />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    );
  }

  renderHomeList() {
    const { arrHomeQs } = this.state;
    return (
      <>
        {arrHomeQs.map((item, index) => {
          return this.renderHomeItem(item, index);
        })}
      </>
    );
  }

  renderBasicsItem(item, index) {
    const { arrBasicsNeeded, arrBasicsMandatory, isEditable } = this.state;
    return (
      <View style={styles.rowView}>
        <View>
          <Text style={styles.title}>{item.question}</Text>
          {item.options ? (
            <Text style={styles.txtOptions}>
              Options:{' '}
              {item.options.map((oItem, index) => {
                return (
                  <Text>
                    {oItem}
                    {index !== item.options.length - 1 ? ',' : ''}{' '}
                  </Text>
                );
              })}
            </Text>
          ) : null}
        </View>
        <View style={styles.optionsView}>
          <TouchableOpacity
            onPress={() => this.onBasicsNeeded(item, index)}
            disabled={!isEditable}
          >
            <Image
              source={
                arrBasicsNeeded.includes(item.questionid)
                  ? TICK_CIRCLE_CHECKED
                  : TICK_CIRCLE
              }
              style={styles.img}
            />
          </TouchableOpacity>
          {arrBasicsNeeded.includes(item.questionid) ? (
            <Popover
              isVisible={this.state.isPopOverVisible && index == 0}
              placement="top"
              popoverStyle={{ padding: 10 }}
              onRequestClose={() => {
                this.onPopoverClose();
              }}
              from={
                <TouchableOpacity
                  onPress={() => this.onBasicsMandatory(item, index)}
                  disabled={!isEditable}
                >
                  <Image
                    source={
                      arrBasicsMandatory.includes(item.questionid)
                        ? MANDATORY_CIRCLE_CHECKED
                        : MANDATORY_CIRCLE
                    }
                    style={styles.img}
                  />
                </TouchableOpacity>
              }
            >
              <Text style={{ color: colours.txtGrey }}>
                Mark as a mandatory question
              </Text>
            </Popover>
          ) : null}
        </View>
      </View>
    );
  }

  renderBasicsList() {
    const { arrBasicsQs } = this.state;
    return (
      <>
        {arrBasicsQs.map((item, index) => {
          return this.renderBasicsItem(item, index);
        })}
      </>
    );
  }

  renderButtons() {
    return (
      <View style={style.btnView}>
        <TouchableOpacity onPress={() => this.getQs()}>
          <Text style={style.btnTxt}>Undo</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => this.onSave()}>
          <Text style={style.btnTxt}>Save</Text>
        </TouchableOpacity>
      </View>
    );
  }

  renderEditButton() {
    return (
      <TouchableOpacity onPress={() => this.onEditClick()} style={style.icon}>
        <Image source={PENCIL} style={style.editImg} />
      </TouchableOpacity>
    );
  }

  render() {
    const { isEditable, loading } = this.state;
    return (
      <SafeAreaView style={style.container} edges={['top']}>
        <AppLoader loading={loading} />
        <AppHeader
          navigation={this.props.navigation}
          title="Adoption Questionaire"
        />
        {!isEditable ? this.renderEditButton() : this.renderButtons()}
        <ScrollView
          contentContainerStyle={style.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <StepTitle step={11} />
          <View style={{ height: 50 }} />
          {this.renderBasicsList()}
          <StepTitle step={12} />
          <View style={{ height: 50 }} />
          {this.renderHomeList()}
          <StepTitle step={13} />
          <View style={{ height: 50 }} />
          {this.renderManageList()}
        </ScrollView>
      </SafeAreaView>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colours.white,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
    backgroundColor: colours.white,
  },
  btnView: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  btnTxt: {
    marginRight: 20,
    color: colours.teal,
    fontSize: 16,
    fontFamily: fonts.PoppinsRegular,
  },
  icon: {
    backgroundColor: colours.white,
    height: 30,
    width: 30,
    alignSelf: 'flex-end',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    marginRight: 20,
    marginBottom: 10,
    shadowColor: colours.emperor,
    shadowOffset: {
      height: 1,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 1,
  },
  editImg: {
    height: 20,
    width: 20,
    tintColor: colours.teal,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getAdopterQs: () => dispatch(getAdopterQs()),
  saveAdopterQs: (reqObj) => dispatch(saveAdopterQs(reqObj)),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(AdoptionQuestionaireComponent);
