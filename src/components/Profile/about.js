import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { SafeAreaView } from 'react-native-safe-area-context';
import colours from '../../constants/colours';
import AppHeader from '../common/header';
import fonts from '../../constants/fonts';
import { getConfigValue } from '../../constants/appFns';

class AboutComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  goToTnC = () => {
    let aUrl = getConfigValue('TERMS_OF_SERVICE');
    this.props.navigation.navigate('WebScreen', {
      url: aUrl,
    });
  };

  goToPP = () => {
    let aUrl = getConfigValue('PRIVACY_POLICY');
    this.props.navigation.navigate('WebScreen', {
      url: aUrl,
    });
  };

  goToToA = () => {
    let aUrl = getConfigValue('TERMS_OF_ADOPTION');
    this.props.navigation.navigate('WebScreen', {
      url: aUrl,
    });
  };

  renderToS() {
    return (
      <TouchableOpacity onPress={() => this.goToTnC()} style={style.rowView}>
        <Text style={style.label}>Terms of Service</Text>
        <Icon name={'chevron-right'} color={colours.teal} size={20} />
      </TouchableOpacity>
    );
  }

  renderPP() {
    return (
      <TouchableOpacity onPress={() => this.goToPP()} style={style.rowView}>
        <Text style={style.label}>Privacy Policy</Text>
        <Icon name={'chevron-right'} color={colours.teal} size={20} />
      </TouchableOpacity>
    );
  }

  renderToA() {
    return (
      <TouchableOpacity onPress={() => this.goToToA()} style={style.rowView}>
        <Text style={style.label}>Terms of Adoption</Text>
        <Icon name={'chevron-right'} color={colours.teal} size={20} />
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <SafeAreaView style={style.container} edges={['top']}>
        <AppHeader navigation={this.props.navigation} />
        <View style={style.fields}>
          {this.renderToS()}
          {this.renderPP()}
          {this.renderToA()}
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
  fields: {
    marginHorizontal: 40,
    marginTop: 20,
  },
  rowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    marginBottom: 40,
  },

  label: {
    color: colours.txtGrey,
    fontSize: 18,
    fontFamily: fonts.PoppinsMedium,
  },
});

export default AboutComponent;
