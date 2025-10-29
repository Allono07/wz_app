import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import AdoptionHeader from '../AdoptUp/subComponents/header';
import ManageDetails from './subComponents/manageDetails';
import colours from '../../constants/colours';
import { SafeAreaView } from 'react-native-safe-area-context';

class AdopterManagementComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  render() {
    const { navigation, route } = this.props;
    StatusBar.setBarStyle('dark-content');
    return (
      <SafeAreaView style={style.container} edges={['top']}>
        <AdoptionHeader navigation={navigation} step={5} />
        <ManageDetails route={route} navigation={navigation} />
      </SafeAreaView>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: colours.white,
  },
});

export default AdopterManagementComponent;
