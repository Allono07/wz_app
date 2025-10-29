import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';

class ErrorScreenComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      msg: this.props.route.params?.msg,
    };
  }

  render() {
    const { msg } = this.state;
    return (
      <View style={style.container}>
        <Text style={style.txtMsg}>{`${msg}`}</Text>
        <Text style={style.txtBold}>Try Again</Text>
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colours.white,
  },
  txtMsg: {
    color: colours.teal,
    fontSize: fonts.fSizeFormLabel,
    fontFamily: fonts.fFamilyFormLabel,
    maxWidth: '80%',
  },
  txtBold: {
    marginTop: 20,
    color: colours.teal,
    fontSize: fonts.fSizeFormLabel,
    fontFamily: fonts.PoppinsBold,
  },
});

export default ErrorScreenComponent;
