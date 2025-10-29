import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  FlatList,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { BG_DOG_CAT } from '../../assets/images';
import colours from '../../constants/colours';
import RoundedBtn from '../common/roundedBtn';
import { connect } from 'react-redux';
import { getSpecies, getEvents } from '../../actions/speciesActions';
import { getAdopterQs } from '../../actions/questionaireActions';
import fonts from '../../constants/fonts';
import AppHeader from '../common/header';

const steps = [
  { id: 1, title: 'Pet Profile' },
  { id: 2, title: 'Medical Details' },
  { id: 3, title: "Pet's Story" },
  { id: 4, title: 'Add Pictures' },
  { id: 5, title: 'Adoption Questionaire' },
];

class AdoptUpStepsComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    const { speciesReducer, questionaireReducer } = this.props;
    if (!speciesReducer.species || speciesReducer.species.length <= 0) {
      this.props.getSpecies();
    }
    if (!speciesReducer.events || speciesReducer.species.length <= 0) {
      this.props.getEvents();
    }
    if (
      !questionaireReducer.adopterQs ||
      questionaireReducer.adopterQs.length <= 0
    ) {
      this.props.getAdopterQs();
    }
  }

  onProceed = () => {
    const { savedPets } = this.props.savedPetsReducer;
    if (savedPets && savedPets.length > 0) {
      this.props.navigation.navigate('SavedPets', {
        isFirstAdoptionWithExistingPet: true,
      });
    } else {
      this.props.navigation.navigate('StepOne', {
        isDocFlow: this.props.route.params?.isDocFlow,
      });
    }
  };

  renderItem(item, index) {
    return (
      <View style={style.rowView}>
        <View style={style.idView}>
          <Text style={style.id}>{item.id}</Text>
        </View>
        <Text style={style.steps}>{item.title}</Text>
      </View>
    );
  }

  renderList() {
    return (
      <FlatList
        data={steps}
        style={{ marginTop: 50 }}
        renderItem={({ item, index }) => this.renderItem(item, index)}
        keyExtractor={(item) => item.id}
        bounces={false}
      />
    );
  }

  renderFooter() {
    return (
      <View style={style.footer}>
        <RoundedBtn
          title="Next"
          bgColor={colours.teal}
          txtColor={colours.white}
          onPress={() => this.onProceed()}
        />
      </View>
    );
  }

  render() {
    StatusBar.setBarStyle('light-content');
    return (
      <ImageBackground
        source={BG_DOG_CAT}
        style={style.imgBg(0.7)}
        imageStyle={{ opacity: 0.2 }}
      >
        <AppHeader
          navigation={this.props.navigation}
          iconColor={colours.white}
        />
        <Text numberOfLines={0} style={style.title}>
          Getting Your Pet Adopted Has Never Been Easier.
        </Text>
        {this.renderList()}
        {this.renderFooter()}
      </ImageBackground>
    );
  }
  componentWillUnmount() {
    StatusBar.setBarStyle('dark-content');
  }
}

const style = StyleSheet.create({
  imgBg: (opacity) => ({
    width: '100%',
    height: '100%',
    flex: 1,
    backgroundColor: opacity === 1 ? colours.transparent : colours.black,
    opacity: 1,
  }),
  backIcon: {
    marginTop: 60,
    paddingLeft: 20,
  },
  title: {
    color: colours.white,
    fontSize: 30, // check font size
    marginTop: 40,
    marginHorizontal: 40,
    fontFamily: fonts.PoppinsSemiBold,
  },
  rowView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginVertical: 10,
    alignItems: 'center',
    paddingLeft: 40,
  },
  idView: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colours.tabTeal,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  id: {
    textAlign: 'center',
    color: colours.white,
    fontFamily: fonts.PoppinsRegular,
    fontSize: 16,
  },
  steps: {
    textAlign: 'center',
    color: colours.white,
    marginLeft: 20,
    fontFamily: fonts.PoppinsRegular,
    fontSize: 16,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 30,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getSpecies: () => dispatch(getSpecies()),
  getEvents: () => dispatch(getEvents()),
  getAdopterQs: (userId) => dispatch(getAdopterQs(userId)),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros,
)(AdoptUpStepsComponent);
