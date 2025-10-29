import React from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import colours from '../../../constants/colours';
import styles from './styles';
import AddBtn from './addBtn';
import fonts from '../../../constants/fonts';

class NotesMedical extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      displayInput: false,
      txtNotes: props.notes,
    };
  }

  componentDidMount() {
    const { txtNotes } = this.state;
    if (txtNotes && txtNotes.length > 0) {
      this.setState({ displayInput: true });
    }
  }

  renderTitle() {
    const { displayInput } = this.state;
    return (
      <View style={style.titleView}>
        <Text style={styles.txtHeading}>Notes</Text>
        {displayInput ? null : (
          <AddBtn onPress={() => this.setState({ displayInput: true })} />
        )}
      </View>
    );
  }

  renderInput() {
    return (
      <TextInput
        style={style.input}
        value={this.state.txtNotes}
        onChangeText={(txtNotes) => {
          this.setState({ txtNotes });
          this.props.onEditNotes(txtNotes);
        }}
        textAlignVertical="top"
        multiline={true}
        underlineColorAndroid="transparent"
      />
    );
  }

  render() {
    const { displayInput } = this.state;
    return (
      <>
        {this.renderTitle()}
        {displayInput ? this.renderInput() : null}
      </>
    );
  }
}

const style = StyleSheet.create({
  titleView: {
    marginTop: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  input: {
    marginTop: 20,
    padding: 20,
    paddingTop: 20,
    borderBottomWidth: 0,
    height: 200,
    borderRadius: 20,
    backgroundColor: colours.txtBgTeal2,
    borderBottomColor: colours.transparent,
    color: colours.teal,
    fontSize: 16,
    fontFamily: fonts.PoppinsRegular,
  },
});

export default NotesMedical;
