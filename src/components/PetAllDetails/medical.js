import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import colours from '../../constants/colours';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from './styles';
import { RADIO_CHECKED, RADIO_UNCHECKED } from '../../assets/images';
import fonts from '../../constants/fonts';

class Medical extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  renderVaccination(vaccinated) {
    return (
      <>
        <Text style={style.txtOption}>Vaccination</Text>
        <View style={style.rowView}>
          <Image
            source={vaccinated === true ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>Yes</Text>
        </View>
        <View style={style.rowView}>
          <Image
            source={vaccinated === false ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>No</Text>
        </View>
      </>
    );
  }

  renderDewormed(dewormed) {
    return (
      <>
        <Text style={style.txtOption}>Dewormed</Text>
        <View style={style.rowView}>
          <Image
            source={dewormed === true ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>Yes</Text>
        </View>
        <View style={style.rowView}>
          <Image
            source={dewormed === false ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>No</Text>
        </View>
      </>
    );
  }

  renderNeutered(neutured) {
    return (
      <>
        <Text style={style.txtOption}>Neutered</Text>
        <View style={style.rowView}>
          <Image
            source={neutured === true ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>Yes</Text>
        </View>
        <View style={style.rowView}>
          <Image
            source={neutured === false ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>No</Text>
        </View>
      </>
    );
  }

  render() {
    const { petmedicalSummary } = this.props;
    const { vaccinated, dewormed, neutured } = petmedicalSummary;
    return (
      <View>
        {this.renderVaccination(vaccinated)}
        {this.renderDewormed(dewormed)}
        {this.renderNeutered(neutured)}
      </View>
    );
  }
}

const style = StyleSheet.create({
  rowView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 10,
  },
  title: {
    color: colours.teal,
    marginLeft: 10,
    marginRight: 50,
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.fFamilyFormValue,
  },
  imgRadio: {
    width: 20,
    height: 20,
    tintColor: colours.teal,
  },
  txtOption: {
    color: colours.txtGrey,
    fontSize: 18,
    fontFamily: fonts.PoppinsMedium,
    marginTop: 20,
  },
});

export default Medical;
