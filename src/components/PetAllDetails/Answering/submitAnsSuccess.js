import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colours from '../../../constants/colours';
import fonts from '../../../constants/fonts';
import RoundedBtn from '../../common/roundedBtn';
import { PET_PLACEHOLDER } from '../../../assets/images';
import { connect } from 'react-redux';
import { resetPetDetails } from '../../../actions/petDetailsActions';
import FastImage from 'react-native-fast-image';
import { goToHome } from '../../../Navigation';

class SubmitAnsSuccessComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  onNext() {
    this.props.resetPetDetails();
    setTimeout(() => {
      goToHome();
    }, 1000);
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
            You have taken the first step to make a difference in{' '}
            {params.petName}'s life - thank you!
          </Text>
          <Text style={style.txt}>
            You will be notified once {params.userName} responds to your
            application.
          </Text>
          <RoundedBtn
            title="Got it!"
            bgColor={colours.tabTeal}
            txtColor={colours.white}
            onPress={() => this.onNext()}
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
    width: '80%',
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
  resetPetDetails: () => dispatch(resetPetDetails()),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(SubmitAnsSuccessComponent);
