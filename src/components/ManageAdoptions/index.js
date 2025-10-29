import React from 'react';
import { View, Text, Image, StyleSheet, StatusBar } from 'react-native';
import AppHeader from '../common/header';
import { TouchableOpacity } from 'react-native-gesture-handler';
import colours from '../../constants/colours';
import AdoptionList from './adoptionList';
import MyReqStatus from './myReqStatus';
import fonts from '../../constants/fonts';
import { connect } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PLUS } from '../../assets/images';
import { resetCreatePetProfileData } from '../../actions/createPetProfile';

class ManageAdoptionsComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedTab: 0,
    };
  }

  componentDidMount() {}

  onAddPet = () => {
    const { savedPets } = this.props.savedPetsReducer;
    if (savedPets && savedPets.length > 0) {
      this.props.navigation.navigate('SavedPets', {
        isExistingPetForAdoptionFlow: true,
      });
    } else {
      const { useradoptionflag } = this.props.homeReducer;
      if (useradoptionflag) {
        this.props.resetCreatePetProfileData();
        setTimeout(() => {
          this.props.navigation.navigate('StepOne');
        }, 300);
      } else {
        this.props.navigation.navigate('AdoptUpSteps');
      }
    }
  };

  renderTabs() {
    const { selectedTab } = this.state;
    return (
      <View style={style.rowView}>
        <View style={style.rowView1}>
          <TouchableOpacity
            style={style.tab(selectedTab === 0)}
            onPress={() => this.setState({ selectedTab: 0 })}
          >
            <Text style={style.tabTxt(selectedTab === 0)}>Adoptions</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={style.tab(selectedTab === 1)}
            onPress={() => this.setState({ selectedTab: 1 })}
          >
            <Text style={style.tabTxt(selectedTab === 1)}>My Requests</Text>
          </TouchableOpacity>
        </View>
        {selectedTab === 0 && (
          <TouchableOpacity
            style={style.iconPlus}
            onPress={() => this.onAddPet()}
          >
            <Image style={style.plusIcon} source={PLUS} />
          </TouchableOpacity>
        )}
      </View>
    );
  }

  render() {
    const { selectedTab } = this.state;
    StatusBar.setBarStyle('dark-content');
    return (
      <>
        <SafeAreaView style={style.container}>
          <AppHeader
            navigation={this.props.navigation}
            title="Manage Adoptions"
          />
          {this.renderTabs()}
          {selectedTab === 0 && (
            <AdoptionList navigation={this.props.navigation} />
          )}
          {selectedTab === 1 && (
            <MyReqStatus navigation={this.props.navigation} />
          )}
        </SafeAreaView>
      </>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colours.white,
  },
  rowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 10,
    paddingRight: 20,
    marginBottom: 20,
  },
  rowView1: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 20,
    // backgroundColor: 'red',
  },
  tab: (isSelected) => ({
    backgroundColor: isSelected ? colours.teal : colours.transparent,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  }),
  tabTxt: (isSelected) => ({
    color: isSelected ? colours.white : colours.black,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: fonts.PoppinsRegular,
  }),
  iconPlus: {
    backgroundColor: colours.teal,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 20,
    height: 40,
    width: 40,
    // marginLeft: 30,
  },
  plusIcon: {
    width: 14,
    height: 14,
    tintColor: colours.white,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};
export const mapDispatchToPros = (dispatch) => ({
  resetCreatePetProfileData: () => dispatch(resetCreatePetProfileData()),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(ManageAdoptionsComponent);
