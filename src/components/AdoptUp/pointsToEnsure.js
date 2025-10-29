// import
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import { connect } from 'react-redux';
import ArrowBtn from '../common/arrowBtn';
import { CHECK_BOX, CHECK_BOX_CHECKED } from '../../assets/images';
import { getConfigValue } from '../../constants/appFns';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppHeader from '../common/header';

class PointsToEnsureComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      agreeTnc: false,
    };
  }

  onNext = () => {
    if (!this.state.agreeTnc) {
      Alert.alert('', 'Please agree to our terms of adoption');
    } else {
      this.props.navigation.navigate('AdoptionLoading');
    }
  };

  renderPoint1() {
    const { petName } = this.props.cppReducer;
    return (
      <Text style={{ marginBottom: 20, textAlign: 'left' }}>
        <Text style={style.txtNumber}>1. </Text>
        <Text style={style.txtNormal}>Please do </Text>
        <Text style={style.txtBold}>not engage with breeders.</Text>
        <Text style={style.txtNormal}>
          This application is intended exclusively for non-breeding individuals
          or entities. The can limit the{' '}
        </Text>
        <Text style={style.txtBold}>risk of {petName} getting abused.</Text>
      </Text>
    );
  }

  renderPoint2() {
    return (
      <Text style={{ marginBottom: 20, textAlign: 'left' }}>
        <Text style={style.txtNumber}>2. </Text>
        <Text style={style.txtNormal}>
          When you finalise a home for your pet,{' '}
        </Text>
        <Text style={style.txtBold}>please stay in regular touch </Text>
        <Text style={style.txtNormal}>
          with the adopter like home visits, video calls, etc. to be certain
          that no harm has come to your pet.
        </Text>
      </Text>
    );
  }

  renderPoint3() {
    return (
      <Text style={{ marginBottom: 20, textAlign: 'left' }}>
        <Text style={style.txtNumber}>3. </Text>
        <Text style={style.txtNormal}>This application </Text>
        <Text style={style.txtBold}>does not facilitate </Text>
        <Text style={style.txtNormal}>or endorse any form of </Text>
        <Text style={style.txtBold}>monetory transactions </Text>
        <Text style={style.txtNormal}>while adopting a pet.</Text>
      </Text>
    );
  }

  renderPoint4() {
    return (
      <Text style={{ marginBottom: 20, textAlign: 'left' }}>
        <Text style={style.txtNumber}>4. </Text>
        <Text style={style.txtNormal}>It is </Text>
        <Text style={style.txtBold}>mandatory </Text>
        <Text style={style.txtNormal}>
          for all pets made available for adoption to undergo the process of
          neutering.
        </Text>
      </Text>
    );
  }

  renderPoint5() {
    return (
      <Text style={{ marginBottom: 20, textAlign: 'left' }}>
        <Text style={style.txtNumber}>5. </Text>
        <Text style={style.txtNormal}>
          Users who adopt juvenile pets that are not eligible for immediate
          neutering are required to ensure the pet's{' '}
        </Text>
        <Text style={style.txtBold}>neutering within one year, </Text>
        <Text style={style.txtNormal}>
          in accordance with the regulations set forth by the Animal Welfare
          Association of India.
        </Text>
      </Text>
    );
  }

  renderBody() {
    const { petName } = this.props.cppReducer;
    return (
      <ScrollView contentContainerStyle={style.container} bounces={false}>
        <Text style={style.txtTile}>
          Please keep the below pointers in mind to ensure {petName} gets a safe
          home.
        </Text>
        {this.renderPoint1()}
        {this.renderPoint2()}
        {this.renderPoint3()}
        {this.renderPoint4()}
        {this.renderPoint5()}
      </ScrollView>
    );
  }

  renderTnC() {
    const { agreeTnc } = this.state;
    return (
      <View style={style.checksView}>
        <TouchableOpacity
          onPress={() => {
            this.setState({ agreeTnc: !agreeTnc });
          }}
        >
          <Image
            source={agreeTnc ? CHECK_BOX_CHECKED : CHECK_BOX}
            style={style.imgCheck}
          />
        </TouchableOpacity>
        <Text style={style.txtOption}>
          By proceeding you agree to our{' '}
          <Text
            style={{ textDecorationLine: 'underline', color: colours.teal }}
            onPress={() => {
              let aUrl = getConfigValue('TERMS_OF_ADOPTION');
              this.props.navigation.navigate('WebScreen', {
                url: aUrl,
              });
            }}
          >
            terms of adoption
          </Text>
        </Text>
      </View>
    );
  }

  render() {
    StatusBar.setBarStyle('dark-content');
    return (
      <SafeAreaView style={{ marginBottom: 50 }}>
        <AppHeader navigation={this.props.navigation} />
        <ScrollView
          bounces={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          {this.renderBody()}
          {this.renderTnC()}
        </ScrollView>
        <ArrowBtn bgColor={colours.teal} onPress={() => this.onNext()} />
      </SafeAreaView>
    );
  }
}

const style = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  txtNumber: {
    color: colours.teal,
    fontSize: 24,
    fontWeight: 'bold',
  },
  txtNormal: {
    color: colours.black,
    fontSize: 14,
    fontFamily: fonts.PoppinsRegular,
  },
  txtBold: {
    color: colours.teal,
    fontSize: 14,
    fontFamily: fonts.PoppinsSemiBold,
  },
  img: {
    height: 200,
    width: 200,
    alignSelf: 'center',
    tintColor: colours.teal,
    marginVertical: 10,
  },
  txtTile: {
    color: colours.txtGrey,
    fontSize: 18,
    fontFamily: fonts.PoppinsSemiBold,
    marginTop: 40,
    marginBottom: 40,
  },
  checksView: {
    // flex: 1,
    marginLeft: 20,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  txtOption: {
    color: colours.black,
    marginTop: 10,
    fontSize: 10,
    marginLeft: 10,
    fontFamily: fonts.PoppinsRegular,
  },
  imgCheck: {
    width: 30,
    height: 30,
    tintColor: colours.txtGrey,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(PointsToEnsureComponent);
