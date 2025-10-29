import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import colours from '../../constants/colours';
import {
  addOrRemove,
  getEventsFromReducer,
  getSelectedEventsFromReducer,
} from '../../constants/appFns';
import ArrowBtn from '../common/arrowBtn';
import { connect } from 'react-redux';
import { setMedicalData } from '../../actions/createPetProfile';
import { Calendar } from 'react-native-calendars';
import moment from 'moment';
import fonts from '../../constants/fonts';
import AppHeader from '../common/header';

class EventSelectionComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      petId: props.route.params?.petId,
      selectedDate: null,
      arrSelected: [],
    };
  }

  onNext = () => {
    const { selectedDate, arrSelected, petId } = this.state;
    if (!selectedDate) {
      Alert.alert('', 'Please select a date');
    } else if (arrSelected.length <= 0) {
      Alert.alert('', 'Please select at least one event');
    } else {
      this.props.navigation.navigate('MedicalDocs', {
        petId: petId,
        date: selectedDate,
        eventsArr: getSelectedEventsFromReducer(arrSelected),
      });
    }
  };

  onPressItem = (item) => {
    let arrSelected = addOrRemove(this.state.arrSelected, item.id);
    arrSelected.sort(function (a, b) {
      return a - b;
    });
    this.setState({ arrSelected });
  };

  setDate = (selectedDate) => {
    this.setState({ selectedDate });
  };

  renderItem(item, index) {
    const { arrSelected } = this.state;
    const isSelected = arrSelected.includes(item.id);
    return (
      <TouchableOpacity
        onPress={() => this.onPressItem(item)}
        style={{ marginRight: 20 }}
      >
        <View style={style.selectedItemView(isSelected)}>
          <Image
            source={{
              uri: item.iconsUrl,
            }}
            style={style.img(isSelected ? colours.white : colours.tabTeal)}
          />
        </View>
        <Text
          style={style.txtTitle(isSelected ? colours.white : colours.white)}
          numberOfLines={2}
        >
          {item.medicalDocEvent}
        </Text>
      </TouchableOpacity>
    );
  }

  renderEvents() {
    return (
      <View style={style.viewEvents}>
        <Text style={style.txtHeader}>Events</Text>
        <FlatList
          horizontal
          data={getEventsFromReducer()}
          renderItem={({ item, index }) => {
            return this.renderItem(item, index);
          }}
        />
      </View>
    );
  }

  renderCalendar() {
    const { selectedDate } = this.state;
    let aDate = moment(selectedDate).format('YYYY-MM-DD');
    const marked = {
      [aDate]: {
        selected: true,
        selectedColor: colours.tabTeal,
      },
    };

    return (
      <Calendar
        initialDate=""
        context={{ date: '' }}
        markedDates={marked}
        horizontal={true}
        pagingEnabled={true}
        // maxDate={moment().format('YYYY-MM-DD')}
        onDayPress={(day) => {
          this.setDate(day.timestamp);
        }}
        monthFormat={'MMMM yyyy'}
        hideExtraDays={true}
        firstDay={1}
        onPressArrowLeft={(subtractMonth) => subtractMonth()}
        onPressArrowRight={(addMonth) => addMonth()}
        disableAllTouchEventsForDisabledDays={true}
        enableSwipeMonths={true}
        disableAllTouchEventsForInactiveDays
        theme={{
          textDisabledColor: colours.grey,
          todayTextColor: colours.white,
          backgroundColor: colours.lightTeal,
          arrowColor: colours.white,
          calendarBackground: colours.txtBgTeal,
          dayTextColor: colours.white,
          selectedDayBackgroundColor: colours.tabTeal,
          selectedDayTextColor: colours.white,
          // textDayFontFamily: fonts.PoppinsRegular,
          textDayFontSize: 16,
          textDayHeaderFontSize: 13,
          textDayHeaderFontFamily: fonts.PoppinsMedium,
          weekVerticalMargin: 20,
          'stylesheet.calendar.header': {
            monthText: {
              fontSize: 18,
              fontFamily: fonts.PoppinsRegular,
              color: colours.white,
            },
          },
        }}
        style={{ borderRadius: 10 }}
      />
    );
  }

  render() {
    return (
      <View style={style.container}>
        <AppHeader
          navigation={this.props.navigation}
          title="Medical Details"
          titleColor={colours.white}
          iconColor={colours.white}
        />
        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        >
          {this.renderCalendar()}
          {this.renderEvents()}
        </ScrollView>
        <ArrowBtn bgColor={colours.tabTeal} onPress={() => this.onNext()} />
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,

    backgroundColor: colours.teal,
  },
  selectedItemView: (isSelected) => ({
    borderRadius: 20,
    height: 40,
    width: 40,
    borderWidth: isSelected ? 1 : 0,
    marginBottom: 10,
    borderColor: colours.transparent,
    justifyContent: 'center',
    alignItems: isSelected ? 'center' : 'center',
    alignSelf: 'center',
    backgroundColor: isSelected ? colours.tabTeal : colours.transparent,
  }),
  img: (aColor) => ({
    width: 20,
    height: 20,
    tintColor: aColor,
  }),
  txtTitle: (aColor) => ({
    color: aColor,
    textAlign: 'center',
    fontSize: 10,
    fontFamily: fonts.PoppinsRegular,
  }),
  viewEvents: {
    marginTop: 40,
  },
  txtHeader: {
    fontSize: 18, // check font size
    fontFamily: fonts.PoppinsSemiBold,
    color: colours.white,
    marginBottom: 10,
  },
});

export const mapStateToPros = (state) => {
  return {
    cppReducer: state.cppReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  setMedicalData: (aObj) => dispatch(setMedicalData(aObj)),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(EventSelectionComponent);
