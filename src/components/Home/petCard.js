import React from 'react';
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import { FlatListSlider } from 'react-native-flatlist-slider';
import ImgItem from '../AdoptUp/Preview/imgItem';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import { calculateAge } from '../../constants/appFns';

const screenWidth = Dimensions.get('screen').width;
const IMG_SIZE = 400;
class PetCard extends React.Component {
  constructor(props) {
    super(props);
  }

  renderTxtDetails(petName, gender, subSpecies, age) {
    let aAge = calculateAge(age);
    return (
      <View>
        <Text style={style.txtName}>{petName}</Text>
        <Text style={style.txtDetails}>{`${subSpecies.name}, ${gender}`}</Text>
        <Text style={style.txtDetails}>{aAge}</Text>
      </View>
    );
  }

  renderApplicants(countOfInterests) {
    return (
      <Text style={style.txtName}>
        {countOfInterests ? countOfInterests : '0'}
        {countOfInterests === 1 ? ' Applicant' : ' Applicants'}
      </Text>
    );
  }

  renderFooter() {
    return (
      <View style={style.footerRow}>
        {this.renderTxtDetails()}
        {this.renderApplicants()}
      </View>
    );
  }

  render() {
    const { item, onClickPetCard } = this.props;
    const {
      petName,
      gender,
      subSpecies,
      ageMonths,
      petImagesURL,
      countOfInterests,
    } = item;
    return (
      <View style={{ marginBottom: 10, marginHorizontal: 20 }}>
        <FlatListSlider
          data={petImagesURL}
          width={screenWidth - 40}
          height={IMG_SIZE}
          separatorWidth={20}
          timer={5000}
          component={
            <ImgItem
              length={petImagesURL.length}
              imgHeight={IMG_SIZE}
              countOfInterests={countOfInterests}
              hideDelete
              petName={petName}
              gender={gender}
              subSpecies={subSpecies.name}
              age={ageMonths}
            />
          }
          onPress={() => onClickPetCard(item)}
          indicatorActiveWidth={10}
          autoscroll={false}
          indicator={false}
          loop={false}
        />
        <TouchableWithoutFeedback onPress={() => onClickPetCard(item)}>
          <View style={style.footerRow}>
            {this.renderTxtDetails(petName, gender, subSpecies, ageMonths)}
            {this.renderApplicants(countOfInterests)}
          </View>
        </TouchableWithoutFeedback>
      </View>
    );
  }
}

const style = StyleSheet.create({
  footerRow: {
    paddingVertical: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  viewApplicants: {
    height: 80,
    width: 80,
    borderRadius: 10,
    marginRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txtName: {
    marginLeft: 10,
    marginBottom: 4,
    fontSize: 16,
    fontFamily: fonts.PoppinsSemiBold,
    color: colours.txtGrey,
  },
  txtDetails: {
    marginLeft: 10,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
    color: colours.txtGrey,
  },
  pawImg: {
    width: 18,
    height: 18,
    marginBottom: 10,
    tintColor: colours.white,
  },
});

export default PetCard;
