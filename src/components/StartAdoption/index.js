import React from 'react';
import { View, Text, StyleSheet, ScrollView, Platform } from 'react-native';
import RoundedBtn from '../common/roundedBtn';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import AppHeader from '../common/header';
import { SafeAreaView } from 'react-native-safe-area-context';

class StartAdoptionComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  onPressAdopt = async () => {
    this.props.navigation.navigate('AdoptUpSteps');
  };

  onPressFind = async () => {};

  renderPoint1() {
    return (
      <Text style={{ marginBottom: 20 }}>
        <Text style={style.txtNumber}>1. </Text>
        <Text style={style.txtNormal}>
          This application is solely for individuals or entities that{' '}
        </Text>
        <Text style={style.txtBold}>do not breed animals</Text>
      </Text>
    );
  }

  renderPoint2() {
    return (
      <Text style={{ marginBottom: 20 }}>
        <Text style={style.txtNumber}>2. </Text>
        <Text style={style.txtNormal}>This application </Text>
        <Text style={style.txtBold}>does not facilitate </Text>
        <Text style={style.txtNormal}>or endorse any form of </Text>
        <Text style={style.txtBold}>monetory transactions </Text>
        <Text style={style.txtNormal}>while adopting a pet.</Text>
      </Text>
    );
  }

  renderPoint3() {
    return (
      <Text style={{ marginBottom: 20 }}>
        <Text style={style.txtNumber}>3. </Text>
        <Text style={style.txtNormal}>It is </Text>
        <Text style={style.txtBold}>mandatory </Text>
        <Text style={style.txtNormal}>
          for all pets made available for adoption to undergo the process of
          neutering.
        </Text>
      </Text>
    );
  }

  renderPoint4() {
    return (
      <Text style={{ marginBottom: 20 }}>
        <Text style={style.txtNumber}>4. </Text>
        <Text style={style.txtNormal}>
          Users who adopt juvenile pets that are not eligible for immediate
          neutering are required to ensure the pet's{' '}
        </Text>
        <Text style={style.txtBold}>neutering within one year, </Text>
        <Text style={style.txtNormal}>
          in accordance with the regulationsset forth by the Animal Welfare
          Association of India.
        </Text>
      </Text>
    );
  }

  renderBody() {
    return (
      <ScrollView contentContainerStyle={style.container} bounces={false}>
        <Text style={style.txtImp}>IMPORTANT READ</Text>
        {this.renderPoint1()}
        {this.renderPoint2()}
        {this.renderPoint3()}
        {this.renderPoint4()}
        <View style={{ height: Platform.OS === 'android' ? 100 : 200 }} />
        <Text style={style.txtPut}>Put your pet up for adoption</Text>
        <RoundedBtn
          title="Get Started"
          // title="Find A Family"
          bgColor={colours.teal}
          txtColor={colours.white}
          onPress={() => this.onPressAdopt()}
          fontSize={18}
          marginBottom={10}
        />
      </ScrollView>
    );
  }

  render() {
    return (
      <SafeAreaView style={{ backgroundColor: colours.white, flex: 1 }}>
        <AppHeader
          navigation={this.props.navigation}
          title="Manage Adoptions"
        />
        {this.renderBody()}
      </SafeAreaView>
    );
  }
}

const style = StyleSheet.create({
  container: {
    // alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  txtNumber: {
    color: colours.teal,
    fontSize: 12,
    fontFamily: fonts.PoppinsSemiBold,
  },
  txtNormal: {
    color: colours.txtGrey,
    fontSize: 14,
    fontFamily: fonts.PoppinsRegular,
  },
  txtBold: {
    color: colours.teal,
    fontSize: 14,
    fontFamily: fonts.PoppinsSemiBold,
  },
  txtPut: {
    color: colours.teal,
    fontSize: 14,
    fontFamily: fonts.PoppinsSemiBold,
    textAlign: 'center',
    marginBottom: 20,
  },
  img: {
    height: 200,
    width: 200,
    alignSelf: 'center',
    tintColor: colours.teal,
    marginVertical: 10,
  },
  txtImp: {
    color: colours.black,
    textAlign: 'center',
    fontSize: 22,
    fontFamily: fonts.PoppinsSemiBold,
    marginBottom: 20,
  },
});

export default StartAdoptionComponent;
