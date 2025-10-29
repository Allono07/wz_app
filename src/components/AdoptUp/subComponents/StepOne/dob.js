import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colours from '../../../../constants/colours';
import styles from '../style';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import { connect } from 'react-redux';
import { setDob } from '../../../../actions/createPetProfile';
import fonts from '../../../../constants/fonts';

class DOB extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isPickerOpen: false,
      selectedDob: props.cppReducer.dob ? props.cppReducer.dob : null,
    };
  }

  showPicker = () => {
    this.setState({ isPickerOpen: true });
  };

  onSelectDate = (dateObj) => {
    this.setState({ selectedDob: dateObj.date, isPickerOpen: false }, () => {
      this.props.setDob(moment(dateObj.date).valueOf());
    });
  };

  onDismissSingle = () => {
    this.setState({ isPickerOpen: false });
  };

  renderDate() {
    const { selectedDob } = this.state;

    return (
      <TouchableOpacity onPress={() => this.showPicker()} style={style.rowView}>
        <View>
          <Text style={style.txtValue}>
            {selectedDob ? moment(selectedDob).format('DD-MM-YYYY') : 'Select'}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  renderOldDate() {
    let date = '';
    let month = '';
    let year = '';
    const { selectedDob } = this.state;
    if (selectedDob) {
      date = moment(selectedDob).date();
      month = moment(selectedDob).month();
      year = moment(selectedDob).year();
    }
    return (
      <TouchableOpacity onPress={() => this.showPicker()} style={style.rowView}>
        <View style={style.txtBorder(false)}>
          <Text style={style.txtValue}>{date}</Text>
        </View>
        <Text style={style.txtNormal}>Day</Text>
        <View style={style.txtBorder(false)}>
          <Text style={style.txtValue}>{month}</Text>
        </View>
        <Text style={style.txtNormal}>Month</Text>
        <View style={style.txtBorder(true)}>
          <Text style={style.txtValue}>{year}</Text>
        </View>
        <Text style={style.txtNormal}>Year</Text>
      </TouchableOpacity>
    );
  }

  render() {
    const { isPickerOpen, selectedDob } = this.state;
    return (
      <>
        <View style={style.rowView}>
          <DatePickerModal
            locale="en"
            mode="single"
            visible={isPickerOpen}
            onDismiss={() => this.onDismissSingle()}
            date={selectedDob ? new Date(selectedDob) : new Date()}
            onConfirm={(date) => this.onDismissSingle()}
            validRange={{
              endDate: new Date(),
            }}
            onChange={(date) => this.onSelectDate(date)}
            saveLabelDisabled={false}
            label="Select date"
            startYear={2000}
            endYear={moment().year()}
          />
          <Text style={styles.subTitle}>Date Of Birth</Text>
        </View>
        {this.renderDate()}
      </>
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
  imgView: {
    marginTop: 36,
    marginLeft: 20,
    width: 30,
    height: 30,
    borderWidth: 1,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colours.teal,
  },
  img: {
    width: 20,
    height: 20,
  },
  txtBorder: (isYear) => ({
    width: isYear ? 50 : 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colours.teal,
    marginRight: 5,
    marginLeft: isYear ? -10 : 0,
    alignItems: 'center',
    justifyContent: 'center',
  }),
  txtValue: {
    color: colours.teal,
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.fFamilyFormValue,
    textDecorationLine: 'underline',
  },
  txtNormal: {
    color: colours.teal,
    marginRight: 60,
  },
});

export const mapStateToPros = (state) => {
  return {
    cppReducer: state.cppReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  setDob: (dob) => dispatch(setDob(dob)),
});

export default connect(mapStateToPros, mapDispatchToPros)(DOB);
