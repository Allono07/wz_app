import React from 'react';
import { Text, TextInput } from 'react-native';
import { connect } from 'react-redux';
import { setHealthConditions } from '../../../../actions/createPetProfile';
import styles from '../style';

class HealthConditions extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      desc: props.cppReducer.healthConditions
        ? props.cppReducer.healthConditions
        : '',
    };
  }

  setTxt = (desc) => {
    this.setState({ desc }, () => {
      this.props.setHealthConditions(desc);
    });
  };

  render() {
    return (
      <>
        <Text style={styles.subTitle}>Known health conditions</Text>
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
  setHealthConditions: (txt) => dispatch(setHealthConditions(txt)),
});

export default connect(mapStateToPros, mapDispatchToPros)(HealthConditions);
