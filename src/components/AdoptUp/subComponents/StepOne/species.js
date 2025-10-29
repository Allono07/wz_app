import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { TAB_CAT, TAB_DOG } from '../../../../assets/images';
import colours from '../../../../constants/colours';
import styles from '../style';
import { connect } from 'react-redux';
import { setSpecies } from '../../../../actions/createPetProfile';
import { getSubSpecies } from '../../../../actions/speciesActions';
import fonts from '../../../../constants/fonts';

class Species extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      options: [],
      selectedSpecies: props.cppReducer.species
        ? props.cppReducer.species.name
        : null,
    };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    let { options } = prevState;
    const { species } = nextProps.speciesReducer;
    if (species && species.length !== options.length) {
      options = species;
    }
    return { options };
  }

  onSelectItem = (item) => {
    console.log('=== SPECIES SELECTION DEBUG ===');
    console.log('Selected species:', item);
    console.log('Species ID:', item.id);

    this.setState({ selectedSpecies: item.name }, () => {
      this.props.setSpecies(item);
      console.log('Calling getSubSpecies with ID:', item.id);
      this.props.getSubSpecies(item.id);
    });
  };

  renderItem(item, index) {
    return (
      <TouchableOpacity
        style={style.item}
        onPress={() => this.onSelectItem(item)}
      >
        <View style={style.imgView(item.name === this.state.selectedSpecies)}>
          <Image
            source={item.name === 'Dog' ? TAB_DOG : TAB_CAT}
            style={style.img(item.name === this.state.selectedSpecies)}
          />
        </View>
        <Text
          style={style.optionTitle(item.name === this.state.selectedSpecies)}
        >
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  }

  renderOptions() {
    const { options } = this.state;
    return (
      <FlatList
        horizontal
        bounces={false}
        data={options}
        style={{ marginTop: 20 }}
        renderItem={({ item, index }) => this.renderItem(item, index)}
        keyExtractor={(item) => item.id}
      />
    );
  }

  render() {
    const { options } = this.state;
    return (
      <View>
        <Text style={styles.subTitle}>Species*</Text>
        {options && options.length > 0 ? this.renderOptions() : null}
      </View>
    );
  }
}

const style = StyleSheet.create({
  item: {
    marginRight: 20,
  },
  imgView: (isSelected) => ({
    width: 50,
    height: 50,
    borderWidth: isSelected ? 1 : 0,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colours.teal,
    backgroundColor: isSelected ? colours.teal : colours.transparent,
  }),
  img: (isSelected) => ({
    width: 30,
    height: 30,
    tintColor: isSelected ? colours.white : colours.black,
  }),
  optionTitle: (isSelected) => ({
    color: isSelected ? colours.teal : colours.txtGrey,
    width: '100%',
    textAlign: 'center',
    fontFamily: fonts.PoppinsRegular,
    fontSize: 16,
  }),
});

export const mapStateToPros = (cppReducer) => {
  return cppReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  setSpecies: (species) => dispatch(setSpecies(species)),
  getSubSpecies: (speciesId) => dispatch(getSubSpecies(speciesId)),
});

export default connect(mapStateToPros, mapDispatchToPros)(Species);
