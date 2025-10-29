import React from 'react';
import { Text, TextInput } from 'react-native';
import { connect } from 'react-redux';
import { setSpecialCare } from '../../../../actions/createPetProfile';
import styles from '../style';

class SpecialCare extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      desc: props.cppReducer.specialCare ? props.cppReducer.specialCare : '',
    };
  }

  setTxt = (desc) => {
    this.setState({ desc }, () => {
      this.props.setSpecialCare(desc);
    });
  };

  render() {
    return (
      <>
        <Text style={styles.subTitle}>Special care needed</Text>
        <TextInput
          style={styles.inputView}
          value={this.state.desc}
          onChangeText={(text) => this.setTxt(text)}
          textAlignVertical="top"
          multiline={true}
          underlineColorAndroid="transparent"
        />
      </>
    );
  }
}

export const mapStateToPros = (state) => {
  return {
    cppReducer: state.cppReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  setSpecialCare: (txt) => dispatch(setSpecialCare(txt)),
});

export default connect(mapStateToPros, mapDispatchToPros)(SpecialCare);
