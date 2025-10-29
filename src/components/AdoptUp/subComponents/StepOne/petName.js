import React from 'react';
import { View, Text, TextInput } from 'react-native';
import colours from '../../../../constants/colours';
import { connect } from 'react-redux';
import { setPetName } from '../../../../actions/createPetProfile';
import styles from '../style';

class PetName extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      petName: props.cppReducer.petName ? props.cppReducer.petName : '',
    };
  }

  componentDidMount() {}

  setPetName = (petName) => {
    this.setState({ petName }, () => {
      this.props.setPetName(petName.trim());
    });
  };

  render() {
    return (
      <View>
        <Text style={styles.subTitle}>Pet Name*</Text>
        <TextInput
          value={this.state.petName}
          autoCorrect={false}
          onChangeText={(name) => this.setPetName(name)}
          placeholder="Enter Pet Name"
          placeholderTextColor={colours.teal}
          style={styles.inputStyle}
        />
      </View>
    );
  }
}

export const mapStateToPros = (state) => {
  return {
    cppReducer: state.cppReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  setPetName: (name) => dispatch(setPetName(name)),
});

export default connect(mapStateToPros, mapDispatchToPros)(PetName);
