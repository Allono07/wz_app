import React from 'react';
import { View } from 'react-native';
import { StackActions } from '@react-navigation/native';

class Profile extends React.Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    this.props.navigation.dispatch(StackActions.replace('Profile'));
  }

  render() {
    return <View />;
  }
}

export default Profile;
