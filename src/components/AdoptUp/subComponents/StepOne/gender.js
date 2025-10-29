import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import colours from '../../../../constants/colours';
import styles from '../style';
import { connect } from 'react-redux';
import { setGender } from '../../../../actions/createPetProfile';
import fonts from '../../../../constants/fonts';
import { RADIO_CHECKED, RADIO_UNCHECKED } from '../../../../assets/images';

const MALE = 'Male';
const FEMALE = 'Female';

class Gender extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedGender: props.cppReducer.gender ? props.cppReducer.gender : null,
    };
  }

  onSelectMale = () => {
    this.setState({ selectedGender: MALE }, () => {
      this.props.setGender(MALE);
    });
  };

  onSelectFemale = () => {
    this.setState({ selectedGender: FEMALE }, () => {
      this.props.setGender(FEMALE);
    });
  };

  renderMale() {
    const { selectedGender } = this.state;
    return (
      <TouchableOpacity
        style={style.rowView}
        onPress={() => this.onSelectMale()}
      >
        <Image
          source={selectedGender === MALE ? RADIO_CHECKED : RADIO_UNCHECKED}
          style={style.imgRadio}
        />
        <Text style={style.title}>Male</Text>
      </TouchableOpacity>
    );
  }

  rendeFemale() {
    const { selectedGender } = this.state;
    return (
      <TouchableOpacity
        style={style.rowView}
        onPress={() => this.onSelectFemale()}
      >
        <Image
          source={selectedGender === FEMALE ? RADIO_CHECKED : RADIO_UNCHECKED}
          style={style.imgRadio}
        />
        <Text style={style.title}>Female</Text>
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <View>
        <Text style={styles.subTitle}>Gender*</Text>
        <View style={style.columnView}>
          {this.renderMale()}
          {this.rendeFemale()}
        </View>
      </View>
    );
  }
}

const style = StyleSheet.create({
  columnView: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    marginTop: 10,
    paddingLeft: 5,
  },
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
});

export const mapStateToPros = (state) => {
  return {
    cppReducer: state.cppReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  setGender: (gender) => dispatch(setGender(gender)),
});

export default connect(mapStateToPros, mapDispatchToPros)(Gender);
