import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colours from '../../../../constants/colours';
import styles from '../style';
import SelectDropdown from 'react-native-select-dropdown';
import Icon from 'react-native-vector-icons/FontAwesome';
import { connect } from 'react-redux';
import {
  setSubSpecies,
  setSubSpeciesId,
} from '../../../../actions/createPetProfile';
import fonts from '../../../../constants/fonts';

class SubSpecies extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedSubSpeciesIndex: null,
      options: [],
    };
  }

  componentDidMount() {
    this.setIndex();
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    let { options, selectedSubSpeciesIndex } = prevState;
    const { subSpecies } = nextProps.speciesReducer;

    console.log('=== SUBSPECIES DEBUG ===');
    console.log('SubSpecies from reducer:', subSpecies);
    console.log('Previous options length:', options.length);
    console.log('New subSpecies length:', subSpecies ? subSpecies.length : 0);

    if (subSpecies && subSpecies.length != options.length) {
      options = subSpecies;
      selectedSubSpeciesIndex = null;
      console.log('Updated subspecies options:', options);
    }
    return { options, selectedSubSpeciesIndex };
  }

  componentDidUpdate(prevProps, prevState) {
    let { options } = this.state;
    if (options && options.length != prevState.options.length) {
      this.setIndex();
    }
  }

  onSelectItem = (selectedItem) => {
    const { options } = this.state;
    this.props.setSubSpecies(selectedItem.name);
    this.props.setSubSpeciesId(selectedItem.subSpeciesId);
    let index = options.findIndex(
      (obj) => obj.subSpeciesId === selectedItem.subSpeciesId
    );
    this.setState({ selectedSubSpeciesIndex: index });
  };

  setIndex() {
    const { subSpecies } = this.props.cppReducer;
    const { options } = this.state;
    if (subSpecies) {
      let index = options.findIndex((obj) => obj.name === subSpecies);
      this.setState({ selectedSubSpeciesIndex: index });
    } else {
      this.setState({ selectedSubSpeciesIndex: -1 });
    }
  }

  renderCustomizedChild(selectedItem, index) {
    const { selectedSubSpeciesIndex } = this.state;
    if (selectedSubSpeciesIndex === -1) {
      return (
        <View style={style.dropdownBtnChildStyle}>
          <Text style={style.dropdownBtnTxt}>Select</Text>
          <Icon name="chevron-down" color={colours.teal} size={16} />
        </View>
      );
    }
    return (
      <View style={style.dropdownBtnChildStyle}>
        <Text style={style.dropdownBtnTxt}>
          {selectedItem ? selectedItem.name : 'Select'}
        </Text>
        <Icon name="chevron-down" color={colours.teal} size={16} />
      </View>
    );
  }

  renderDropDown() {
    const { selectedSubSpeciesIndex, options } = this.state;
    return (
      <SelectDropdown
        data={options}
        onSelect={(selectedItem) => {
          this.onSelectItem(selectedItem);
        }}
        defaultValueByIndex={
          selectedSubSpeciesIndex === -1 ? null : selectedSubSpeciesIndex
        }
        buttonStyle={style.btnStyle}
        renderCustomizedButtonChild={(selectedItem, index) => {
          return this.renderCustomizedChild(selectedItem, index);
        }}
        rowStyle={style.rowStyle}
        selectedRowStyle={style.selectedRowStyle}
        renderCustomizedRowChild={(item, index) => {
          return (
            <View style={style.rowChildStyle}>
              <Text style={style.title}>{item.name}</Text>
            </View>
          );
        }}
        search
        searchInputStyle={style.searchInputStyleStyle}
        searchPlaceHolder={'Search here'}
        searchPlaceHolderColor={colours.teal}
        renderSearchInputLeftIcon={() => {
          return <Icon name={'search'} color={colours.teal} size={18} />;
        }}
      />
    );
  }

  render() {
    const { options } = this.state;
    return (
      <>
        {options && options.length > 0 ? (
          <View>
            <Text style={styles.subTitle}>Sub Species*</Text>
            {this.renderDropDown()}
          </View>
        ) : null}
      </>
    );
  }
}

const style = StyleSheet.create({
  item: {
    marginRight: 20,
  },
  imgView: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colours.teal,
  },
  img: {
    width: 30,
    height: 30,
  },
  optionTitle: {
    color: colours.teal,
    width: '100%',
    textAlign: 'center',
  },
  btnStyle: {
    width: '100%',
    height: 50,
    paddingHorizontal: 0,
    backgroundColor: colours.white,
  },
  dropdownBtnChildStyle: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colours.white,
  },
  dropdownBtnTxt: {
    color: colours.teal,
    textAlign: 'center',
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.fFamilyFormValue,
  },
  rowStyle: {
    backgroundColor: colours.white,
    borderBottomColor: colours.white,
    height: 50,
  },
  selectedRowStyle: {
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  rowChildStyle: {
    paddingHorizontal: 18,
  },
  title: {
    fontFamily: fonts.fFamilyFormValue,
    fontSize: fonts.fSizeFormValue,
    color: colours.txtGrey,
  },
  searchInputStyleStyle: {
    borderBottomWidth: 1,
    borderBottomColor: colours.white,
    backgroundColor: colours.white,
  },
});

export const mapStateToPros = (cppReducer) => {
  return cppReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  setSubSpecies: (subSpecies) => dispatch(setSubSpecies(subSpecies)),
  setSubSpeciesId: (subSpeciesId) => dispatch(setSubSpeciesId(subSpeciesId)),
});

export default connect(mapStateToPros, mapDispatchToPros)(SubSpecies);
