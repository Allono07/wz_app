import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import RoundedBtn from '../common/roundedBtn';
import { connect } from 'react-redux';
import { respondToInterest } from '../../actions/manageAdoptions';
import FastImage from 'react-native-fast-image';
import { PET_PLACEHOLDER } from '../../assets/images';

class ConfirmAdoptionComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      respondToInterest: null,
      respondToInterestErr: null,
    };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { manageAdoptionsReducer } = nextProps;
    let { loading, respondToInterest, respondToInterestErr } = prevState;
    if (manageAdoptionsReducer.loading != loading) {
      loading = manageAdoptionsReducer.loading;
    }
    if (manageAdoptionsReducer.respondToInterest != respondToInterest) {
      respondToInterest = manageAdoptionsReducer.respondToInterest;
    }
    if (manageAdoptionsReducer.respondToInterestErr != respondToInterestErr) {
      respondToInterestErr = manageAdoptionsReducer.respondToInterestErr;
    }
    return {
      loading,
      respondToInterest,
      respondToInterestErr,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let { respondToInterest, respondToInterestErr } = this.state;
    if (respondToInterest && respondToInterest != prevState.respondToInterest) {
      Alert.alert('', respondToInterest);
    } else if (
      respondToInterestErr &&
      respondToInterestErr != prevState.respondToInterestErr
    ) {
      // show error
    }
  }

  respondToInterest() {
    let aObj = {
      adoptinterestid: this.props.route?.params?.interestid,
      approvalflag: true,
    };
    this.props.respondToInterest(aObj);
  }

  render() {
    const { params } = this.props.route;
    let aImg = PET_PLACEHOLDER;
    if (params.imgUrl) {
      aImg = { uri: params.imgUrl };
    }
    return (
      <View style={style.container}>
        <View style={style.centerView}>
          <FastImage source={aImg} style={style.img} />
          <Text style={style.txt}>
            By approving {params.userName}, you will not be able to approve any
            other applicants. Would you like to proceed?
          </Text>
          <RoundedBtn
            title="Proceed"
            bgColor={colours.yellow}
            borderColor={colours.yellow}
            txtColor={colours.teal}
            onPress={() => this.respondToInterest()}
          />
        </View>
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colours.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerView: {
    width: '70%',
    minHeight: 300,
    borderRadius: 20,
    backgroundColor: colours.lightTeal,
    alignItems: 'center',
  },
  img: {
    marginTop: -70,
    height: 140,
    width: 140,
    borderRadius: 70,
  },
  txt: {
    color: colours.white,
    maxWidth: '80%',
    marginTop: 20,
    marginBottom: 60,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  respondToInterest: (reqObj) => dispatch(respondToInterest(reqObj)),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(ConfirmAdoptionComponent);
