import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import colours from '../../../../constants/colours';
import styles from '../style';
import SelectDropdown from 'react-native-select-dropdown';
import moment from 'moment';
import { connect } from 'react-redux';
import { setAge } from '../../../../actions/createPetProfile';
import fonts from '../../../../constants/fonts';

const optionsMonths = [
  { id: 1, value: 0, title: '0' },
  { id: 2, value: 1, title: '1' },
  { id: 3, value: 2, title: '2' },
  { id: 4, value: 3, title: '3' },
  { id: 5, value: 4, title: '4' },
  { id: 6, value: 5, title: '5' },
  { id: 7, value: 6, title: '6' },
  { id: 8, value: 7, title: '7' },
  { id: 9, value: 8, title: '8' },
  { id: 10, value: 9, title: '9' },
  { id: 11, value: 10, title: '10' },
  { id: 12, value: 11, title: '11' },
];

const optionsYears = [
  { id: 1, value: 0, title: '0' },
  { id: 2, value: 1, title: '1' },
  { id: 3, value: 2, title: '2' },
  { id: 4, value: 3, title: '3' },
  { id: 5, value: 4, title: '4' },
  { id: 6, value: 5, title: '5' },
  { id: 7, value: 6, title: '6' },
  { id: 8, value: 7, title: '7' },
  { id: 9, value: 8, title: '8' },
  { id: 10, value: 9, title: '9' },
  { id: 11, value: 10, title: '10' },
  { id: 12, value: 11, title: '11' },
  { id: 13, value: 12, title: '12' },
  { id: 14, value: 13, title: '13' },
  { id: 15, value: 14, title: '14' },
  { id: 16, value: 15, title: '15' },
  { id: 17, value: 16, title: '16' },
  { id: 18, value: 17, title: '17' },
  { id: 19, value: 18, title: '18' },
  { id: 20, value: 19, title: '19' },
];

class Age extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      defaultMonthIndex: null,
      defaultYearIndex: null,
      aMonths: null,
      aYears: null,
      selectedDob: props.cppReducer.dob ? props.cppReducer.dob : null,
    };
  }

  componentDidMount() {
    if (this.state.selectedDob) {
      this.calculateFromDob(
        moment().diff(moment(this.state.selectedDob), 'months'),
      );
    }
    if (this.props.cppReducer.age) {
      this.calculateFromDob(this.props.cppReducer.age);
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { cppReducer } = nextProps;
    let { selectedDob } = prevState;
    if (cppReducer.dob && cppReducer.dob != selectedDob) {
      selectedDob = cppReducer.dob;
    }
    return { selectedDob };
  }

  componentDidUpdate(prevProps, prevState) {
    let { selectedDob } = this.state;
    if (selectedDob != prevState.selectedDob) {
      this.calculateFromDob(moment().diff(moment(selectedDob), 'months'));
    }
  }

  calculateFromDob(diffInMonths) {
    let aYear = Math.floor(diffInMonths / 12);
    let aMonth = diffInMonths % 12;
    var monthIndex = optionsMonths
      .map(function (e) {
        return e.value;
      })
      .indexOf(aMonth);
    var yearIndex = optionsYears
      .map(function (e) {
        return e.value;
      })
      .indexOf(aYear);
    this.setState({
      aMonths: aMonth,
      aYears: Math.floor(aYear),
      defaultMonthIndex: monthIndex,
      defaultYearIndex: yearIndex,
    });
  }

  setMonths(selectedItem) {
    const { aYears } = this.state;
    this.setState({ aMonths: selectedItem.value });
    this.props.setAge(selectedItem.value + aYears * 12);
  }

  setYears(selectedItem) {
    const { aMonths } = this.state;
    this.setState({ aYears: selectedItem.value });
    this.props.setAge(selectedItem.value * 12 + aMonths);
  }

  renderMonths() {
    const { aYears, defaultMonthIndex } = this.state;
    return (
      <View style={style.rowView}>
        <SelectDropdown
          data={optionsMonths}
          onSelect={(selectedItem) => {
            this.setMonths(selectedItem);
          }}
          defaultValueByIndex={
            defaultMonthIndex === -1 ? null : defaultMonthIndex
          }
          buttonStyle={style.btnStyle}
          buttonTextStyle={style.btnTxtStyle}
          renderCustomizedRowChild={(item, index) => {
            return (
              <View style={style.rowChildStyle}>
                <Text style={style.title}>{item.title}</Text>
              </View>
            );
          }}
          renderCustomizedButtonChild={(selectedItem, index) => {
            return (
              <View style={style.dropdownBtnChildStyle}>
                <Text style={style.dropdownBtnTxt}>
                  {selectedItem ? selectedItem.title : 'Select'}
                </Text>
              </View>
            );
          }}
          renderDropdownIcon={(isOpened) => {
            return (
              <Icon name={'chevron-down'} color={colours.teal} size={14} />
            );
          }}
          selectedRowStyle={style.selectedRowStyle}
          dropdownIconPosition={'right'}
          rowTextStyle={style.rowTxtStyle}
        />
        <Text style={style.txtLabel}>Months</Text>
      </View>
    );
  }

  renderYears() {
    const { defaultYearIndex } = this.state;
    return (
      <View style={style.rowView}>
        <SelectDropdown
          data={optionsYears}
          onSelect={(selectedItem) => {
            this.setYears(selectedItem);
          }}
          defaultValueByIndex={
            defaultYearIndex === -1 ? null : defaultYearIndex
          }
          buttonStyle={style.btnStyle}
          buttonTextStyle={style.btnTxtStyle}
          renderCustomizedRowChild={(item, index) => {
            return (
              <View style={style.rowChildStyle}>
                <Text style={style.title}>{item.title}</Text>
              </View>
            );
          }}
          renderCustomizedButtonChild={(selectedItem, index) => {
            return (
              <View style={style.dropdownBtnChildStyle}>
                <Text style={style.dropdownBtnTxt}>
                  {selectedItem ? selectedItem.title : 'Select'}
                </Text>
              </View>
            );
          }}
          renderDropdownIcon={(isOpened) => {
            return (
              <Icon name={'chevron-down'} color={colours.teal} size={14} />
            );
          }}
          selectedRowStyle={style.selectedRowStyle}
          dropdownIconPosition={'right'}
          rowTextStyle={style.rowTxtStyle}
        />
        <Text style={style.txtLabel}>Years</Text>
      </View>
    );
  }

  render() {
    return (
      <View>
        <Text style={styles.subTitle}>Age*</Text>
        <View style={style.rowView}>
          {this.renderYears()}
          {this.renderMonths()}
        </View>
      </View>
    );
  }
}

const style = StyleSheet.create({
  rowView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  btnStyle: {
    width: 100,
    height: 50,
    backgroundColor: colours.white,
  },
  title: {
    fontFamily: fonts.fFamilyFormValue,
    fontSize: fonts.fSizeFormValue,
    color: colours.txtGrey,
  },
  btnTxtStyle: {
    color: colours.teal,
    textAlign: 'left',
  },
  rowTxtStyle: {
    color: colours.teal,
  },
  txtLabel: {
    marginTop: 16,
    marginRight: 20,
    fontSize: fonts.fSizeFormLabel,
    fontFamily: fonts.PoppinsRegular,
    color: colours.txtGrey,
  },
  rowChildStyle: {
    paddingHorizontal: 4,
  },
  dropdownBtnChildStyle: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: colours.teal,
    borderBottomWidth: 1,
    maxHeight: 30,
    backgroundColor: colours.white,
  },
  dropdownBtnTxt: {
    color: colours.teal,
    textAlign: 'center',
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.fFamilyFormValue,
  },
  selectedRowStyle: {
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
});

export const mapStateToPros = (state) => {
  return {
    cppReducer: state.cppReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  setAge: (age) => dispatch(setAge(age)),
});

export default connect(mapStateToPros, mapDispatchToPros)(Age);
