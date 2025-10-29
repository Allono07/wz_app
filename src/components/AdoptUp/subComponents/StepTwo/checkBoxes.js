import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import {
  setIsVaccination,
  setIsDewormed,
  setIsNeutered,
} from '../../../../actions/createPetProfile';
import colours from '../../../../constants/colours';
import { connect } from 'react-redux';
import { RADIO_CHECKED, RADIO_UNCHECKED } from '../../../../assets/images';
import fonts from '../../../../constants/fonts';

class CheckBoxes extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isVaccinated: props.cppReducer.isVaccination,
      isDewormed: props.cppReducer.isDewormed,
      isNeutered: props.cppReducer.isNeutered,
    };
  }

  componentDidMount() {
    if (__DEV__) {
      this.setState(
        {
          isVaccinated: true,
          isDewormed: true,
          isNeutered: true,
        },
        () => {
          this.props.setIsVaccination(true);
          this.props.setIsDewormed(true);
          this.props.setIsNeutered(true);
        }
      );
    }
  }

  setIsVacc = (aBool) => {
    this.setState({ isVaccinated: aBool }, () => {
      this.props.setIsVaccination(aBool);
    });
  };

  setIsDeworm = (aBool) => {
    this.setState({ isDewormed: aBool }, () => {
      this.props.setIsDewormed(aBool);
    });
  };

  setIsNeu = (aBool) => {
    this.setState({ isNeutered: aBool }, () => {
      this.props.setIsNeutered(aBool);
    });
  };

  renderVacc() {
    const { isVaccinated } = this.state;
    return (
      <View>
        <Text style={style.txtOption}>Vaccination*</Text>
        <TouchableOpacity
          style={style.rowView}
          onPress={() => this.setIsVacc(true)}
        >
          <Image
            source={isVaccinated === true ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>Yes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={style.rowView}
          onPress={() => this.setIsVacc(false)}
        >
          <Image
            source={isVaccinated === false ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>No</Text>
        </TouchableOpacity>
      </View>
    );
  }

  renderDewormed() {
    const { isDewormed } = this.state;
    return (
      <View>
        <Text style={style.txtOption}>Dewormed*</Text>
        <TouchableOpacity
          style={style.rowView}
          onPress={() => this.setIsDeworm(true)}
        >
          <Image
            source={isDewormed === true ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>Yes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={style.rowView}
          onPress={() => this.setIsDeworm(false)}
        >
          <Image
            source={isDewormed === false ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>No</Text>
        </TouchableOpacity>
      </View>
    );
  }

  renderNeutered() {
    const { isNeutered } = this.state;
    return (
      <View>
        <Text style={style.txtOption}>Neutered*</Text>
        <TouchableOpacity
          style={style.rowView}
          onPress={() => this.setIsNeu(true)}
        >
          <Image
            source={isNeutered === true ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>Yes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={style.rowView}
          onPress={() => this.setIsNeu(false)}
        >
          <Image
            source={isNeutered === false ? RADIO_CHECKED : RADIO_UNCHECKED}
            style={style.imgRadio}
          />
          <Text style={style.title}>No</Text>
        </TouchableOpacity>
      </View>
    );
  }

  render() {
    return (
      <View style={{ marginLeft: 10 }}>
        {this.renderVacc()}
        {this.renderDewormed()}
        {this.renderNeutered()}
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
    paddingHorizontal: 10,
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

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  setIsVaccination: (bool) => dispatch(setIsVaccination(bool)),
  setIsDewormed: (bool) => dispatch(setIsDewormed(bool)),
  setIsNeutered: (bool) => dispatch(setIsNeutered(bool)),
});

export default connect(mapStateToPros, mapDispatchToPros)(CheckBoxes);
